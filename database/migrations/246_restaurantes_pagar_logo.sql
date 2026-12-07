-- Restaurantes e categorias sem sinal: paga-se logo e, passadas 48 h do
-- pagamento, a reserva já não se cancela (pedido do Rafael, 2026-11-28;
-- as 48 h para o cliente cancelar com tudo devolvido, pedido 2026-12-07).
-- - Restaurantes: quem reserva escolhe o menu dele e de quem traz e paga
--   logo a sua parte (cada convite paga o seu; o organizador, por quem
--   paga), até 3 dias antes (choice_deadline, já assim). Quem não paga até
--   lá sai da reserva (como antes).
-- - Em todas as categorias sem sinal (`partner_takes_deposit` = false,
--   migração 191: restaurantes, bares, flores, bolos…), quem paga tem 48 h
--   (`deposit_refund_window_hours`) para cancelar e receber tudo de volta;
--   o pagamento fica cativo no cartão durante essas 48 h. Depois, nem o
--   organizador nem o parceiro cancelam a reserva; só a equipa (admin), e o
--   valor pago não é devolvido.
-- - Sem sinal também se pode pagar ao pedir (tudo), cativo até o parceiro
--   aceitar; se recusar, devolve-se.
-- Corre depois da 245.
begin;

create or replace function public.booking_is_restaurant(p_booking_id uuid)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select exists (
    select 1 from public.bookings b
    join public.partner_profile_categories ppc on ppc.partner_id = b.partner_id
    join public.partner_categories c on c.id = ppc.category_id
    where b.id = p_booking_id and c.slug = 'restaurants'
  );
$$;
revoke execute on function public.booking_is_restaurant(uuid) from public, anon;
grant execute on function public.booking_is_restaurant(uuid) to authenticated;

-- Sem sinal e com um pagamento feito há mais de 48 h → não se cancela.
-- Nas primeiras 48 h depois de pagar, o cliente ainda cancela e recebe tudo.
create or replace function public.booking_cancel_locked(p_booking_id uuid)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select exists (
    select 1 from public.bookings b
    where b.id = p_booking_id
      and not public.partner_takes_deposit(b.partner_id)
      and exists (
        select 1 from public.payments p
         where p.booking_id = b.id and p.status = 'paid'
           and coalesce(p.paid_at, p.updated_at, p.created_at)
               + make_interval(hours => coalesce((select deposit_refund_window_hours from public.platform_settings where id = 1), 48))
               <= now())
  );
$$;
revoke execute on function public.booking_cancel_locked(uuid) from public, anon;
grant execute on function public.booking_cancel_locked(uuid) to authenticated;

create or replace function public.trg_block_paid_no_deposit_cancel()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if new.status in ('cancelled_by_couple', 'cancelled_by_partner')
     and old.status is distinct from new.status
     and auth.uid() is not null
     and not coalesce(public.is_admin(), false)
     and public.booking_cancel_locked(new.id) then
    raise exception 'paid_no_cancel' using errcode = 'P0001',
      hint = 'Passaram 48 h desde o pagamento: esta reserva já não pode ser cancelada.';
  end if;
  return new;
end;
$$;

drop trigger if exists block_paid_no_deposit_cancel on public.bookings;
create trigger block_paid_no_deposit_cancel
  before update of status on public.bookings
  for each row execute function public.trg_block_paid_no_deposit_cancel();

-- ---------- Sem cativo nas categorias sem sinal ----------
create or replace function public.payment_hold_until(p_payment_id uuid)
returns timestamptz
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  v_pay record;
  v_kind text;
  v_window integer;
  v_refundable boolean;
  v_until timestamptz;
  v_deposit_end timestamptz;
  v_full boolean;
  v_req record;
