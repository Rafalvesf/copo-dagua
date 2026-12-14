import Link from "next/link";
import { requireAdmin } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";
import { LiveRefresh } from "@/components/LiveRefresh";
import { BookingStatusBadge } from "@/components/BookingStatusBadge";
import { PeriodPicker } from "@/components/stats/PeriodPicker";
import { StatsPanel } from "@/components/stats/StatsPanel";
import { netPartnerAmount } from "@/lib/analytics";
import { compareLabel, panelProps, periodRanges, readPeriod, stableNow, stat } from "@/lib/period";
import { fmtDate, fmtDateTime, fmtEur } from "@/lib/format";
import type { BookingStatus } from "@/lib/types";

// Início (pedido do Rafael, 2026-12-14, mockup «Admin com tempo e
// gráficos»): o período em cima, os cartões a deslizar, um gráfico, e por
// baixo «Precisa de ti», «Por categoria» e «Últimas reservas».

type PartnerRef = { business_name: string } | { business_name: string }[] | null;
type ExpiringBooking = { id: string; booking_number: string; hold_expires_at: string; partner: PartnerRef };
type StalePartner = { id: string; business_name: string; submitted_at: string };
type FlaggedBooking = { id: string; booking_number: string; status: string; partner: PartnerRef };
type SupportTicketRow = { id: string; subject: string; status: string; created_at: string };

type RecentBooking = {
  id: string;
  booking_number: string;
  event_date: string;
  total_amount: number;
  status: BookingStatus;
  created_at: string;
  couple: { full_name: string } | { full_name: string }[] | null;
  partner: { business_name: string } | { business_name: string }[] | null;
  proposal: { title: string } | { title: string }[] | null;
};

type StatBooking = {
  created_at: string;
  total_amount: number;
  status: BookingStatus;
  partner: { partner_profile_categories: { partner_categories: { label_pt: string } | null }[] } | null;
};
type StatPayment = { paid_at: string | null; amount: number; status: string; refunded_amount: number | null; partner_fee_amount: number | null };

const URGENT_HOLD_WINDOW_HOURS = 6;
const STALE_APPROVAL_DAYS = 3;
const LIMIT = 10000;

function one<T>(rel: T | T[] | null): T | null {
  return Array.isArray(rel) ? (rel[0] ?? null) : rel;
}

