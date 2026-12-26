-- 265: vale do restaurante (decisão do Rafael, 2026-12-26, auditoria).
-- Cada CONTA NOVA criada pelo link ou QR do restaurante que faz o 1.º
-- pagamento na app dá ao restaurante 1 vale: uma venda sem a percentagem
-- da taxa de serviço (pedido 2026-12-26: «só a %»), válido 30 dias. O valor
-- fixo (1 €, ou 0,50 € até 15 €) e a publicidade (o +% do destaque) pagam-se
-- na mesma. Quem já tinha conta não conta.
-- O vale usa-se SOZINHO nas vendas seguintes (pedido 2026-12-26: «vales de
-- convite são usados automaticamente em próximas vendas»), o mais antigo
-- primeiro, e nunca na mesma venda em que o cliente usa um desconto dele.
-- Substitui o prémio «a cada 5 clientes» (151/210) e a 264, que não corre.
-- As contas fazem-se em `create-payment-intent` (crédito `voucher`).
begin;

alter table public.platform_settings
  add column if not exists restaurant_voucher_days integer not null default 30
    check (restaurant_voucher_days between 1 and 365);

alter table public.fee_credits add column if not exists expires_at timestamptz;
alter table public.fee_credits drop constraint if exists fee_credits_kind_check;
alter table public.fee_credits add constraint fee_credits_kind_check
  check (kind in ('welcome', 'invite', 'voucher'));
-- Que cliente deu o vale (para não dar dois pelo mesmo cliente).
alter table public.fee_credits add column if not exists source_profile_id uuid
  references public.profiles(id) on delete set null;
create unique index if not exists fee_credits_voucher_once
  on public.fee_credits (profile_id, source_profile_id) where kind = 'voucher';

-- O prémio antigo deixa de contar (5.º cliente sem taxa).
update public.platform_settings set referral_zero_fee = false where id = 1;

