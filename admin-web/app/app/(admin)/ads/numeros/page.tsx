import Link from "next/link";
import { requireAdmin } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";
import { Card, Empty, PageHeader } from "@/components/ui";
import { Sparkline } from "@/components/Sparkline";
import { AdToggle } from "./toggle";

// Publicidade e números (pedido do Rafael, 2026-12-19): todos os anúncios
// pagos, ligados e desligados, com vistas, toques, reservas e as contas
// (CTR, CPC, CPM, CPA, ROAS). Os números vêm de `app_card_stats` (261):
// uma reserva conta se a pessoa tocou no anúncio do parceiro e reservou com
// ele até 30 dias depois.

type Ad = {
  id: string;
  anchor: string;
  design: string;
  title: string;
  advertiser: string | null;
  image_url: string | null;
  zones: string[];
  starts_at: string | null;
  ends_at: string | null;
  status: string;
  paid_amount: number | null;
};
type Stat = { card_id: string; views: number; viewers: number; taps: number; tappers: number; bookings: number; booking_value: number };

const PLACE: Record<string, string> = {
  "explorar.para_ti": "Cartão, Explorar",
  "parceiros.destaque": "Cartão, Parceiros",
  "explorar.meio": "Foto grande, Explorar",
  "parceiros.meio": "Foto grande, Parceiros",
};
const PERIODS = [7, 30, 90];

const eur = (n: number) => n.toLocaleString("pt-PT", { style: "currency", currency: "EUR", maximumFractionDigits: n < 10 ? 2 : 0 });
const pct = (a: number, b: number) => (b > 0 ? `${(Math.round((a / b) * 1000) / 10).toLocaleString("pt-PT")} %` : "—");
const per = (cost: number | null, n: number) => (cost != null && n > 0 ? eur(cost / n) : "—");
const day = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("pt-PT", { day: "numeric", month: "short" }) : null);

function period(days: number) {
  const now = Date.now();
  return { from: new Date(now - days * 86400000).toISOString(), to: new Date(now).toISOString() };
}

function state(ad: Ad): { label: string; cls: string; on: boolean } {
  if (ad.status !== "published") return { label: "Desativado", cls: "badge", on: false };
  const now = Date.now();
  if (ad.ends_at && new Date(ad.ends_at).getTime() <= now) return { label: "Acabou", cls: "badge", on: true };
  if (ad.starts_at && new Date(ad.starts_at).getTime() > now) return { label: "Agendado", cls: "badge badge-info", on: true };
  return { label: "Ativo", cls: "badge badge-success", on: true };
}