begin
  select coalesce(deposit_refund_window_hours, 48) into v_window from public.platform_settings where id = 1;

  select id, paid_at, updated_at into v_req from public.payments
   where id = p_payment_id and booking_id is null and quote_request_id is not null;
  if v_req.id is not null then
    return coalesce(v_req.paid_at, now()) + make_interval(hours => coalesce(v_window, 48));
  end if;

  -- 246: sem sinal, fica cativo 48 h depois de pagar (o cliente ainda pode
  -- cancelar e receber tudo); depois cobra-se e já não se devolve.
  select p.id, p.paid_at, p.updated_at into v_req from public.payments p
    join public.bookings b on b.id = p.booking_id
   where p.id = p_payment_id and not public.partner_takes_deposit(b.partner_id);
  if v_req.id is not null then
    return coalesce(v_req.paid_at, v_req.updated_at, now()) + make_interval(hours => coalesce(v_window, 48));
  end if;

  select p.*, b.partner_id as b_partner, b.proposal_id, b.deposit_amount as b_deposit, b.total_amount as b_total into v_pay
    from public.payments p join public.bookings b on b.id = p.booking_id where p.id = p_payment_id;
  if v_pay is null then return now(); end if;
  select kind into v_kind from public.partner_cancellation_policy(v_pay.b_partner);
  select coalesce((select deposit_refundable from public.proposals where id = v_pay.proposal_id), true) into v_refundable;
  v_until := public.booking_free_cancel_until(v_pay.booking_id);
  v_deposit_end := coalesce(v_pay.paid_at, v_pay.updated_at, now()) + make_interval(hours => coalesce(v_window, 48));
  v_full := coalesce(v_pay.b_deposit, 0) >= coalesce(v_pay.b_total, 0) and coalesce(v_pay.b_total, 0) > 0;

  if v_pay.type = 'deposit' then
    if v_kind = 'hours' or (v_full and v_kind = 'standard') then
      return greatest(case when v_refundable then v_deposit_end else now() end, coalesce(v_until, now()));
    end if;
    return case when v_refundable then v_deposit_end else now() end;
  end if;
  if v_kind in ('hours', 'standard') then
    return coalesce(v_until, now());
  end if;
  return now();
end;
$$;

-- ---------- Pagar ao pedir também sem sinal ----------
-- O fim do popup de reservar tem «Pagar» e «Pagar mais tarde» (pedido
-- 2026-11-28): sem sinal paga-se tudo; fica cativo até o parceiro aceitar.
create or replace function public.prepay_request_deposit(p_quote_request_id uuid)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  q public.quote_requests%rowtype;
  v_pct numeric;
  v_id uuid;
  v_window integer;
begin
  select * into q from public.quote_requests where id = p_quote_request_id for update;
  if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
  if q.couple_id <> auth.uid() then raise exception 'forbidden' using errcode = '42501'; end if;
  if q.status not in ('pending', 'viewed') then raise exception 'invalid_state' using errcode = 'P0001'; end if;
  if q.package_snapshot is null or q.total_amount is null or q.total_amount <= 0 or q.payer_mode = 'each' then
    raise exception 'no_deposit' using errcode = 'P0001';
  end if;
  v_pct := public.partner_deposit_pct(q.partner_id);
  -- 246: sem sinal (100 %) também se paga ao pedir — tudo, cativo até o
  -- parceiro responder.

  select id into v_id from public.payments
   where quote_request_id = p_quote_request_id and booking_id is null and status in ('pending', 'paid')
   order by created_at desc limit 1;
  if v_id is not null then return v_id; end if;

  select coalesce(deposit_refund_window_hours, 48) into v_window from public.platform_settings where id = 1;
  insert into public.payments (booking_id, quote_request_id, payer_id, partner_id, type, amount, due_at, status)
  values (null, p_quote_request_id, q.couple_id, q.partner_id, 'deposit',
          round(q.total_amount * (v_pct / 100.0), 2), now() + make_interval(hours => coalesce(v_window, 48)), 'pending')
  returning id into v_id;
  return v_id;
end;
$$;
revoke execute on function public.prepay_request_deposit(uuid) from public, anon;
grant execute on function public.prepay_request_deposit(uuid) to authenticated;

create table if not exists public.applied_migrations (id text primary key, applied_at timestamptz not null default now());
alter table public.applied_migrations enable row level security;
insert into public.applied_migrations (id) values ('246') on conflict do nothing;

commit;
