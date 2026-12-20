-- 263: o que o parceiro gastou no destaque (página Premium, pedido 2026-12-20).
-- Para «A tua publicidade»: os toques no destaque nos últimos 30 dias, quantos
-- destaques teve e o que pagou a mais de taxa nas reservas que chegaram por
-- ele (pagamentos pagos nesses 30 dias × o +% do destaque). O custo por
-- toque é o que pagou a mais a dividir pelos toques.
-- E o «Porquê?» de quem cancela o Premium (opcional; só a equipa lê).
begin;

create or replace function public.my_promotion_spend()
returns table (clicks_30d integer, promotions integer, extra_30d numeric)
language sql stable security definer set search_path = public, pg_temp as $$
  select
    (select count(*)::int from public.promotion_clicks k
      where k.partner_id = (select auth.uid()) and k.created_at > now() - interval '30 days'),
    (select count(distinct k.promotion_id)::int from public.promotion_clicks k
      where k.partner_id = (select auth.uid()) and k.created_at > now() - interval '30 days'),
    (select coalesce(round(sum(p.amount * public.booking_promotion_extra(p.booking_id) / 100), 2), 0)
       from public.payments p
      where p.partner_id = (select auth.uid()) and p.status = 'paid'
        and p.paid_at > now() - interval '30 days');
$$;
revoke execute on function public.my_promotion_spend() from public, anon;
grant execute on function public.my_promotion_spend() to authenticated;

create table if not exists public.partner_pro_cancel_reasons (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  reason text not null check (reason in ('caro', 'poucas_reservas', 'sem_destaque', 'outro')),
  created_at timestamptz not null default now()
);
alter table public.partner_pro_cancel_reasons enable row level security;
drop policy if exists "Partner adds own cancel reason" on public.partner_pro_cancel_reasons;
create policy "Partner adds own cancel reason" on public.partner_pro_cancel_reasons
  for insert to authenticated with check (partner_id = (select auth.uid()));
drop policy if exists "Admins read cancel reasons" on public.partner_pro_cancel_reasons;
create policy "Admins read cancel reasons" on public.partner_pro_cancel_reasons
  for select to authenticated using (public.is_admin());

insert into public.applied_migrations (id) values ('263') on conflict do nothing;

commit;