-- Dá o vale se o cliente é uma conta nova (criada até 1 dia antes de abrir
-- o link) e este é o 1.º pagamento dele na app.
create or replace function public.grant_restaurant_voucher(p_partner uuid, p_client uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_ref record;
  v_created timestamptz;
  v_days integer;
  v_until timestamptz;
begin
  if p_partner is null or p_client is null then return; end if;
  select r.* into v_ref from public.partner_referrals r
   where r.partner_id = p_partner and r.profile_id = p_client;
  if v_ref is null or not v_ref.valid then return; end if;
  select created_at into v_created from public.profiles where id = p_client;
  if v_created is null or v_created < v_ref.created_at - interval '1 day' then return; end if;
  if (select count(*) from public.payments where payer_id = p_client and status = 'paid') > 1 then return; end if;

  select coalesce(restaurant_voucher_days, 30) into v_days from public.platform_settings where id = 1;
  v_until := now() + make_interval(days => v_days);
  insert into public.fee_credits (profile_id, kind, pct, expires_at, source_profile_id)
  values (p_partner, 'voucher', 100, v_until, p_client)
  on conflict do nothing;
  if not found then return; end if;

  insert into public.notifications (profile_id, type, title, subtitle, body, link)
  values (p_partner, 'partner_referral', 'Ganhaste 1 venda sem a percentagem da taxa',
          coalesce((select full_name from public.profiles where id = p_client), 'Um cliente novo'),
          'Na próxima venda pagas só o valor fixo da taxa (até ' || to_char(v_until at time zone 'Europe/Lisbon', 'DD/MM') || ').',
          '/partner-ganhos');
end;
$$;

revoke all on function public.grant_restaurant_voucher(uuid, uuid) from public, anon, authenticated;

-- 1.º pagamento de um cliente trazido: a posição fica (para os números) e
-- o vale vem da função acima; sem «Faltam N para…».
create or replace function public.count_partner_referral()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_b record;
begin
  if new.status <> 'paid' or old.status = 'paid' then
    return new;
  end if;
  select b.couple_id, b.partner_id into v_b from public.bookings b where b.id = new.booking_id;
  if v_b is null or v_b.couple_id is null then
    return new;
  end if;
  perform public.count_partner_referral_for(v_b.couple_id, v_b.partner_id);
  return new;
end;
$$;

create or replace function public.count_partner_referral_for(p_couple uuid, p_partner uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_ref record;
  v_seq integer;
begin
  if p_couple is null or p_partner is null then return; end if;
  select r.* into v_ref from public.partner_referrals r
   where r.partner_id = p_partner and r.profile_id = p_couple;
  if v_ref is null or not v_ref.valid or v_ref.seq is not null then return; end if;

  perform pg_advisory_xact_lock(hashtext('partner_referral_seq:' || p_partner::text));
  select coalesce(max(pr.seq), 0) + 1 into v_seq from public.partner_referrals pr where pr.partner_id = p_partner;
  update public.partner_referrals pr set seq = v_seq, counted_at = now()
   where pr.partner_id = p_partner and pr.profile_id = p_couple and pr.seq is null;

  perform public.grant_restaurant_voucher(p_partner, p_couple);
end;
$$;

revoke execute on function public.count_partner_referral_for(uuid, uuid) from public, anon, authenticated;

-- Reservar o desconto de um pagamento: sem os vales que já passaram do
-- prazo; o mais antigo primeiro. Com p_no_voucher (o cliente usa um
-- desconto dele nesta venda), os vales do restaurante ficam para a próxima.
create or replace function public.take_fee_discount(p_profile uuid, p_payment uuid, p_no_voucher boolean)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare v_credit public.fee_credits%rowtype;
begin
  if p_profile is null or p_payment is null then return jsonb_build_object('pct', 0, 'points', 0); end if;
  select * into v_credit from public.fee_credits
  where profile_id = p_profile and payment_id = p_payment and used_at is null
    and not (coalesce(p_no_voucher, false) and kind = 'voucher')
  limit 1;
  if not found then
    -- Um vale reservado por este pagamento e agora excluído volta a ficar livre.
    update public.fee_credits set payment_id = null
     where profile_id = p_profile and payment_id = p_payment and used_at is null and kind = 'voucher';
    select c.* into v_credit from public.fee_credits c
    left join public.payments p on p.id = c.payment_id
    where c.profile_id = p_profile and c.used_at is null
      and (c.expires_at is null or c.expires_at > now())
      and not (coalesce(p_no_voucher, false) and c.kind = 'voucher')
      and (c.payment_id is null or p.id is null or p.status not in ('paid'))
    order by (c.kind = 'welcome') desc, c.created_at
    limit 1
    for update of c skip locked;
    if not found then return jsonb_build_object('pct', 0, 'points', 0); end if;
    update public.fee_credits set payment_id = p_payment where id = v_credit.id;
  end if;
  return jsonb_build_object('pct', coalesce(v_credit.pct, 0), 'points', coalesce(v_credit.points, 0), 'kind', v_credit.kind);
end;
$$;

revoke all on function public.take_fee_discount(uuid, uuid, boolean) from public, anon, authenticated;
grant execute on function public.take_fee_discount(uuid, uuid, boolean) to service_role;

-- A versão de 2 argumentos (função antiga) também deixa de dar vales fora do prazo.
create or replace function public.take_fee_discount(p_profile uuid, p_payment uuid)
returns jsonb
language sql
security definer
set search_path = public, pg_temp
as $$ select public.take_fee_discount(p_profile, p_payment, false); $$;

revoke all on function public.take_fee_discount(uuid, uuid) from public, anon, authenticated;
grant execute on function public.take_fee_discount(uuid, uuid) to service_role;

-- Para o cartão do convite: vales por usar e até quando.
create or replace function public.my_restaurant_vouchers()
returns table (open_count integer, next_expires timestamptz, new_clients integer)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select
    (select count(*)::int from public.fee_credits c
      where c.profile_id = auth.uid() and c.kind = 'voucher' and c.used_at is null
        and (c.expires_at is null or c.expires_at > now())),
    (select min(c.expires_at) from public.fee_credits c
      where c.profile_id = auth.uid() and c.kind = 'voucher' and c.used_at is null and c.expires_at > now()),
    (select count(*)::int from public.fee_credits c where c.profile_id = auth.uid() and c.kind = 'voucher');
$$;

revoke all on function public.my_restaurant_vouchers() from public, anon;
grant execute on function public.my_restaurant_vouchers() to authenticated;

insert into public.applied_migrations (id) values ('265') on conflict do nothing;

commit;
