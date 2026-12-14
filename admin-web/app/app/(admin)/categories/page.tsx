import { requireAdmin } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";
import { ToggleSwitch, ShopsSwitch, PilotSegment, NewCategoryButton, RowMenu } from "./category-controls";
import type { PartnerCategory } from "@/lib/types";
import { Card, Empty, PageHeader } from "@/components/ui";

export default async function CategoriesPage() {
  await requireAdmin();

  const supabase = await createClient();
  const { data: categories, error } = await supabase
    .from("partner_categories")
    .select("*")
    .order("label_pt");

  const { data: counts } = await supabase.from("partner_profile_categories").select("category_id");
  const countByCategory = new Map<string, number>();
  (counts ?? []).forEach((row: { category_id: string }) => {
    countByCategory.set(row.category_id, (countByCategory.get(row.category_id) ?? 0) + 1);
  });

  const rows = (categories ?? []) as PartnerCategory[];
  const active = rows.filter((c) => c.is_active).length;

  // Lojas (migração 256); sem a coluna, ficam ligadas.
  const { data: settings } = await supabase.from("platform_settings").select("*").eq("id", 1).maybeSingle();
  const shopsOn = (settings as { shops_enabled?: boolean } | null)?.shops_enabled ?? true;
  const pilotOn = !shopsOn && rows.every((c) => c.is_active === (c.slug === "restaurants"));

  return (
    <div className="page">
      <PageHeader title="Categorias e piloto" subtitle="O que aparece na página Parceiros da app. Desligar esconde, não apaga: os parceiros mantêm a categoria." />

      <div className="pilot-banner" data-on={pilotOn}>
        <div style={{ flex: "1 1 260px", minWidth: 0 }}>
          <p className="pilot-title">{pilotOn ? "Piloto ligado: só restaurantes" : "Tudo ligado"}</p>
          <p className="pilot-sub">
            {pilotOn
              ? `As outras ${rows.length - 1} categorias e as Lojas estão escondidas na app.`
              : "Liga só os restaurantes e desliga as outras categorias e as Lojas."}
          </p>
        </div>
        <PilotSegment pilotOn={pilotOn} />
      </div>

      <Card flush>
        <div className="card-head">
          <div>
            <h2 className="card-title">Na app</h2>
            <p className="card-sub">{active} {active === 1 ? "ligada" : "ligadas"} de {rows.length}{shopsOn ? ", Lojas ligadas" : ", Lojas desligadas"}</p>
          </div>
          <NewCategoryButton />
        </div>
        {error ? (
          <Empty title="Não foi possível carregar a lista" />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Separador Lojas</th>
                  <th className="num" />
                  <th>Na app</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="cell-main">Lojas</span>
                    <span className="cell-sub">Presentes e produtos, o separador «Lojas» em Parceiros</span>
                  </td>
                  <td className="num" />
                  <td>
                    <ShopsSwitch isOn={shopsOn} />
                  </td>
                  <td />
                </tr>
              </tbody>
              <thead>
                <tr>
                  <th>Empresas</th>
                  <th className="num">Parceiros</th>
                  <th>Na app</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="muted">Ainda sem categorias.</td>
                  </tr>
                ) : (
                  [...rows]
                    .sort((a, b) => Number(b.is_active) - Number(a.is_active) || a.label_pt.localeCompare(b.label_pt, "pt"))
                    .map((c) => {
                      const partnerCount = countByCategory.get(c.id) ?? 0;
                      return (
                        <tr key={c.id}>
                          <td>
                            <span className="cell-main">{c.label_pt}</span>
                            <span className="cell-sub">{c.slug}</span>
                          </td>
                          <td className="num">{partnerCount}</td>
                          <td>
                            <div className="row" style={{ flexWrap: "nowrap" }}>
                              <ToggleSwitch categoryId={c.id} isActive={c.is_active} />
                              <span className="muted" style={{ fontSize: 13 }}>{c.is_active ? "Sim" : "Não"}</span>
                            </div>
                          </td>
                          <td className="num">
                            <RowMenu categoryId={c.id} categoryLabel={c.label_pt} partnerCount={partnerCount} />
                          </td>
                        </tr>
                      );
                    })
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
