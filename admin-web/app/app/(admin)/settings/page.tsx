import { requireAdmin } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";
import { SettingsForm } from "./SettingsForm";
import { MaintenanceSwitch } from "@/components/MaintenanceSwitch";
import { Alert, Card, DetailList, PageHeader } from "@/components/ui";
import type { PlatformSettings } from "@/lib/types";

// Definições num só sítio (redesenho 2026-10-20): comissões e sinal,
// regras de reservas e marketplace, e o modo de manutenção.
// Só Super Admin grava (policy has_admin_permission('platform.manage')).
export default async function SettingsPage() {
  const { adminRole } = await requireAdmin();
  const supabase = await createClient();

  const { data } = await supabase.from("platform_settings").select("*").eq("id", 1).single();
  const settings = data as PlatformSettings & { maintenance_mode_guest?: boolean; guest_offers_enabled?: boolean };
  const canManage = adminRole === "super_admin";
  const yes = (b: boolean | undefined) => (b ? "Sim" : "Não");

  return (
    <div className="page" style={{ maxWidth: 880 }}>
      <PageHeader title="Definições" subtitle="Regras das reservas e modo de manutenção. As taxas e o Premium estão em Taxas e Premium." />

      {!canManage && <Alert tone="warning">Só uma conta Super Admin pode alterar estas definições. Estás a ver os valores atuais.</Alert>}

      <Card title="Reservas e marketplace" subtitle="Prazos das reservas, aprovação de parceiros e avaliações.">
        {canManage ? (
          <SettingsForm settings={settings} />
        ) : (
          <DetailList
            items={[
              { label: "Prazo mínimo para reservar", value: `${settings.booking_min_days_before_event} dias antes` },
              { label: "Tempo para pagar o sinal", value: `${settings.default_booking_hold_hours} horas` },
              { label: "Margem após atraso", value: `${settings.payment_grace_period_days} dias` },
              { label: "Aprovação manual de parceiros", value: yes(settings.manual_partner_approval) },
              { label: "Avaliar só depois de concluída", value: yes(settings.review_requires_completed_booking) },
              { label: "Ofertas para convidados", value: yes(settings.guest_offers_enabled) },
            ]}
          />
        )}
      </Card>

      <Card id="manutencao" title="Modo de manutenção" subtitle="Bloqueia a app para um tipo de utilizador enquanto fazes alterações. O admin continua a funcionar.">
        {canManage ? (
          <MaintenanceSwitch
            couple={settings.maintenance_mode_couple}
            partner={settings.maintenance_mode_partner}
            guest={settings.maintenance_mode_guest ?? false}
            guestAvailable={settings.maintenance_mode_guest !== undefined}
          />
        ) : (
          <DetailList
            items={[
              { label: "Utilizadores · organizar", value: yes(settings.maintenance_mode_couple) },
              { label: "Parceiros", value: yes(settings.maintenance_mode_partner) },
              { label: "Utilizadores · sem evento", value: yes(settings.maintenance_mode_guest) },
            ]}
          />
        )}
      </Card>
    </div>
  );
}
