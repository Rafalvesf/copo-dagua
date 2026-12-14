import { requireAdmin } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";
import { CommissionsForm } from "./CommissionsForm";
import { GrowthForm, type GrowthSettings } from "../settings/GrowthForm";
import { Alert, Card, DetailList, PageHeader } from "@/components/ui";
import type { PlatformSettings } from "@/lib/types";

// Taxas e Premium (pedido do Rafael, 2026-12-14, «Admin arrumado»): sai das
// Definições para o grupo Dinheiro. Só Super Admin grava.
export default async function CommissionsPage() {
  const { adminRole } = await requireAdmin();
  const supabase = await createClient();

  const { data } = await supabase.from("platform_settings").select("*").eq("id", 1).single();
  const settings = data as PlatformSettings;
  const canManage = adminRole === "super_admin";
  const { data: summary } = await supabase.rpc("admin_growth_summary");
  const sum = (summary ?? null) as { founders: number; founders_featured: number; pro_active: number; pro_paying: number; referrals: number; referrals_counted: number } | null;
  const g = settings as unknown as GrowthSettings;
  const growthReady = g.pro_price_monthly !== undefined;

  return (
    <div className="page" style={{ maxWidth: 880 }}>
      <PageHeader title="Taxas e Premium" subtitle="Quanto a À Nossa! recebe, o sinal e os incentivos para os parceiros. As alterações aplicam-se logo a toda a app." />

      {!canManage && <Alert tone="warning">Só uma conta Super Admin pode alterar estes valores. Estás a ver os valores atuais.</Alert>}

      <Card id="comissoes" title="Comissão, sinal e cancelamento" subtitle="Quanto a À Nossa! recebe e quando o sinal é devolvido.">
        {canManage ? (
          <CommissionsForm settings={settings} />
        ) : (
          <DetailList
            items={[
              {
                label: "Taxa do organizador",
                value: (((settings as { organizer_fee_tiers?: { up_to: number | null; pct: number }[] }).organizer_fee_tiers) ?? [])
                  .map((t) => (t.up_to == null ? `${t.pct}% acima` : `${t.pct}% até ${t.up_to} €`))
                  .join(", ") || `${settings.platform_commission_percentage}%`,
              },
              {
                label: "Taxa descontada ao parceiro",
                value: (((settings as { partner_fee_tiers?: { up_to: number | null; pct: number }[] }).partner_fee_tiers) ?? [])
                  .map((t) => (t.up_to == null ? `${t.pct}% acima` : `${t.pct}% até ${t.up_to} €`))
                  .join(", ") + " (IVA incl.)",
              },
              { label: "Sinal", value: `${settings.deposit_percentage}% do total` },
              { label: "Sinal cancelável", value: `${(settings as { deposit_refund_window_hours?: number }).deposit_refund_window_hours ?? 48} h depois de pagar` },
              { label: "Restante cancelável", value: `até ${settings.cancellation_penalty_days} dias antes` },
            ]}
          />
        )}
      </Card>


      <Card id="fundadores" title="Fundadores, convites e Premium" subtitle="Incentivos para os parceiros: vagas de fundador, clientes sem comissão pelos convites e o plano Premium.">
        {sum && (
          <DetailList
            items={[
              { label: "Fundadores", value: `${sum.founders} de ${g.founder_slots ?? 100} (${sum.founders_featured} com destaque grátis)` },
              { label: "Clientes trazidos por convite", value: `${sum.referrals} (${sum.referrals_counted} já pagaram)` },
              { label: "Parceiros verificados", value: `${sum.pro_active} (${sum.pro_paying} a pagar)` },
            ]}
          />
        )}
        {!growthReady ? (
          <Alert tone="warning">Falta correr as migrações 160 e 161 (página Migrações) para editar estas definições.</Alert>
        ) : canManage ? (
          <div style={{ marginTop: 14 }}>
            <GrowthForm settings={g} />
          </div>
        ) : (
          <DetailList
            items={[
              { label: "Vagas de fundador", value: `${g.founder_slots}` },
              { label: "Sem comissão a cada", value: `${g.referral_free_every} clientes (mín. ${g.referral_min_booking} €)` },
              { label: "Premium", value: `${g.pro_price_monthly} €/mês · ${g.pro_price_yearly} €/ano · −${g.pro_fee_discount}% de comissão · cliente grátis a cada ${g.pro_referral_free_every} · destaque +${g.pro_promotion_extra_pct}%` },
              ...((g as { pro_trial_months?: number }).pro_trial_months !== undefined
                ? [{ label: "Premium grátis com cartão", value: `${(g as { pro_trial_months?: number }).pro_trial_months} meses (uma vez)` }]
                : []),
            ]}
          />
        )}
        <p className="field-hint" style={{ marginTop: 12 }}>Para dar ou tirar o selo de fundador ou o Premium a um parceiro, abre o parceiro em Parceiros.</p>
      </Card>

    </div>
  );
}
