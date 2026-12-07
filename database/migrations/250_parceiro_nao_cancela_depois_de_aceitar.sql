-- 250 · O parceiro já não cancela depois de aceitar (pedido do Rafael,
-- 2026-12-07: «podem reservar e não pagar logo, mas têm a regra de data
-- limite de pagamento. Depois de pagar têm 48 h para cancelar, mas o
-- parceiro não após aceitar»).
--
-- - Parceiro: pode recusar um pedido, mas depois de aceitar (reserva à
--   espera do sinal ou confirmada) já não cancela. Para mudar alguma coisa
--   tem «Propor outro dia» e «Pedir alteração»; se não puder mesmo fazer o
--   evento, fala com a equipa (só a equipa cancela por ele).
-- - Cliente: igual — reserva sem pagar logo, com o prazo de pagamento; depois
--   de pagar tem 48 h para cancelar com tudo devolvido (234 e 246).
-- Substitui a regra da 234 (o parceiro cancelava enquanto o sinal estava
-- cativo). Corre depois da 249.
begin;

create or replace function public.trg_block_partner_cancel_after_accept()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if new.status = 'cancelled_by_partner'
     and old.status is distinct from new.status
     and old.status in ('awaiting_deposit', 'confirmed')
     and auth.uid() is not null
     and not coalesce(public.is_admin(), false) then
    raise exception 'accepted_no_cancel' using errcode = 'P0001',
      hint = 'Depois de aceitar, o parceiro já não pode cancelar a reserva.';
  end if;
  return new;
end;
$$;

drop trigger if exists block_partner_cancel_after_accept on public.bookings;
create trigger block_partner_cancel_after_accept
  before update of status on public.bookings
  for each row execute function public.trg_block_partner_cancel_after_accept();

-- O popup de cancelar do parceiro passa a dizer sempre que já não pode.
create or replace function public.booking_cancel_state(p_booking_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp as $$
declare
  b public.bookings%rowtype;
  v_until timestamptz;
  v_paid numeric;
begin
  select * into b from public.bookings where id = p_booking_id;
  if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
  if b.partner_id <> auth.uid() and b.couple_id <> auth.uid() and not public.wedding_can(b.wedding_id, 'evento') then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  v_until := public.booking_deposit_held_until(p_booking_id);
  select coalesce(sum(amount), 0) into v_paid from public.payments where booking_id = p_booking_id and status = 'paid';
  return jsonb_build_object(
    'paid', v_paid,
    'held_until', v_until,
    'held', v_until is null or now() <= v_until,
    'partner_can_cancel', false
  );
end;
$$;
revoke execute on function public.booking_cancel_state(uuid) from public, anon;
grant execute on function public.booking_cancel_state(uuid) to authenticated;

insert into public.applied_migrations (id) values ('250') on conflict do nothing;

commit;
