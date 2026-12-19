-- ============================================================
-- 258 · O que o grupo já pediu para a mesa
-- ============================================================
--
-- Pedido do Rafael (2026-12-19): ao escolher o menu num restaurante, depois
-- dos menus vêm as entradas e o resto para partilhar na mesa (os extras do
-- parceiro), e aparece o que os outros do grupo já pediram («Ana e mais 2
-- pediram»), para não se pedir duas vezes o mesmo.
--
-- Os extras de cada pessoa ficam em `booking_guest_choices.extras_snapshot`
-- (linha de quem os juntou, 216/217). A RLS esconde as linhas dos outros a
-- um convidado; esta função devolve só a contagem e os primeiros nomes,
-- nunca alergias nem valores, a quem está no evento.
-- ============================================================

begin;

create or replace function public.booking_extra_picks(p_booking_id uuid)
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

  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'extra_id', t.extra_id,
             'count', t.n,
             'names', to_jsonb(t.names[1:3]),
             'mine', t.mine
           ) order by t.n desc)
    from (
      select x->>'id' as extra_id,
             count(*) as n,
             array_agg(split_part(btrim(coalesce(nullif(c.person_name, ''), 'Alguém')), ' ', 1)
                       order by c.updated_at) as names,
             bool_or(c.chosen_by = auth.uid()) as mine
      from public.booking_guest_choices c
      cross join lateral jsonb_array_elements(coalesce(c.extras_snapshot, '[]'::jsonb)) x
      where c.booking_id = v_b.id and x ? 'id'
      group by x->>'id'
    ) t
  ), '[]'::jsonb);
end;
$$;

revoke execute on function public.booking_extra_picks(uuid) from public, anon;
grant execute on function public.booking_extra_picks(uuid) to authenticated;

create table if not exists public.applied_migrations (id text primary key, applied_at timestamptz not null default now());
insert into public.applied_migrations (id) values ('258') on conflict do nothing;

commit;
