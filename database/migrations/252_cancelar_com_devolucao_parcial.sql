-- 252 · Cancelar uma reserva paga por inteiro depois das 48 h: devolução
-- parcial (pedido do Rafael, 2026-12-07).
--
-- - Com sinal: igual — nas primeiras 48 h devolve-se o sinal; depois perde-o,
--   mas pode cancelar para não pagar o resto.
-- - Pago por inteiro (sem sinal): nas primeiras 48 h devolve-se tudo (estava
--   cativo); depois pode cancelar na mesma e recebe o valor menos a taxa de
--   serviço (fica para a À Nossa!) e menos a parte do parceiro, conforme a
--   antecedência: 2,5 % com mais de 30 dias, 10 % entre 7 e 30 dias, 25 % a
--   menos de 7 dias do evento (`partner_keep_pct`).
-- - Se a regra de cancelamento do parceiro devolver mais (por exemplo,
--   restaurantes grátis até 2 h antes), vale essa.
-- A `refund-cancelled-booking` faz as contas e transfere a parte do parceiro.
-- Corre depois da 251.
begin;

do $$
begin
  if not exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
                 where n.nspname = 'public' and p.proname = 'booking_refund_decision_base') then
    alter function public.booking_refund_decision(uuid) rename to booking_refund_decision_base;
  end if;
end;
$$;

create or replace function public.booking_refund_decision(p_booking_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  d jsonb;
  b record;
  v_days integer;
  v_pct numeric;
begin
  d := public.booking_refund_decision_base(p_booking_id);
  if d is null then return null; end if;
  select deposit_amount, total_amount, event_date into b from public.bookings where id = p_booking_id;
  if coalesce(b.deposit_amount, 0) >= coalesce(b.total_amount, 0) and coalesce(b.total_amount, 0) > 0
     and coalesce((d->>'deposit_paid')::boolean, false)
     and not coalesce((d->>'refund_deposit')::boolean, false) then
    v_days := b.event_date - current_date;
    v_pct := case when v_days is null or v_days > 30 then 2.5 when v_days >= 7 then 10 else 25 end;
    d := d || jsonb_build_object(
      'refund_required', true,
      'refund_deposit', true,
      'partial', true,
      'partner_keep_pct', v_pct,
      'penalty_applied', false
    );
  end if;
  return d;
end;
$$;

revoke execute on function public.booking_refund_decision_base(uuid) from public, anon, authenticated;
revoke execute on function public.booking_refund_decision(uuid) from public, anon, authenticated;
grant execute on function public.booking_refund_decision_base(uuid) to service_role;
grant execute on function public.booking_refund_decision(uuid) to service_role;

-- O popup de cancelar mostra a devolução parcial.
create or replace function public.booking_cancel_state(p_booking_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp as $$
declare
  b public.bookings%rowtype;
  v_until timestamptz;
  v_paid numeric;
  d jsonb;
begin
  select * into b from public.bookings where id = p_booking_id;
  if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
  if b.partner_id <> auth.uid() and b.couple_id <> auth.uid() and not public.wedding_can(b.wedding_id, 'evento') then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  v_until := public.booking_deposit_held_until(p_booking_id);
  select coalesce(sum(amount), 0) into v_paid from public.payments where booking_id = p_booking_id and status = 'paid';
  d := public.booking_refund_decision(p_booking_id);
  return jsonb_build_object(
    'paid', v_paid,
    'held_until', v_until,
    'held', v_until is null or now() <= v_until,
    'partner_can_cancel', false,
    'partial', coalesce((d->>'partial')::boolean, false),
    'partner_keep_pct', coalesce((d->>'partner_keep_pct')::numeric, 0),
    'free_refund', coalesce((d->>'refund_deposit')::boolean, false) and not coalesce((d->>'partial')::boolean, false)
  );
end;
$$;
revoke execute on function public.booking_cancel_state(uuid) from public, anon;
grant execute on function public.booking_cancel_state(uuid) to authenticated;

-- O aviso ao parceiro diz quanto fica para ele.
create or replace function public.cancel_booking_by_couple(p_booking_id uuid, p_reason text default null)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_booking record;
  v_decision jsonb;
  v_refund_deposit boolean;
  v_deposit_paid boolean;
  v_window_hours integer;
  v_partial boolean;
  v_pct numeric;
begin
  select * into v_booking from public.bookings where id = p_booking_id for update;
  if v_booking is null then
    raise exception 'not_found' using errcode = 'P0002';
  end if;
  if v_booking.couple_id <> auth.uid() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  if v_booking.status not in ('awaiting_deposit', 'confirmed') then
    raise exception 'invalid_state' using errcode = 'P0001';
  end if;

  v_decision := public.booking_refund_decision(p_booking_id);
  v_refund_deposit := (v_decision->>'refund_deposit')::boolean;
  v_deposit_paid := (v_decision->>'deposit_paid')::boolean;
  v_window_hours := (v_decision->>'deposit_window_hours')::integer;
  v_partial := coalesce((v_decision->>'partial')::boolean, false);
  v_pct := coalesce((v_decision->>'partner_keep_pct')::numeric, 0);

  update public.bookings set status = 'cancelled_by_couple', cancelled_at = now() where id = p_booking_id;

  insert into public.booking_events (booking_id, event_type, old_status, new_status, actor_type, actor_id, metadata)
  values (p_booking_id, 'cancelled_by_couple', v_booking.status, 'cancelled_by_couple', 'couple', auth.uid(),
          v_decision || jsonb_build_object('reason', p_reason));

  update public.payments
  set status = 'failed', updated_at = now()
  where booking_id = p_booking_id and status in ('pending', 'overdue');

  insert into public.notifications (wedding_id, partner_id, type, title, subtitle, body)
  values (
    v_booking.wedding_id, v_booking.partner_id, 'booking_cancelled',
    'Reserva cancelada', public.couple_label(v_booking.wedding_id),
    'O organizador cancelou a reserva.'
      || case
           when v_partial then ' Ficam para ti ' || replace(replace(to_char(v_pct, 'FM990.0'), '.0', ''), '.', ',') || ' % do valor; o resto é devolvido.'
           when (v_decision->>'refund_final')::boolean then ' Cancelou dentro do prazo: o que pagou é devolvido.'
           when v_refund_deposit then ' O sinal é devolvido (cancelou nas primeiras ' || v_window_hours || ' h).'
           when v_deposit_paid then ' O sinal fica contigo.'
           else ''
         end
  );
end;
$$;

insert into public.applied_migrations (id) values ('252') on conflict do nothing;

commit;
