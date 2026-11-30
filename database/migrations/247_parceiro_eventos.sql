-- 247: eventos públicos de um parceiro (página do parceiro, pedido do
-- Rafael 2026-11-30, à maneira do Shotgun): «Eventos que vêm aí» e «Já
-- esteve em». Só eventos públicos com uma reserva confirmada ou concluída
-- com esse parceiro — nunca eventos privados.
begin;

create or replace function public.partner_public_events(p_partner uuid)
returns table (
  wedding_id uuid,
  event_type text,
  partner_name_1 text,
  partner_name_2 text,
  wedding_date date,
  ceremony_time text,
  location text,
  cover_photo_url text,
  upcoming boolean
)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select distinct on (w.id)
         w.id, w.event_type, w.partner_name_1, w.partner_name_2,
         w.wedding_date, w.ceremony_time, w.location, w.cover_photo_url,
         (w.wedding_date is null or w.wedding_date >= current_date) as upcoming
  from public.bookings b
  join public.events w on w.id = b.wedding_id
  where b.partner_id = p_partner
    and b.status in ('confirmed', 'completed')
    and w.is_public
    and w.deleted_at is null
    and w.pending_deletion_at is null
    and auth.uid() is not null
  order by w.id
  limit 40;
$$;

revoke all on function public.partner_public_events(uuid) from public, anon;
grant execute on function public.partner_public_events(uuid) to authenticated;

insert into public.applied_migrations (id) values ('247') on conflict do nothing;

commit;
