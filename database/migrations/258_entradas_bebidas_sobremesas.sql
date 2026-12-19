-- ============================================================
-- 258 · Entradas, bebidas e sobremesas depois do menu
-- ============================================================
--
-- Pedido do Rafael (2026-12-19): nos restaurantes, cada menu é só o menu.
-- Depois de escolher o menu vêm as entradas, as bebidas e as sobremesas
-- (os extras do parceiro, agora arrumados por secção), e aparece o que os
-- outros do grupo já pediram («Ana e mais 2 pediram»).
--
--   * `partner_service_extras.section`: 'starters' | 'drinks' |
--     'desserts' | 'other' (por omissão 'other' = como até aqui).
--   * `booking_group_picks`: por extra, quantos pediram e os primeiros
--     nomes — só a quem está no evento, nunca alergias nem valores (a RLS
--     esconde as linhas dos outros a um convidado).
-- ============================================================

begin;

alter table public.partner_service_extras
  add column if not exists section text not null default 'other';
do $$ begin
  alter table public.partner_service_extras add constraint partner_service_extras_section_check
    check (section in ('starters', 'drinks', 'desserts', 'other'));
exception when duplicate_object then null; end $$;

create or replace function public.booking_group_picks(p_booking_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  v_b public.bookings%rowtype;
begin
  select * into v_b from public.bookings where id = p_booking_id;
  if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
  if not public.is_event_member(v_b.wedding_id) then raise exception 'forbidden' using errcode = '42501'; end if;

  return jsonb_build_object(
    'extras', coalesce((
      select jsonb_agg(jsonb_build_object('extra_id', t.k, 'count', t.n, 'names', to_jsonb(t.names[1:3])) order by t.n desc)
      from (
        select x->>'id' as k, count(*) as n,
               array_agg(split_part(btrim(coalesce(nullif(c.person_name, ''), 'Alguém')), ' ', 1) order by c.updated_at) as names
        from public.booking_guest_choices c
        cross join lateral jsonb_array_elements(coalesce(c.extras_snapshot, '[]'::jsonb)) x
        where c.booking_id = v_b.id and x ? 'id'
        group by x->>'id'
      ) t
    ), '[]'::jsonb)
  );
end;
$$;

revoke execute on function public.booking_group_picks(uuid) from public, anon;
grant execute on function public.booking_group_picks(uuid) to authenticated;

create table if not exists public.applied_migrations (id text primary key, applied_at timestamptz not null default now());
insert into public.applied_migrations (id) values ('258') on conflict do nothing;

commit;
