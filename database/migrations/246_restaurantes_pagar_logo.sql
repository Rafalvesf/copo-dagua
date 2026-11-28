-- Restaurantes: paga-se ao escolher os menus (pedido do Rafael, 2026-11-28).
-- Quem reserva escolhe o menu dele e de quem traz e paga logo a sua parte;
-- cada convite paga o seu (ou o organizador, por quem paga).
-- - Nas primeiras 48 h depois de pagar pode cancelar e recebe tudo (está
--   cativo); depois, o que pagou não é devolvido.
-- - Prazo para escolher e pagar: 3 dias antes (choice_deadline, já assim).
--   Quem não paga até lá sai da reserva (como antes).
-- - Um convidado pode sair da reserva: `cancel_my_share()`.
-- - Se o organizador cancela a reserva toda, a parte paga pelos convidados
--   volta-lhes sempre; a dele segue as 48 h.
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

-- ---------- 1. O que se devolve ao cancelar ----------
create or replace function public.booking_refund_decision(p_booking_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  v_booking record;
  v_kind text;
  v_hours integer;
  v_penalty_days integer;
  v_window_hours integer;
  v_refundable boolean;
  v_deposit_paid_at timestamptz;
  v_final_paid boolean;
  v_until timestamptz;
  v_in_window boolean;
  v_free boolean;
  v_refund_deposit boolean;
  v_refund_final boolean;
  v_full boolean;
  v_ids uuid[];
begin
  select * into v_booking from public.bookings where id = p_booking_id;
  if v_booking is null then return null; end if;

  -- 246: restaurantes — devolve-se o que foi pago há 48 h ou menos; o resto
  -- não se devolve (pedido do Rafael, 2026-11-28).
  if public.booking_is_restaurant(p_booking_id) then
    select coalesce(deposit_refund_window_hours, 48) into v_window_hours from public.platform_settings where id = 1;
    -- Os convidados não escolheram cancelar: a parte deles volta sempre.
    select coalesce(array_agg(id), '{}') into v_ids from public.payments
     where booking_id = p_booking_id and status = 'paid'
       and (payer_id is distinct from v_booking.couple_id
            or coalesce(paid_at, updated_at) + make_interval(hours => coalesce(v_window_hours, 48)) >= now());
    return jsonb_build_object(
      'rule', 'restaurant_48h',
      'refund_payment_ids', to_jsonb(v_ids),
      'refund_required', cardinality(v_ids) > 0,
      'refund_deposit', exists (select 1 from public.payments where id = any(v_ids) and type = 'deposit'),
      'refund_final', exists (select 1 from public.payments where id = any(v_ids) and type <> 'deposit'),
      'deposit_paid', exists (select 1 from public.payments where booking_id = p_booking_id and type = 'deposit' and status = 'paid'),
      'deposit_window_hours', coalesce(v_window_hours, 48),
      'days_until_event', v_booking.event_date - current_date,
      'penalty_applied', exists (select 1 from public.payments where booking_id = p_booking_id and status = 'paid' and not (id = any(v_ids))),
      'full_payment', true
    );
  end if;

  select p.kind, p.hours into v_kind, v_hours from public.partner_cancellation_policy(v_booking.partner_id) p;
  select cancellation_penalty_days, coalesce(deposit_refund_window_hours, 48)
    into v_penalty_days, v_window_hours
    from public.platform_settings where id = 1;
  select coalesce((select deposit_refundable from public.proposals where id = v_booking.proposal_id), true)
    into v_refundable;
  select max(coalesce(paid_at, updated_at)) into v_deposit_paid_at
    from public.payments where booking_id = p_booking_id and type = 'deposit' and status = 'paid';
  select exists (select 1 from public.payments where booking_id = p_booking_id and type <> 'deposit' and status = 'paid')
    into v_final_paid;
  -- 191: o «sinal» é o valor todo (sem sinal nesta categoria).
  v_full := coalesce(v_booking.deposit_amount, 0) >= coalesce(v_booking.total_amount, 0) and coalesce(v_booking.total_amount, 0) > 0;

  v_until := public.booking_free_cancel_until(p_booking_id);
  v_free := v_until is not null and now() <= v_until;
  v_in_window := v_deposit_paid_at is not null and v_refundable
    and now() <= v_deposit_paid_at + make_interval(hours => v_window_hours);

  if v_kind = 'hours' then
    v_refund_deposit := v_deposit_paid_at is not null and (v_free or v_in_window);
    v_refund_final := v_final_paid and v_free;
  elsif v_kind = 'standard' then
    v_refund_deposit := v_in_window;
    v_refund_final := v_final_paid and v_free;
  else
    v_refund_deposit := v_in_window;
    v_refund_final := false;
  end if;

  -- Pago por inteiro: devolve-se também como o restante (dentro do prazo
  -- de cancelamento grátis do parceiro).
  if v_full and v_kind in ('hours', 'standard') then
    v_refund_deposit := coalesce(v_refund_deposit, false) or (v_deposit_paid_at is not null and v_free);
  end if;

  return jsonb_build_object(
    'rule', v_kind,
    'rule_hours', v_hours,
    'free_until', v_until,
    'refund_required', coalesce(v_refund_deposit, false) or coalesce(v_refund_final, false),
    'refund_deposit', coalesce(v_refund_deposit, false),
    'refund_final', coalesce(v_refund_final, false),
    'deposit_paid', v_deposit_paid_at is not null,
    'final_paid', v_final_paid,
    'deposit_refundable', v_refundable,
    'deposit_paid_at', v_deposit_paid_at,
    'deposit_window_hours', v_window_hours,
    'days_until_event', v_booking.event_date - current_date,
    'penalty_days', v_penalty_days,
    'penalty_applied', (v_deposit_paid_at is not null and not coalesce(v_refund_deposit, false)),
    'full_payment', v_full
  );
end;
$$;

-- ---------- 2. Cativo 48 h depois de pagar ----------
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

  -- 246: restaurantes — tudo cativo só nas 48 h depois de pagar.
  if exists (select 1 from public.payments p where p.id = p_payment_id and p.booking_id is not null
             and public.booking_is_restaurant(p.booking_id)) then
    return (select case when status = 'paid' then coalesce(paid_at, updated_at, now()) else now() end
              from public.payments where id = p_payment_id)
           + make_interval(hours => coalesce(v_window, 48));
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

-- ---------- 3. Um convidado sai da reserva ----------
-- Tira os menus por que paga (o dele e de quem traz), as trocas e os extras
-- que pagou, e devolve o que pagou há 48 h ou menos (a app chama a
-- `refund-cancelled-booking` com `share: true`).
create or replace function public.cancel_my_share(p_booking_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_b public.bookings%rowtype;
  v_window integer;
  v_ids uuid[];
  v_kept numeric;
begin
  select * into v_b from public.bookings where id = p_booking_id for update;
  if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
  if v_b.status not in ('awaiting_deposit', 'confirmed') then
    raise exception 'invalid_state' using errcode = 'P0001';
  end if;
  if v_b.event_date is not null and v_b.event_date < current_date then
    raise exception 'too_late' using errcode = 'P0001';
  end if;
  if not exists (
    select 1 from public.booking_guest_choices c
    where c.booking_id = p_booking_id
      and (c.payer_id = auth.uid() or c.upgrade_payer = auth.uid() or c.extras_payer = auth.uid())
  ) then
    raise exception 'forbidden' using errcode = '42501';
  end if;

  select coalesce(deposit_refund_window_hours, 48) into v_window from public.platform_settings where id = 1;
  select coalesce(array_agg(id), '{}') into v_ids from public.payments
   where booking_id = p_booking_id and payer_id = auth.uid() and status = 'paid'
     and coalesce(paid_at, updated_at) + make_interval(hours => coalesce(v_window, 48)) >= now();
  select coalesce(sum(amount), 0) into v_kept from public.payments
   where booking_id = p_booking_id and payer_id = auth.uid() and status = 'paid' and not (id = any(v_ids));

  delete from public.booking_guest_choices where booking_id = p_booking_id and payer_id = auth.uid();
  update public.booking_guest_choices
     set upgrade_amount = 0, upgrade_payer = null, upgrade_payment_id = null, base_package_id = null
   where booking_id = p_booking_id and upgrade_payer = auth.uid();
  update public.booking_guest_choices
     set extras_amount = 0, extras_payer = null, extras_payment_id = null
   where booking_id = p_booking_id and extras_payer = auth.uid();
  update public.payments set status = 'failed', updated_at = now()
   where booking_id = p_booking_id and payer_id = auth.uid() and status in ('pending', 'overdue');

  perform public.refresh_menu_payments(p_booking_id);

  insert into public.booking_events (booking_id, event_type, old_status, new_status, actor_type, actor_id, metadata)
  values (p_booking_id, 'guest_share_cancelled', v_b.status, v_b.status, 'couple', auth.uid(),
          jsonb_build_object('refund_payment_ids', to_jsonb(v_ids), 'kept', v_kept));

  insert into public.notifications (wedding_id, partner_id, type, title, subtitle, body)
  values (v_b.wedding_id, v_b.partner_id, 'booking_changed', 'Saiu da reserva',
          coalesce((select full_name from public.profiles where id = auth.uid()), 'Um convidado'),
          'Os menus dele saíram da reserva.'
            || case when v_kept > 0 then ' O que pagou fica contigo.' else '' end);

  return jsonb_build_object('refund_payment_ids', to_jsonb(v_ids), 'kept', v_kept);
end;
$$;
revoke execute on function public.cancel_my_share(uuid) from public, anon;
grant execute on function public.cancel_my_share(uuid) to authenticated;

create table if not exists public.applied_migrations (id text primary key, applied_at timestamptz not null default now());
alter table public.applied_migrations enable row level security;
insert into public.applied_migrations (id) values ('246') on conflict do nothing;

commit;