export default async function AdNumbersPage({ searchParams }: { searchParams: Promise<{ dias?: string }> }) {
  await requireAdmin();
  const { dias } = await searchParams;
  const days = PERIODS.includes(Number(dias)) ? Number(dias) : 30;
  const supabase = await createClient();
  const { from, to } = period(days);

  const [adsRes, statsRes] = await Promise.all([
    supabase
      .from("app_cards")
      .select("id, anchor, design, title, advertiser, image_url, zones, starts_at, ends_at, status, paid_amount")
      .eq("sponsored", true)
      .neq("status", "archived")
      .order("created_at", { ascending: false }),
    supabase.rpc("app_card_stats", { p_from: from, p_to: to }),
  ]);
  const ads = (adsRes.data ?? []) as Ad[];
  const stats = new Map(((statsRes.data ?? []) as Stat[]).map((s) => [s.card_id, s]));
  const daily = new Map<string, number[]>();
  await Promise.all(
    ads.map(async (a) => {
      const { data } = await supabase.rpc("app_card_daily", { p_card: a.id, p_days: days });
      daily.set(a.id, ((data ?? []) as { taps: number }[]).map((d) => Number(d.taps)));
    }),
  );

  const zero: Stat = { card_id: "", views: 0, viewers: 0, taps: 0, tappers: 0, bookings: 0, booking_value: 0 };
  const sum = ads.reduce(
    (t, a) => {
      const s = stats.get(a.id) ?? zero;
      return {
        paid: t.paid + Number(a.paid_amount ?? 0),
        views: t.views + Number(s.views),
        taps: t.taps + Number(s.taps),
        bookings: t.bookings + Number(s.bookings),
        value: t.value + Number(s.booking_value),
      };
    },
    { paid: 0, views: 0, taps: 0, bookings: 0, value: 0 },
  );
  const active = ads.filter((a) => state(a).label === "Ativo").length;

  const kpis: [string, string, string?][] = [
    ["Recebido dos anunciantes", eur(sum.paid), `${ads.length} anúncios, ${active} ativos`],
    ["Vistas", sum.views.toLocaleString("pt-PT")],
    ["Toques", sum.taps.toLocaleString("pt-PT"), `CTR ${pct(sum.taps, sum.views)}`],
    ["Reservas", sum.bookings.toLocaleString("pt-PT"), `conversão ${pct(sum.bookings, sum.taps)}`],
    ["Valor das reservas", eur(sum.value), `ROAS ${sum.paid > 0 ? `${(Math.round((sum.value / sum.paid) * 10) / 10).toLocaleString("pt-PT")}×` : "—"}`],
    ["CPC médio", per(sum.paid || null, sum.taps), `CPM ${sum.views > 0 && sum.paid ? eur((sum.paid / sum.views) * 1000) : "—"}`],
  ];

  return (
    <div className="page">
      <PageHeader
        title="Publicidade e números"
        back={{ href: "/ads", label: "Modo criador" }}
        subtitle="Todos os anúncios pagos, ativos e desativados. Uma reserva conta quando a pessoa tocou no anúncio e reservou com esse parceiro até 30 dias depois. O CPC, o CPM e o CPA usam o valor que o anunciante pagou."
        actions={
          <div className="row" style={{ gap: 6 }}>
            {PERIODS.map((p) => (
              <Link key={p} href={`/ads/numeros?dias=${p}`} className={p === days ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm"}>
                {p} dias
              </Link>
            ))}
          </div>
        }
      />
      {statsRes.error && (
        <Card tone="warning" title="Falta a migração 261">
          <p>Os números precisam da 261 (Migrações pendentes).</p>
        </Card>
      )}
      <div className="grid grid-3">
        {kpis.map(([label, value, sub]) => (
          <Card key={label}>
            <div className="field-label">{label}</div>
            <div style={{ fontSize: 26, fontWeight: 700, fontVariantNumeric: "tabular-nums", margin: "4px 0" }}>{value}</div>
            {sub && <div className="field-hint">{sub}</div>}
          </Card>
        ))}
      </div>
      <Card flush title={`Anúncios (${ads.length})`}>
        {ads.length === 0 ? (
          <Empty title="Ainda sem publicidade" />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Anúncio</th>
                  <th>Lugar</th>
                  <th style={{ textAlign: "right" }}>Pago</th>
                  <th style={{ textAlign: "right" }}>Vistas</th>
                  <th style={{ textAlign: "right" }}>Pessoas</th>
                  <th style={{ textAlign: "right" }}>Toques</th>
                  <th style={{ textAlign: "right" }}>CTR</th>
                  <th style={{ textAlign: "right" }}>CPC</th>
                  <th style={{ textAlign: "right" }}>CPM</th>
                  <th style={{ textAlign: "right" }}>Reservas</th>
                  <th style={{ textAlign: "right" }}>Conversão</th>
                  <th style={{ textAlign: "right" }}>CPA</th>
                  <th style={{ textAlign: "right" }}>Valor</th>
                  <th style={{ textAlign: "right" }}>ROAS</th>
                  <th>Toques por dia</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {ads.map((a) => {
                  const s = stats.get(a.id) ?? zero;
                  const st = state(a);
                  const paid = a.paid_amount == null ? null : Number(a.paid_amount);
                  const views = Number(s.views), taps = Number(s.taps), bookings = Number(s.bookings), value = Number(s.booking_value);
                  const since = day(a.starts_at);
                  const until = day(a.ends_at);
                  return (
                    <tr key={a.id}>
                      <td>
                        <Link href={`/ads?card=${a.id}`} className="cell-main">{a.title}</Link> <span className={st.cls}>{st.label}</span>
                        <div className="field-hint">
                          {[a.advertiser, a.zones.filter(Boolean).length ? a.zones.join(", ") : "Todo o país", since || until ? `${since ?? "já"} a ${until ?? "sem fim"}` : null]
                            .filter(Boolean)
                            .join(", ")}
                        </div>
                      </td>
                      <td>{PLACE[a.anchor] ?? a.anchor}</td>
                      <td style={{ textAlign: "right" }}>{paid == null ? "—" : eur(paid)}</td>
                      <td style={{ textAlign: "right" }}>{views}</td>
                      <td style={{ textAlign: "right" }}>{Number(s.viewers)}</td>
                      <td style={{ textAlign: "right" }}>{taps}</td>
                      <td style={{ textAlign: "right" }}>{pct(taps, views)}</td>
                      <td style={{ textAlign: "right" }}>{per(paid, taps)}</td>
                      <td style={{ textAlign: "right" }}>{paid != null && views > 0 ? eur((paid / views) * 1000) : "—"}</td>
                      <td style={{ textAlign: "right" }}>{bookings}</td>
                      <td style={{ textAlign: "right" }}>{pct(bookings, taps)}</td>
                      <td style={{ textAlign: "right" }}>{per(paid, bookings)}</td>
                      <td style={{ textAlign: "right" }}>{eur(value)}</td>
                      <td style={{ textAlign: "right" }}>{paid ? `${(Math.round((value / paid) * 10) / 10).toLocaleString("pt-PT")}×` : "—"}</td>
                      <td><Sparkline points={daily.get(a.id) ?? []} /></td>
                      <td style={{ textAlign: "right" }}><AdToggle id={a.id} on={st.on} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <p className="field-hint">
        CTR = toques ÷ vistas. CPC = pago ÷ toques. CPM = pago por cada 1000 vistas. Conversão = reservas ÷ toques. CPA = pago ÷ reservas. ROAS = valor das reservas ÷ pago. As vistas contam uma vez por pessoa e por sessão; sem sessão iniciada não se contam.
      </p>
    </div>
  );
}
