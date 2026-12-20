-- 262: lado novo do parceiro (pedido do Rafael, 2026-12-20, mockups
-- «Parceiro · Início, Ganhos, Mensagens e Perfil»).
--  - monthly_goal: a meta do mês que o parceiro escolhe em Ganhos › Resumo.
--  - average_quote_unit: o valor mediano de quem trabalha por orçamento é
--    «por pessoa» ou «por peça» («Referência ≈ 25 € por pessoa»).
-- Corre duas vezes sem erro.

begin;

alter table public.partner_profiles
  add column if not exists monthly_goal numeric(10,2);
alter table public.partner_profiles
  drop constraint if exists partner_profiles_monthly_goal_check;
alter table public.partner_profiles
  add constraint partner_profiles_monthly_goal_check
  check (monthly_goal is null or (monthly_goal > 0 and monthly_goal <= 10000000));

alter table public.partner_profiles
  add column if not exists average_quote_unit text not null default 'person';
alter table public.partner_profiles
  drop constraint if exists partner_profiles_average_quote_unit_check;
alter table public.partner_profiles
  add constraint partner_profiles_average_quote_unit_check
  check (average_quote_unit in ('person', 'unit'));

commit;