export default async function DashboardPage({ searchParams }: PageProps<"/">) {
  const { fullName } = await requireAdmin();
  const supabase = await createClient();
  const params = await searchParams;
  const period = readPeriod(params.p);
  const nowMs = stableNow();
  const r = periodRanges(period, nowMs);
  const since = new Date(r.prevStart).toISOString();
  const soon = new Date(nowMs + URGENT_HOLD_WINDOW_HOURS * 3600000).toISOString();
  const staleBefore = new Date(nowMs - STALE_APPROVAL_DAYS * 86400000).toISOString();

  const [
    openDisputesQ,
    refundsPendingQ,
    partnersNoStripeQ,
    openReportsQ,
    pendingPartners,
    expiringHolds,
    stalePartners,
    flaggedBookings,
    recentBookings,
    openSupportTickets,
    statBookingsQ,
    statPaymentsQ,
    statUsersQ,
    statPartnersQ,
    statEventsQ,
    settingsQ,
  ] = await Promise.all([
    supabase.from("disputes").select("id", { count: "exact", head: true }).eq("status", "open"),
    supabase
      .from("payments")
      .select("id, bookings!inner(status)", { count: "exact", head: true })
      .eq("status", "paid")
      .in("bookings.status", ["cancelled_by_couple", "cancelled_by_partner"]),
    supabase.from("partner_profiles").select("id", { count: "exact", head: true }).eq("status", "pending_review").eq("stripe_charges_enabled", false),
    supabase.from("content_reports").select("id", { count: "exact", head: true }).eq("status", "open"),
    supabase.from("partner_profiles").select("id", { count: "exact", head: true }).eq("status", "pending_review"),
    supabase
      .from("bookings")
      .select("id, booking_number, hold_expires_at, partner:partner_profiles!bookings_partner_id_fkey(business_name)")
      .eq("status", "awaiting_deposit")
      .lt("hold_expires_at", soon)
      .order("hold_expires_at", { ascending: true }),
    supabase
      .from("partner_profiles")
      .select("id, business_name, submitted_at")
      .eq("status", "pending_review")
      .lt("submitted_at", staleBefore)
      .order("submitted_at", { ascending: true }),
    supabase
      .from("bookings")
      .select("id, booking_number, status, partner:partner_profiles!bookings_partner_id_fkey(business_name)")
      .in("status", ["disputed", "payment_overdue"]),
    supabase
      .from("bookings")
      .select(
        "id, booking_number, event_date, total_amount, status, created_at, couple:profiles!bookings_couple_id_fkey(full_name), partner:partner_profiles!bookings_partner_id_fkey(business_name), proposal:proposals!bookings_proposal_id_fkey(title)",
      )
      .order("created_at", { ascending: false })
      .limit(6),
    supabase.from("support_tickets").select("id, subject, status, created_at").in("status", ["open", "pending"]).order("created_at", { ascending: false }).limit(6),
    supabase
      .from("bookings")
      .select("created_at, total_amount, status, partner:partner_profiles!bookings_partner_id_fkey(partner_profile_categories(partner_categories(label_pt)))")
      .gte("created_at", since)
      .range(0, LIMIT - 1),
    supabase.from("payments").select("paid_at, amount, status, refunded_amount, partner_fee_amount").gte("paid_at", since).range(0, LIMIT - 1),
    supabase.from("profiles").select("created_at").gte("created_at", since).range(0, LIMIT - 1),
    supabase.from("partner_profiles").select("reviewed_at").eq("status", "published").gte("reviewed_at", since).range(0, LIMIT - 1),
    supabase.from("events").select("created_at").gte("created_at", since).range(0, LIMIT - 1),
    supabase.from("platform_settings").select("platform_commission_percentage").eq("id", 1).single(),
  ]);
  const openDisputesCount = openDisputesQ.count ?? 0;
  const refundsPendingCount = refundsPendingQ.count ?? 0;
  const partnersNoStripeCount = partnersNoStripeQ.count ?? 0;
  const openReportsCount = openReportsQ.count ?? 0;

  // ---- Números do período ----
  const pct = Number((settingsQ.data?.platform_commission_percentage as number | undefined) ?? 0);
  const bookings = (statBookingsQ.data ?? []) as unknown as StatBooking[];
  const payments = ((statPaymentsQ.data ?? []) as StatPayment[]).filter((p) => p.status === "paid" || Number(p.refunded_amount ?? 0) > 0);
  const net = (p: StatPayment) => netPartnerAmount(Number(p.amount), p.status, Number(p.refunded_amount ?? 0), pct);
  const metrics = [
    stat("bookings", "Reservas", bookings, (b) => b.created_at, r),
    stat("paid", "Pago na app", payments, (p) => p.paid_at, r, { format: "eur", value: (p) => net(p) * (1 + pct / 100) }),
    stat("revenue", "Receita À Nossa!", payments, (p) => p.paid_at, r, {
      format: "eur",
      value: (p) => (net(p) * pct) / 100 + Number(p.partner_fee_amount ?? 0),
    }),
    stat("users", "Novos utilizadores", (statUsersQ.data ?? []) as { created_at: string }[], (u) => u.created_at, r),
    stat("partners", "Novos parceiros", (statPartnersQ.data ?? []) as { reviewed_at: string }[], (x) => x.reviewed_at, r),
    stat("events", "Eventos criados", (statEventsQ.data ?? []) as { created_at: string }[], (x) => x.created_at, r),
    stat("cancelled", "Canceladas", bookings.filter((b) => b.status === "cancelled_by_couple" || b.status === "cancelled_by_partner"), (b) => b.created_at, r, {
      invert: true,
    }),
  ];

  // Reservas do período por categoria (a primeira do parceiro).
  const byCat = new Map<string, number>();
  for (const b of bookings) {
    const t = new Date(b.created_at).getTime();
    if (t < r.start || t >= r.end) continue;
    const label = b.partner?.partner_profile_categories?.[0]?.partner_categories?.label_pt ?? "Sem categoria";
    byCat.set(label, (byCat.get(label) ?? 0) + 1);
  }
  const cats = [...byCat.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const catMax = cats[0]?.[1] ?? 1;

  const expiring = (expiringHolds.data ?? []) as ExpiringBooking[];
  const stale = (stalePartners.data ?? []) as StalePartner[];
  const flagged = (flaggedBookings.data ?? []) as FlaggedBooking[];
  const recent = (recentBookings.data ?? []) as unknown as RecentBooking[];
  const supportTicketRows = (openSupportTickets.data ?? []) as unknown as SupportTicketRow[];

  const firstName = fullName.split(" ")[0];
  const openTickets = supportTicketRows.length;
  const nowLabel = new Date(nowMs).toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Lisbon" });

  type Todo = { key: string; href: string; title: string; detail: string; tone: "danger" | "warning" | "info" };
  const todos: Todo[] = [
    ...(openDisputesCount > 0
      ? [{ key: "disp", href: "/disputes", tone: "danger" as const, title: `${openDisputesCount} ${openDisputesCount === 1 ? "disputa" : "disputas"} por decidir`, detail: "A reserva fica parada até decidires" }]
      : []),
    ...flagged.map((b) => ({
      key: `f-${b.id}`,
      href: `/bookings/${b.id}`,
      tone: "danger" as const,
      title: `${b.booking_number ?? "Reserva"} · ${partnerName(b.partner)}`,
      detail: b.status === "disputed" ? "Reserva em disputa" : "Pagamento em atraso",
    })),
    ...(refundsPendingCount > 0
      ? [{ key: "ref", href: "/refunds", tone: "warning" as const, title: `${refundsPendingCount} ${refundsPendingCount === 1 ? "reembolso" : "reembolsos"} por confirmar`, detail: "Pagamentos de reservas canceladas" }]
      : []),
    ...expiring.map((b) => ({
      key: `e-${b.id}`,
      href: `/bookings/${b.id}`,
      tone: "warning" as const,
      title: `${b.booking_number ?? "Reserva"} · ${partnerName(b.partner)}`,
      detail: `Prazo do sinal termina ${fmtDateTime(b.hold_expires_at)}`,
    })),
    ...((pendingPartners.count ?? 0) > 0
      ? [{
          key: "pp",
          href: "/partners?status=pending_review",
          tone: "info" as const,
          title: `${pendingPartners.count} ${pendingPartners.count === 1 ? "parceiro" : "parceiros"} para aprovar`,
          detail:
            partnersNoStripeCount > 0
              ? `${partnersNoStripeCount} ainda sem pagamentos ativos (Stripe)`
              : stale.length > 0
                ? `${stale.length} à espera há mais de ${STALE_APPROVAL_DAYS} dias`
                : "Rever perfil e aprovar",
        }]
      : []),
    ...(openReportsCount > 0
      ? [{ key: "rep", href: "/reports", tone: "warning" as const, title: `${openReportsCount} ${openReportsCount === 1 ? "denúncia" : "denúncias"} por decidir`, detail: "Decidir em menos de 24 horas" }]
      : []),
    ...(openTickets > 0
      ? [{ key: "sup", href: "/support", tone: "info" as const, title: `${openTickets} ${openTickets === 1 ? "pedido" : "pedidos"} de suporte`, detail: supportTicketRows[0]?.subject ?? "Por responder" }]
      : []),
  ];

  const action = (t: Todo) => (t.tone === "danger" ? "Abrir" : t.key === "sup" ? "Responder" : t.key === "pp" ? "Rever" : "Ver");
  const toneColor = (t: Todo) => (t.tone === "danger" ? "var(--stat-down)" : t.tone === "warning" ? "#f2a01b" : "#3e5a7a");

  return (
    <div className="page">
      <header className="page-header">
        <div className="page-header-text">
          <p className="page-eyebrow" style={{ marginBottom: 4 }}>{nowLabel.charAt(0).toUpperCase() + nowLabel.slice(1)}</p>
          <h1 className="page-title">Olá, {firstName}</h1>
        </div>
        <div className="page-actions">
          <LiveRefresh intervalSeconds={20} />
          <PeriodPicker current={period} />
        </div>
      </header>

      <StatsPanel {...panelProps(period, r, metrics)} />

      <div className="dash-row">
        <section className="card" style={{ flex: 1.2 }}>
          <div className="card-head">
            <div>
              <h2 className="card-title">Precisa de ti</h2>
              <p className="card-sub">{todos.length === 0 ? "Está tudo em dia." : `${todos.length} ${todos.length === 1 ? "assunto" : "assuntos"}, o mais urgente primeiro`}</p>
            </div>
          </div>
          {todos.length === 0 ? (
            <div className="empty" style={{ borderTop: "1px solid var(--border)" }}>
              <p className="empty-title">Nada pendente</p>
              Disputas, reembolsos, aprovações, denúncias e suporte aparecem aqui.
            </div>
          ) : (
            <ul className="list todo-list" style={{ borderTop: "1px solid var(--border)" }}>
              {todos.map((t) => (
                <li key={t.key} style={{ padding: 0 }}>
                  <Link href={t.href} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", width: "100%" }}>
                    <span aria-hidden style={{ width: 8, height: 8, borderRadius: "50%", flexShrink: 0, background: toneColor(t) }} />
                    <span className="list-main">
                      <span className="list-title" style={{ display: "block" }}>{t.title}</span>
                      <span className="list-sub" style={{ display: "block" }}>{t.detail}</span>
                    </span>
                    <span className={`btn todo-btn ${t.tone === "danger" ? "btn-primary" : "btn-secondary"}`}>{action(t)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card" style={{ flex: 1 }}>
          <div className="card-head">
            <div>
              <h2 className="card-title">Por categoria</h2>
              <p className="card-sub">Reservas {compareLabel(period) === "que ontem" ? "de hoje" : "no período"}</p>
            </div>
          </div>
          {cats.length === 0 ? (
            <div className="empty">Sem reservas no período.</div>
          ) : (
            <div style={{ paddingBottom: 10 }}>
              {cats.map(([label, n]) => (
                <div key={label} className="hbar">
                  <span className="hbar-n">{label}</span>
                  <span className="hbar-b">
                    <i style={{ width: `${(n / catMax) * 100}%` }} />
                  </span>
                  <span className="hbar-x">{n}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="card" style={{ marginTop: 16 }}>
        <div className="card-head">
          <div>
            <h2 className="card-title">Últimas reservas</h2>
            <p className="card-sub">Em tempo real</p>
          </div>
          <Link href="/bookings" className="btn btn-secondary btn-sm">
            Ver todas
          </Link>
        </div>
        <div className="table-wrap">
          {recent.length === 0 ? (
            <div className="empty">Sem reservas ainda.</div>
          ) : (
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Reserva</th>
                          <th>Organizador</th>
                          <th>Serviço</th>
                          <th>Data do evento</th>
                          <th className="num">Valor</th>
                          <th>Estado</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recent.map((b) => {
                          const couple = one(b.couple);
                          const partner = one(b.partner);
                          const proposal = one(b.proposal);
                          return (
                            <tr key={b.id}>
                              <td>
                                <Link href={`/bookings/${b.id}`} className="cell-main">
                                  {b.booking_number}
                                </Link>
                                <span className="cell-sub">{partner?.business_name ?? "—"}</span>
                              </td>
                              <td>{couple?.full_name ?? "—"}</td>
                              <td className="muted">{proposal?.title ?? "—"}</td>
                              <td className="muted nowrap">{fmtDate(b.event_date)}</td>
                              <td className="num">{fmtEur(b.total_amount)}</td>
                              <td>
                                <BookingStatusBadge status={b.status} />
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
          )}
        </div>
      </section>
    </div>
  );
}

// O número da reserva repete-se entre parceiros (CAS-1 de cada um,
// migração 107) — o nome do parceiro identifica a reserva no admin.
function partnerName(p: PartnerRef): string {
  const one = Array.isArray(p) ? p[0] : p;
  return one?.business_name ?? "—";
}
