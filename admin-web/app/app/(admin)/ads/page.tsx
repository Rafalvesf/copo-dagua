import { requireAdmin } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";
import { Card, Empty, PageHeader } from "@/components/ui";
import { AdActions, NewAdForm } from "./controls";

type Ad = {
  id: string;
  anchor: string;
  title: string;
  body: string | null;
  image_url: string | null;
  partner_id: string | null;
  zones: string[];
  starts_at: string | null;
  ends_at: string | null;
  status: string;
  created_at: string;
};

const PLACE: Record<string, string> = {
  "explorar.para_ti": "C, Explorar «Para ti»",
  "parceiros.destaque": "C, Parceiros «Em destaque»",
  "explorar.meio": "B, Explorar",
  "parceiros.meio": "B, Parceiros",
};

function day(iso: string | null) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("pt-PT", { day: "numeric", month: "short", year: "numeric" });
}

function statusOf(ad: Ad): { label: string; cls: string } {
  if (ad.status !== "published") return { label: ad.status === "archived" ? "Arquivado" : "Rascunho", cls: "badge" };
  const now = Date.now();
  if (ad.ends_at && new Date(ad.ends_at).getTime() <= now) return { label: "Acabou", cls: "badge" };
  if (ad.starts_at && new Date(ad.starts_at).getTime() > now) return { label: "Agendado", cls: "badge badge-info" };
  return { label: "No ar", cls: "badge badge-success" };
}

export default async function AdsPage() {
  await requireAdmin();
  const supabase = await createClient();

  const [anchorsRes, adsRes, partnersRes] = await Promise.all([
    supabase.from("app_anchors").select("key, ads_only").in("key", Object.keys(PLACE)),
    supabase
      .from("app_cards")
      .select("id, anchor, title, body, image_url, partner_id, zones, starts_at, ends_at, status, created_at")
      .eq("sponsored", true)
      .order("created_at", { ascending: false }),
    supabase.from("partner_profiles").select("id, business_name").eq("status", "published").order("business_name").limit(1000),
  ]);

  // A 260 junta os lugares do carrossel; sem ela não há onde pôr o C.
  const ready = !anchorsRes.error && (anchorsRes.data ?? []).length === Object.keys(PLACE).length;
  const ads = (adsRes.data ?? []) as Ad[];
  const partners = ((partnersRes.data ?? []) as { id: string; business_name: string | null }[]).map((p) => ({
    id: p.id,
    name: p.business_name ?? "Sem nome",
  }));
  const partnerName = new Map(partners.map((p) => [p.id, p.name]));

  // Vistas (uma por sessão) e toques de cada anúncio.
  const stats = new Map<string, { views: number; taps: number }>();
  await Promise.all(
    ads.map(async (ad) => {
      const [v, t] = await Promise.all([
        supabase.from("app_card_events").select("id", { count: "exact", head: true }).eq("card_id", ad.id).eq("kind", "view"),
        supabase.from("app_card_events").select("id", { count: "exact", head: true }).eq("card_id", ad.id).eq("kind", "tap"),
      ]);
      stats.set(ad.id, { views: v.count ?? 0, taps: t.count ?? 0 });
    }),
  );

  const live = ads.filter((a) => statusOf(a).label === "No ar").length;

  return (
    <div className="page">
      <PageHeader
        title="Publicidade"
        subtitle={`${live} no ar de ${ads.length}. O C é um cartão igual aos outros no 3.º lugar do carrossel, com «Patrocinado»; vários rodam ao mesmo tempo. O B é a foto a toda a largura entre a 1.ª e a 2.ª secção, um por página, zona e datas, e cada pessoa vê-o no máximo 3 vezes por dia. Para ver os lugares sem criar nada, abre a app com ?anuncios=demo.`}
      />
      {!ready && (
        <Card tone="warning" title="Falta a migração 260">
          <p>Corre a 260 em Migrações pendentes. Sem ela não há os lugares do carrossel nem as regras novas da publicidade.</p>
        </Card>
      )}
      <Card title="Novo anúncio">
        <NewAdForm partners={partners} disabled={!ready} />
      </Card>
      <Card flush title="Anúncios">
        {adsRes.error ? (
          <Empty title="Não foi possível carregar os anúncios" />
        ) : ads.length === 0 ? (
          <Empty title="Ainda sem anúncios" />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Anúncio</th>
                  <th>Lugar</th>
                  <th>Zonas</th>
                  <th>Datas</th>
                  <th style={{ textAlign: "right" }}>Vistas</th>
                  <th style={{ textAlign: "right" }}>Toques</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {ads.map((ad) => {
                  const s = statusOf(ad);
                  const st = stats.get(ad.id) ?? { views: 0, taps: 0 };
                  const rate = st.views > 0 ? ` (${Math.round((st.taps / st.views) * 1000) / 10} %)` : "";
                  const from = day(ad.starts_at);
                  const to = day(ad.ends_at);
                  return (
                    <tr key={ad.id}>
                      <td>
                        <div className="row" style={{ gap: 10, flexWrap: "nowrap" }}>
                          {ad.image_url && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={ad.image_url} alt="" width={44} height={44} style={{ objectFit: "cover", flexShrink: 0 }} />
                          )}
                          <div style={{ minWidth: 0 }}>
                            <span className="cell-main">{ad.title}</span>{" "}
                            <span className={s.cls}>{s.label}</span>
                            <div className="field-hint">
                              {[ad.partner_id ? partnerName.get(ad.partner_id) ?? "Parceiro" : null, ad.body].filter(Boolean).join(", ")}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>{PLACE[ad.anchor] ?? ad.anchor}</td>
                      <td>{ad.zones.length ? ad.zones.join(", ") : "Todo o país"}</td>
                      <td>{from || to ? `${from ?? "Já"} a ${to ?? "sem fim"}` : "Sem datas"}</td>
                      <td style={{ textAlign: "right" }}>{st.views}</td>
                      <td style={{ textAlign: "right" }}>{st.taps}{rate}</td>
                      <td style={{ textAlign: "right" }}><AdActions id={ad.id} status={ad.status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
