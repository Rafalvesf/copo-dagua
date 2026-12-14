import { createClient } from "@/lib/supabase/server";
import { netPartnerAmount, ratio } from "@/lib/analytics";
import { panelProps, periodRanges, stableNow, stat, type PeriodKey, type StatMetric } from "@/lib/period";
import { StatsPanel } from "./StatsPanel";

// Os números de cada página do admin (pedido do Rafael, 2026-12-14, mockup
// «Admin com tempo e gráficos»): cartões a deslizar + um gráfico, no
// período escolhido em cima (`?p=`). Só o necessário, 3 a 5 por página.

export type StatsPage =
  | "bookings"
  | "payments"
  | "refunds"
  | "partners"
  | "events"
  | "users"
  | "support"
  | "reports"
  | "reviews"
  | "messages"
  | "newsletter"
  | "tasks";

const LIMIT = 10000;
type Row = Record<string, unknown>;
const d = (k: string) => (r: Row) => r[k] as string | null;
const n = (k: string) => (r: Row) => Number(r[k] ?? 0);

export async function PageStats({ page, period, chart = true }: { page: StatsPage; period: PeriodKey; chart?: boolean }) {
  const supabase = await createClient();
  const r = periodRanges(period, stableNow());
  const since = new Date(r.prevStart).toISOString();
  const rows = async (table: string, cols: string, dateCol: string) => {
    const { data } = await supabase.from(table).select(cols).gte(dateCol, since).range(0, LIMIT - 1);
    return (data ?? []) as unknown as Row[];
  };
  // Várias datas na mesma tabela: lê a partir da mais antiga que interessa.
  const rowsAny = async (table: string, cols: string, dateCols: string[]) => {
    const { data } = await supabase
      .from(table)
      .select(cols)
      .or(dateCols.map((c) => `${c}.gte.${since}`).join(","))
      .range(0, LIMIT - 1);
    return (data ?? []) as unknown as Row[];
  };

  let metrics: StatMetric[] = [];

  if (page === "bookings") {
    const b = await rowsAny("bookings", "created_at, confirmed_at, cancelled_at, total_amount, status", ["created_at", "confirmed_at", "cancelled_at"]);
    const live = b.filter((x) => !String(x.status).startsWith("cancelled") && x.status !== "expired");
    const count = stat("bookings", "Reservas", b, d("created_at"), r);
    const value = stat("value", "Valor reservado", live, d("created_at"), r, { format: "eur", value: n("total_amount") });
    metrics = [
      count,
      value,
      stat("confirmed", "Confirmadas", b, d("confirmed_at"), r),
      stat("cancelled", "Canceladas", b, d("cancelled_at"), r, { invert: true }),
      { ...ratio(value, stat("n", "", live, d("created_at"), r)), key: "avg", label: "Valor médio", format: "eur" },
    ];
  } else if (page === "payments" || page === "refunds") {
    const { data: s } = await supabase.from("platform_settings").select("platform_commission_percentage").eq("id", 1).single();
    const pct = Number((s?.platform_commission_percentage as number | undefined) ?? 0);
    const p = await rowsAny("payments", "paid_at, updated_at, amount, status, refunded_amount, partner_fee_amount", ["paid_at", "updated_at"]);
    const kept = p.filter((x) => x.status === "paid" || Number(x.refunded_amount ?? 0) > 0);
    const net = (x: Row) => netPartnerAmount(Number(x.amount), x.status as string, Number(x.refunded_amount ?? 0), pct);
    if (page === "payments") {
      metrics = [
        stat("paid", "Pago na app", kept, d("paid_at"), r, { format: "eur", value: (x) => net(x) * (1 + pct / 100) }),
        stat("service", "Taxa de serviço", kept, d("paid_at"), r, { format: "eur", value: (x) => (net(x) * pct) / 100 }),
        stat("partnerFee", "Taxa dos parceiros", kept, d("paid_at"), r, { format: "eur", value: n("partner_fee_amount") }),
        stat("count", "Pagamentos", kept, d("paid_at"), r),
        stat("failed", "Falhados", p.filter((x) => x.status === "failed"), d("updated_at"), r, { invert: true }),
      ];
    } else {
      const refunded = p.filter((x) => Number(x.refunded_amount ?? 0) > 0 || x.status === "refunded");
      const c = await rows("bookings", "cancelled_at", "cancelled_at");
      metrics = [
        stat("refunded", "Devolvido", refunded, d("updated_at"), r, {
          format: "eur",
          value: (x) => Number(x.refunded_amount ?? 0) || Number(x.amount) * (1 + pct / 100),
          invert: true,
        }),
        stat("count", "Reembolsos", refunded, d("updated_at"), r, { invert: true }),
        stat("cancelled", "Reservas canceladas", c, d("cancelled_at"), r, { invert: true }),
      ];
    }
  } else if (page === "partners") {
    const p = await rowsAny("partner_profiles", "created_at, submitted_at, reviewed_at, status", ["created_at", "submitted_at", "reviewed_at"]);
    metrics = [
      stat("new", "Novos perfis", p, d("created_at"), r),
      stat("submitted", "Pedidos de verificação", p, d("submitted_at"), r),
      stat("approved", "Aprovados", p.filter((x) => x.status === "published"), d("reviewed_at"), r),
    ];
  } else if (page === "events") {
    const e = await rowsAny("events", "created_at, completed_at, cancelled_at", ["created_at", "completed_at", "cancelled_at"]);
    metrics = [
      stat("created", "Eventos criados", e, d("created_at"), r),
      stat("completed", "Aconteceram", e, d("completed_at"), r),
      stat("cancelled", "Cancelados", e, d("cancelled_at"), r, { invert: true }),
    ];
  } else if (page === "users") {
    const u = await rows("profiles", "created_at, role", "created_at");
    metrics = [
      stat("all", "Novas contas", u, d("created_at"), r),
      stat("couple", "Organizadores", u.filter((x) => x.role === "couple"), d("created_at"), r),
      stat("guest", "Convidados", u.filter((x) => x.role === "guest"), d("created_at"), r),
      stat("partner", "Parceiros", u.filter((x) => x.role === "partner"), d("created_at"), r),
    ];
  } else if (page === "support") {
    const t = await rowsAny("support_tickets", "created_at, resolved_at", ["created_at", "resolved_at"]);
    metrics = [
      stat("opened", "Pedidos", t, d("created_at"), r, { invert: true }),
      stat("resolved", "Resolvidos", t, d("resolved_at"), r),
    ];
  } else if (page === "reports") {
    const t = await rowsAny("content_reports", "created_at, resolved_at, status", ["created_at", "resolved_at"]);
    metrics = [
      stat("opened", "Denúncias", t, d("created_at"), r, { invert: true }),
      stat("removed", "Removidas", t.filter((x) => x.status === "removed"), d("resolved_at"), r),
      stat("dismissed", "Sem efeito", t.filter((x) => x.status === "dismissed"), d("resolved_at"), r),
    ];
  } else if (page === "reviews") {
    const v = await rowsAny("reviews", "created_at, partner_response_at, rating", ["created_at", "partner_response_at"]);
    const count = stat("count", "Avaliações", v, d("created_at"), r);
    const sum = stat("sum", "", v, d("created_at"), r, { value: n("rating") });
    metrics = [
      count,
      { ...ratio(sum, count), key: "avg", label: "Nota média", format: "rating" },
      stat("answered", "Respondidas", v, d("partner_response_at"), r),
      stat("low", "Notas de 1 e 2", v.filter((x) => Number(x.rating) <= 2), d("created_at"), r, { invert: true }),
    ];
  } else if (page === "messages") {
    const m = await rows("admin_messages", "created_at", "created_at");
    metrics = [stat("sent", "Mensagens enviadas", m, d("created_at"), r)];
  } else if (page === "newsletter") {
    const s = await rowsAny("newsletter_signups", "created_at, unsubscribed_at, kind", ["created_at", "unsubscribed_at"]);
    metrics = [
      stat("signups", "Pré-registos", s, d("created_at"), r),
      stat("partners", "Parceiros", s.filter((x) => x.kind === "parceiro"), d("created_at"), r),
      stat("left", "Saíram", s, d("unsubscribed_at"), r, { invert: true }),
    ];
  } else if (page === "tasks") {
    const t = await rowsAny("wedding_tasks", "created_at, completed_at, dismissed_at", ["created_at", "completed_at", "dismissed_at"]);
    metrics = [
      stat("created", "Tarefas sugeridas", t, d("created_at"), r),
      stat("done", "Concluídas", t, d("completed_at"), r),
      stat("dismissed", "Dispensadas", t, d("dismissed_at"), r, { invert: true }),
    ];
  }

  return <StatsPanel {...panelProps(period, r, metrics)} chart={chart} />;
}
