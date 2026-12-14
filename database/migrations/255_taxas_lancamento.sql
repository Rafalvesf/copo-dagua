-- 255 · Condições do lançamento (pedido do Rafael, 2026-12-14), para todos
-- os parceiros:
--   * plano normal: taxa do parceiro 4 % + 0,50 € nos pedidos até 15 € e
--     4 % + 1,00 € acima (o 1 € é o `fixed_fee_cents` que já existe);
--   * Premium (Modo Pro): 2 % + 0,50 € / 2 % + 1,00 € (2 pontos a menos),
--     29 €/mês com os 3 primeiros meses grátis, sem fidelização.
-- A taxa de serviço do cliente (organizador) fica como está.
begin;

alter table public.platform_settings
  add column if not exists partner_small_order_cents integer not null default 1500
    check (partner_small_order_cents >= 0),
  add column if not exists partner_small_fixed_fee_cents integer not null default 50
    check (partner_small_fixed_fee_cents >= 0);

update public.platform_settings
   set partner_fee_tiers = '[{"pct": 4, "up_to": null}]'::jsonb,
       partner_fee_percentage = 4,
       pro_fee_discount = 2,
       pro_price_monthly = 29,
       pro_trial_months = 3,
       partner_small_order_cents = 1500,
       partner_small_fixed_fee_cents = 50,
       updated_at = now()
 where id = 1;

commit;
