import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { metric, netPartnerAmount, type Metric, type Ranges } from "@/lib/analytics";
import { compareLabel, type PeriodKey } from "@/lib/period";
import { Sparkline } from "@/components/Sparkline";

// Primeira página do admin (pedido do Rafael, 2026-12-14, mockup «landing2»,
// à maneira da Shopify): o lucro do período em grande com o gráfico, os
// outros números à volta, as reservas por categoria e, à direita, o que tem
// de ser tratado agora. Cabe num ecrã 16:10 sem scroll.

const LIMIT = 10000;
const DAY = 86400000;
type Row = Record<string, unknown>;
const s = (r: Row, k: string) => (r[k] as string | null | undefined) ?? null;
const n = (r: Row, k: string) => Number(r[k] ?? 0);
const eur2 = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const eur0 = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const int = (v: number) => Math.round(v).toLocaleString("pt-PT");

// Custo do cartão na Stripe (estimado: cartões europeus, 1,5 % + 0,25 €).
const STRIPE_PCT = 0.015;
const STRIPE_FIXED = 0.25;

function ago(ms: number): string {
  const m = Math.round(ms / 60000);
  if (m < 60) return `há ${Math.max(1, m)} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `há ${h} h`;
  const d = Math.round(h / 24);
  return d === 1 ? "desde ontem" : `há ${d} dias`;
}
function inTime(ms: number): string {
  const m = Math.round(ms / 60000);
  if (m <= 0) return "já passou";
  if (m < 60) return `em ${m} min`;
  return `em ${Math.round(m / 60)} h`;
}
function one<T>(x: T | T[] | null | undefined): T | null {
  return Array.isArray(x) ? (x[0] ?? null) : (x ?? null);
}

function Delta({ m, invert, note }: { m: Metric; invert?: boolean; note?: string }) {
  if (note) return <span className="tov-d tov-d-flat">{note}</span>;
  if (!m.prev) return <span className="tov-d tov-d-flat">{m.value ? "sem histórico" : "sem movimento"}</span>;
  const p = ((m.value - m.prev) / Math.abs(m.prev)) * 100;
  const good = p >= 0 !== Boolean(invert);
  return (
    <span className={`tov-d ${good ? "tov-d-up" : "tov-d-down"}`}>
      {p >= 0 ? "▲" : "▼"} {Math.abs(p).toFixed(0)} %
    </span>
  );
}

function Kpi({ label, value, m, invert, note, href }: { label: string; value: string; m: Metric; invert?: boolean; note?: string; href?: string }) {
  const good = m.value >= m.prev !== Boolean(invert);
  const body = (
    <>
      <span className="tov-k">{label}</span>
      <span className="tov-v">{value}</span>
      <span className="tov-row">
        <Delta m={m} invert={invert} note={note} />
        <Sparkline points={m.series} color={good || note ? "var(--accent)" : "var(--stat-down)"} />
      </span>
    </>
  );
  return href ? (
    <Link href={href} className="tov-kpi">
      {body}
    </Link>
  ) : (
    <div className="tov-kpi">{body}</div>
  );
}

function ProfitChart({ cur, prev, labels, lastIdx }: { cur: number[]; prev: number[]; labels: string[]; lastIdx: number }) {
  const W = 600;
  const H = 150;
  const nB = cur.length;
  const acc = (a: number[]) => a.reduce<number[]>((o, v, i) => [...o, (o[i - 1] ?? 0) + v], []);
  const c = acc(cur).slice(0, lastIdx + 1);
  const p = acc(prev);
  const max = Math.max(...c, ...p, 1) * 1.08;
  const x = (i: number) => (nB <= 1 ? 0 : (i / (nB - 1)) * W);
  const y = (v: number) => H - (v / max) * H;
  const line = (a: number[]) => a.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const every = Math.max(1, Math.ceil(nB / 5));
  return (
    <div className="tov-chart">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
        <line x1={0} x2={W} y1={H / 2} y2={H / 2} className="tov-grid" />
        <line x1={0} x2={W} y1={H - 0.5} y2={H - 0.5} className="tov-grid" />
        <polyline points={line(p)} fill="none" className="tov-prev" vectorEffect="non-scaling-stroke" />
        {c.length > 1 && <polygon points={`0,${H} ${line(c)} ${x(c.length - 1).toFixed(1)},${H}`} className="tov-area" />}
        <polyline points={line(c)} fill="none" className="tov-cur" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="tov-axis">
        {labels.map((l, i) => (
          <span key={i}>{i % every === 0 || i === nB - 1 ? l : ""}</span>
        ))}
      </div>
    </div>
  );
}

type Todo = { key: string; tone: "r" | "y" | "b"; title: string; sub: string; when: string; href: string; cta: string };

export async function TodayOverview({ period, r, nowMs }: { period: PeriodKey; r: Ranges; nowMs: number }) {
  const db = createAdminClient();
  const since = new Date(r.prevStart).toISOString();
  const nowIso = new Date(nowMs).toISOString();
  const soon = new Date(nowMs + 6 * 3600000).toISOString();
  const q = (table: string, cols: string, dateCol: string) => db.from(table).select(cols).gte(dateCol, since).range(0, LIMIT - 1);

  const [paymentsR, bookingsR, cancelledR, usersR, partnersNewR, settingsR, proR, catsR, holdsR, disputesR, ticketsR, reportsR, refundsR, pendingPartnersR] =
    await Promise.all([
      db
        .from("payments")
        .select("paid_at, updated_at, amount, status, refunded_amount, partner_fee_amount")
        .or(`paid_at.gte.${since},updated_at.gte.${since}`)
        .range(0, LIMIT - 1),
      q("bookings", "created_at, partner_id", "created_at"),
      q("bookings", "cancelled_at", "cancelled_at"),
      q("profiles", "created_at", "created_at"),
      db.from("partner_profiles").select("reviewed_at").eq("status", "published").gte("reviewed_at", since).range(0, LIMIT - 1),
      db.from("platform_settings").select("*").eq("id", 1).maybeSingle(),
      db.from("partner_profiles").select("pro_until, pro_interval, pro_subscription_id, pro_trial_used_at").gt("pro_until", nowIso),
      db.from("partner_profile_categories").select("partner_id, partner_categories(label_pt)").range(0, LIMIT - 1),
      db
        .from("bookings")
        .select("id, booking_number, hold_expires_at, total_amount, partner:partner_profiles!bookings_partner_id_fkey(business_name)")
        .eq("status", "awaiting_deposit")
        .lt("hold_expires_at", soon)
        .order("hold_expires_at", { ascending: true })
        .limit(5),
      db
        .from("disputes")
        .select("id, booking_id, reason, description, created_at")
        .eq("status", "open")
        .order("created_at", { ascending: true })
        .limit(5),
      db.from("support_tickets").select("id, subject, created_at").in("status", ["open", "pending"]).order("created_at", { ascending: true }),
      db.from("content_reports").select("id, kind, created_at").eq("status", "open").order("created_at", { ascending: true }),
      db
        .from("payments")
        .select("id, bookings!inner(status)", { count: "exact", head: true })
        .eq("status", "paid")
        .in("bookings.status", ["cancelled_by_couple", "cancelled_by_partner"]),
      db.from("partner_profiles").select("id, submitted_at").eq("status", "pending_review").order("submitted_at", { ascending: true }),
    ]);

  const settings = (settingsR.data ?? {}) as Row;
  const pct = n(settings, "platform_commission_percentage");
  const priceMonth = n(settings, "pro_price_monthly") || 29;
  const priceYear = n(settings, "pro_price_yearly") || priceMonth * 12;
  const trialMonths = n(settings, "pro_trial_months");
  const compare = compareLabel(period);

  // ---- Dinheiro ----
  const payments = (paymentsR.data ?? []) as unknown as Row[];
  const kept = payments.filter((p) => s(p, "paid_at") && (s(p, "status") === "paid" || n(p, "refunded_amount") > 0));
  const net = (p: Row) => netPartnerAmount(n(p, "amount"), s(p, "status"), n(p, "refunded_amount"), pct);
  const gross = (p: Row) => net(p) * (1 + pct / 100);
  const paidAt = (p: Row) => s(p, "paid_at");
  const service = metric(kept, paidAt, r, (p) => (net(p) * pct) / 100);
  const partnerFee = metric(kept, paidAt, r, (p) => n(p, "partner_fee_amount"));
  const stripe = metric(kept, paidAt, r, (p) => gross(p) * STRIPE_PCT + STRIPE_FIXED);
  const paidM = metric(kept, paidAt, r, gross);
  const refunded = metric(
    payments.filter((p) => n(p, "refunded_amount") > 0 || s(p, "status") === "refunded"),
    (p) => s(p, "updated_at"),
    r,
    (p) => n(p, "refunded_amount") || gross(p),
  );

  // Premium: quem paga (com subscrição e fora do teste) e quem está em teste.
  const pro = (proR.data ?? []) as unknown as Row[];
  const trialEnd = (p: Row) => {
    const t = s(p, "pro_trial_used_at");
    return t ? new Date(t).getTime() + trialMonths * 30 * DAY : 0;
  };
  const inTrial = pro.filter((p) => trialEnd(p) > nowMs);
  const paying = pro.filter((p) => s(p, "pro_subscription_id") && trialEnd(p) <= nowMs);
  const mrr = paying.reduce((a, p) => a + (s(p, "pro_interval") === "year" ? priceYear / 12 : priceMonth), 0);
  // Mensalidades no período: estimadas a partir de quem paga hoje (a Stripe
  // não está ligada ao admin), repartidas por dia.
  const subs: Metric = {
    value: (mrr / 30) * ((r.end - r.start) / DAY),
    prev: (mrr / 30) * ((r.prevEnd - r.prevStart) / DAY),
    series: r.buckets.map((b) => (mrr / 30) * ((b.end - b.start) / DAY)),
    prevSeries: r.prevBuckets.map((b) => (mrr / 30) * ((b.end - b.start) / DAY)),
  };

  const sum = (...ms: Metric[]) => (k: "value" | "prev") => ms.reduce((a, m) => a + m[k], 0);
  const profitCur = r.buckets.map((_, i) => service.series[i] + partnerFee.series[i] + subs.series[i] - stripe.series[i]);
  const profitPrev = r.prevBuckets.map((_, i) => service.prevSeries[i] + partnerFee.prevSeries[i] + subs.prevSeries[i] - stripe.prevSeries[i]);
  const profit = sum(service, partnerFee, subs)("value") - stripe.value;
  // Hoje: compara com ontem até à mesma hora.
  const lastIdx = Math.max(0, r.buckets.findIndex((b) => nowMs >= b.start && nowMs < b.end));
  const lastShown = nowMs >= r.end ? r.buckets.length - 1 : lastIdx;
  const prevSameTime = profitPrev.slice(0, lastShown + 1).reduce((a, v) => a + v, 0);
  const profitDelta = prevSameTime ? ((profit - prevSameTime) / Math.abs(prevSameTime)) * 100 : null;
  const sameTimeLabel = period === "1" ? "que ontem à mesma hora" : compare;

  // ---- Os outros números ----
  const bookings = (bookingsR.data ?? []) as unknown as Row[];
  const bookingsM = metric(bookings, (b) => s(b, "created_at"), r);
  const cancelledM = metric((cancelledR.data ?? []) as unknown as Row[], (b) => s(b, "cancelled_at"), r);
  const usersM = metric((usersR.data ?? []) as unknown as Row[], (u) => s(u, "created_at"), r);
  const partnersM = metric((partnersNewR.data ?? []) as unknown as Row[], (p) => s(p, "reviewed_at"), r);
  const subsM: Metric = { value: mrr, prev: mrr, series: r.buckets.map(() => mrr), prevSeries: r.prevBuckets.map(() => mrr) };

  // ---- Por categoria (a primeira do parceiro) ----
  const catOf = new Map<string, string>();
  for (const row of (catsR.data ?? []) as unknown as Row[]) {
    const id = s(row, "partner_id");
    const label = one(row.partner_categories as { label_pt?: string } | { label_pt?: string }[] | null)?.label_pt;
    if (id && label && !catOf.has(id)) catOf.set(id, label);
  }
  const byCat = new Map<string, number>();
  for (const b of bookings) {
    const t = new Date(s(b, "created_at") ?? 0).getTime();
    if (t < r.start || t >= r.end) continue;
    const label = catOf.get(s(b, "partner_id") ?? "") ?? "Sem categoria";
    byCat.set(label, (byCat.get(label) ?? 0) + 1);
  }
  const cats = [...byCat.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  const catMax = cats[0]?.[1] ?? 1;

  // ---- Para tratar agora ----
  const todos: Todo[] = [];
  for (const h of (holdsR.data ?? []) as unknown as Row[]) {
    const partner = one(h.partner as { business_name?: string } | { business_name?: string }[] | null)?.business_name ?? "Parceiro";
    const t = new Date(s(h, "hold_expires_at") ?? 0).getTime();
    todos.push({
      key: `h-${s(h, "id")}`,
      tone: "r",
      title: `Sinal da reserva ${s(h, "booking_number") ?? ""} acaba ${t - nowMs < 0 ? "já" : "hoje"}`.trim(),
      sub: `${partner}, ${eur0.format(n(h, "total_amount"))}`,
      when: inTime(t - nowMs),
      href: `/bookings/${s(h, "id")}`,
      cta: "Ver reserva",
    });
  }
  for (const d of (disputesR.data ?? []) as unknown as Row[]) {
    todos.push({
      key: `d-${s(d, "id")}`,
      tone: "r",
      title: "Disputa aberta",
      sub: (s(d, "description") ?? s(d, "reason") ?? "Por decidir").slice(0, 70),
      when: ago(nowMs - new Date(s(d, "created_at") ?? 0).getTime()),
      href: `/disputes/${s(d, "id")}`,
      cta: "Decidir",
    });
  }
  const tickets = (ticketsR.data ?? []) as unknown as Row[];
  if (tickets.length) {
    todos.push({
      key: "sup",
      tone: "y",
      title: tickets.length === 1 ? "1 reclamação no suporte" : `${tickets.length} reclamações no suporte`,
      sub: `«${(s(tickets[0], "subject") ?? "Sem assunto").slice(0, 50)}»${tickets.length > 1 ? ` e mais ${tickets.length - 1}` : ""}`,
      when: `a mais antiga ${ago(nowMs - new Date(s(tickets[0], "created_at") ?? 0).getTime())}`,
      href: "/support",
      cta: "Responder",
    });
  }
  const reports = (reportsR.data ?? []) as unknown as Row[];
  if (reports.length) {
    const left = new Date(s(reports[0], "created_at") ?? 0).getTime() + DAY - nowMs;
    todos.push({
      key: "rep",
      tone: left < 6 * 3600000 ? "r" : "y",
      title: reports.length === 1 ? "1 denúncia por decidir" : `${reports.length} denúncias por decidir`,
      sub: "Decidir em menos de 24 horas",
      when: left > 0 ? `faltam ${Math.max(1, Math.round(left / 3600000))} h` : "fora do prazo",
      href: "/reports",
      cta: "Ver",
    });
  }
  const refundsCount = refundsR.count ?? 0;
  if (refundsCount) {
    todos.push({
      key: "ref",
      tone: "y",
      title: refundsCount === 1 ? "1 reembolso por confirmar" : `${refundsCount} reembolsos por confirmar`,
      sub: "Pagamentos de reservas canceladas",
      when: "",
      href: "/refunds",
      cta: "Confirmar",
    });
  }
  const pendingPartners = (pendingPartnersR.data ?? []) as unknown as Row[];
  if (pendingPartners.length) {
    const stale = pendingPartners.filter((p) => nowMs - new Date(s(p, "submitted_at") ?? nowMs).getTime() > 3 * DAY).length;
    todos.push({
      key: "pp",
      tone: "b",
      title: pendingPartners.length === 1 ? "1 parceiro por aprovar" : `${pendingPartners.length} parceiros por aprovar`,
      sub: stale ? `${stale} à espera há mais de 3 dias` : "Rever o perfil e aprovar",
      when: "",
      href: "/partners?status=pending_review",
      cta: "Rever",
    });
  }
  const groups: { tone: Todo["tone"]; label: string }[] = [
    { tone: "r", label: "Urgente" },
    { tone: "y", label: "Hoje" },
    { tone: "b", label: "Esta semana" },
  ];
  const count = (t: Todo["tone"]) => todos.filter((x) => x.tone === t).length;

  const profitLabel = period === "1" ? "Lucro de hoje" : period === "365" ? "Lucro do ano" : `Lucro dos últimos ${period} dias`;

  return (
    <div className="tov">
      <div className="tov-left">
      <section className="tov-hero">
        <span className="tov-k">{profitLabel}</span>
        <span className="tov-big">{eur2.format(profit)}</span>
        <span className="tov-sub">
          {profitDelta === null ? (
            <span className="tov-d tov-d-flat">sem histórico</span>
          ) : (
            <span className={`tov-d ${profitDelta >= 0 ? "tov-d-up" : "tov-d-down"}`}>
              {profitDelta >= 0 ? "▲" : "▼"} {Math.abs(profitDelta).toFixed(0)} % {sameTimeLabel}
            </span>
          )}
          <span className="tov-legend">
            <i /> {period === "1" ? "ontem" : "período anterior"}
          </span>
        </span>
        <ProfitChart cur={profitCur} prev={profitPrev} labels={r.buckets.map((b) => b.label)} lastIdx={lastShown} />
        <div className="tov-brk">
          <div>
            <b>{eur2.format(service.value)}</b>Taxa de serviço
          </div>
          <div>
            <b>{eur2.format(subs.value)}</b>Mensalidades
          </div>
          <div>
            <b>{eur2.format(partnerFee.value)}</b>Taxa dos parceiros
          </div>
          <div>
            <b>{stripe.value > 0 ? "−" : ""}{eur2.format(stripe.value)}</b>Stripe (estimado)
          </div>
          <div>
            <b>{eur0.format(refunded.value)}</b>Devolvido
          </div>
        </div>
      </section>

      <div className="tov-ring">
        <Kpi label="Pago na app" value={eur0.format(paidM.value)} m={paidM} href="/payments" />
        <Kpi label="Reservas" value={int(bookingsM.value)} m={bookingsM} href="/bookings" />
        <Kpi
          label="Premium (por mês)"
          value={eur0.format(mrr)}
          m={subsM}
         
          note={`${paying.length} a pagar, ${inTrial.length} em teste`}
          href="/commissions"
        />
        <Kpi label="Novos utilizadores" value={int(usersM.value)} m={usersM} href="/users" />
        <Kpi label="Novos parceiros" value={int(partnersM.value)} m={partnersM} href="/partners" />
        <Kpi label="Canceladas" value={int(cancelledM.value)} m={cancelledM} invert href="/bookings" />
      </div>

      <section className="tov-cats">
        <div className="tov-cats-head">
          <h2>Reservas por categoria{period === "1" ? ", hoje" : ""}</h2>
          <Link href="/bookings">Ver tudo ›</Link>
        </div>
        {cats.length === 0 ? (
          <p className="tov-empty">Sem reservas no período.</p>
        ) : (
          cats.map(([label, v]) => (
            <div key={label} className="hbar">
              <span className="hbar-n">{label}</span>
              <span className="hbar-b">
                <i style={{ width: `${(v / catMax) * 100}%` }} />
              </span>
              <span className="hbar-x">{v}</span>
            </div>
          ))
        )}
      </section>
      </div>

      <section className="tov-now">
        <div className="tov-now-head">
          <h2>Para tratar agora</h2>
          <p>O mais urgente primeiro. Atualiza sozinho.</p>
          <div className="tov-counts">
            <span className="tc-r">{count("r")} {count("r") === 1 ? "urgente" : "urgentes"}</span>
            <span className="tc-y">{count("y")} hoje</span>
            <span className="tc-b">{count("b")} esta semana</span>
          </div>
        </div>
        <div className="tov-list">
          {todos.length === 0 ? (
            <p className="tov-empty" style={{ padding: "24px 16px" }}>
              Nada por tratar. Disputas, sinais a acabar, reclamações, denúncias e aprovações aparecem aqui.
            </p>
          ) : (
            groups.map((g) =>
              count(g.tone) === 0 ? null : (
                <div key={g.tone}>
                  <div className={`tov-grp tov-grp-${g.tone}`}>
                    <i>{count(g.tone)}</i>
                    {g.label}
                  </div>
                  {todos
                    .filter((t) => t.tone === g.tone)
                    .map((t) => (
                      <Link key={t.key} href={t.href} className={`tov-item tov-item-${t.tone}`}>
                        <span className="tov-bar" />
                        <span className="tov-m">
                          <b>{t.title}</b>
                          <span>{t.sub}</span>
                        </span>
                        {t.when && <span className="tov-when">{t.when}</span>}
                        <span className={`btn todo-btn ${t.tone === "r" ? "btn-primary" : "btn-secondary"}`}>{t.cta}</span>
                      </Link>
                    ))}
                </div>
              ),
            )
          )}
        </div>
      </section>
    </div>
  );
}
