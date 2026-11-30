-- 248: estilo novo (pedido do Rafael, 2026-11-30).
--
-- 1. «Sugestões para ti» no meu Perfil: pessoas e parceiros a seguir.
--    Pessoas: seguidas por quem eu sigo, ou que estiveram comigo em
--    eventos (só perfis públicos ou com amigos em comum). Parceiros:
--    publicados, os que quem eu sigo segue primeiro. Nunca quem já sigo,
--    eu próprio nem quem está bloqueado (num sentido ou no outro).
--
-- 2. «O Pedro está lá. Vens?»: quando alguém entra num evento público (QR
--    do convidado ou do bilhete), quem o segue recebe um aviso, só se o
--    perfil dele for público ou se se seguirem um ao outro. Um aviso por
--    pessoa e evento; nunca para eventos privados.
begin;

-- 1 -------------------------------------------------------------------
create or replace function public.follow_suggestions()
returns table (
  kind text,
  id uuid,
  name text,
  avatar_url text,
  reason text,
  score int
)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  with me as (select auth.uid() as uid),
  mine as (
    select f.profile_id, f.partner_id from public.follows f, me where f.follower_id = me.uid
  ),
  blocked as (
    select b.blocked_id as pid from public.user_blocks b, me where b.blocker_id = me.uid
    union
    select b.blocker_id from public.user_blocks b, me where b.blocked_id = me.uid
  ),
  -- Seguidas por quem eu sigo.
  fof as (
    select f2.profile_id as pid, count(*)::int as n, min(p1.full_name) as via
    from mine m
    join public.follows f2 on f2.follower_id = m.profile_id and f2.profile_id is not null
    join public.profiles p1 on p1.id = m.profile_id
    group by f2.profile_id
  ),
  -- Estiveram comigo em eventos.
  my_events as (
    select g.wedding_id from public.guests g, me where g.linked_profile_id = me.uid
    union
    select w.id from public.events w, me where w.owner_id = me.uid
  ),
  together as (
    select g.linked_profile_id as pid, count(distinct g.wedding_id)::int as n
    from public.guests g
    join my_events e on e.wedding_id = g.wedding_id
    where g.linked_profile_id is not null
    group by g.linked_profile_id
  ),
  people as (
    select p.id, p.full_name, p.avatar_url,
           coalesce(f.n, 0) * 3 + coalesce(t.n, 0) * 2 as score,
           case
             when f.n is not null then 'Seguida por ' || split_part(coalesce(f.via, ''), ' ', 1)
             else t.n || case when t.n = 1 then ' evento em comum' else ' eventos em comum' end
           end as reason
    from public.profiles p
    left join fof f on f.pid = p.id
    left join together t on t.pid = p.id
    cross join me
    where (f.pid is not null or t.pid is not null)
      and p.id <> me.uid
      and coalesce(p.role::text, '') <> 'partner'
      and (coalesce(p.profile_public, false) or f.pid is not null)
      and not exists (select 1 from mine m where m.profile_id = p.id)
      and not exists (select 1 from blocked b where b.pid = p.id)
  ),
  partners as (
    select pp.id, pp.business_name as name, pr.avatar_url,
           (select count(*)::int from mine m join public.follows f3
              on f3.follower_id = m.profile_id and f3.partner_id = pp.id) * 3
           + (select count(*)::int from public.follows f4 where f4.partner_id = pp.id) as score,
           concat_ws(', ',
             (select c.label_pt from public.partner_profile_categories pc
                join public.partner_categories c on c.id = pc.category_id
               where pc.partner_id = pp.id limit 1),
             nullif(pp.city, '')) as reason
    from public.partner_profiles pp
    left join public.profiles pr on pr.id = pp.id
    cross join me
    where pp.status = 'published'
      and pp.id <> me.uid
      and not exists (select 1 from mine m where m.partner_id = pp.id)
      and not exists (select 1 from blocked b where b.pid = pp.id)
  )
  select * from (
    (select 'person'::text, id, full_name, avatar_url, reason, score from people
      order by score desc, full_name limit 12)
    union all
    (select 'partner'::text, id, name, avatar_url, reason, score from partners
      order by score desc, name limit 8)
  ) s
  where (select uid from me) is not null
  order by score desc;
$$;

revoke all on function public.follow_suggestions() from public, anon;
grant execute on function public.follow_suggestions() to authenticated;

-- 2 -------------------------------------------------------------------
create or replace function public.notify_friends_checked_in(p_event uuid, p_person uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_event record;
  v_person record;
  v_first text;
begin
  if p_event is null or p_person is null then return; end if;
  select w.id, w.is_public, w.event_type, w.partner_name_1, w.partner_name_2, w.wedding_date
    into v_event
    from public.events w
   where w.id = p_event and w.deleted_at is null;
  -- Só eventos públicos e só no próprio dia (ou sem data).
  if v_event.id is null or not coalesce(v_event.is_public, false) then return; end if;
  if v_event.wedding_date is not null and v_event.wedding_date not between current_date - 1 and current_date + 1 then
    return;
  end if;
  select p.id, p.full_name, p.avatar_url, coalesce(p.profile_public, false) as is_public
    into v_person
    from public.profiles p where p.id = p_person;
  if v_person.id is null then return; end if;
  v_first := nullif(split_part(coalesce(v_person.full_name, ''), ' ', 1), '');
  if v_first is null then return; end if;

  insert into public.notifications (profile_id, type, title, body, link, image_url)
  select f.follower_id,
         'friend_checkin',
         v_first || ' está lá. Vens?',
         v_first || ' entrou em ' ||
           coalesce(nullif(trim(concat_ws(' & ', nullif(v_event.partner_name_1, ''), nullif(v_event.partner_name_2, ''))), ''), 'um evento'),
         '/evento/' || v_event.id,
         v_person.avatar_url
    from public.follows f
   where f.profile_id = p_person
     and f.follower_id <> p_person
     -- Perfil público, ou seguem-se um ao outro.
     and (v_person.is_public or exists (
           select 1 from public.follows b where b.follower_id = p_person and b.profile_id = f.follower_id))
     and not exists (
           select 1 from public.user_blocks ub
            where (ub.blocker_id = f.follower_id and ub.blocked_id = p_person)
               or (ub.blocker_id = p_person and ub.blocked_id = f.follower_id))
     -- Quem já está no evento não precisa do convite.
     and not exists (
           select 1 from public.event_checkins c where c.wedding_id = p_event and c.user_id = f.follower_id)
     -- Um aviso por pessoa e evento.
     and not exists (
           select 1 from public.notifications n
            where n.profile_id = f.follower_id and n.type = 'friend_checkin'
              and n.link = '/evento/' || v_event.id
              and n.title = v_first || ' está lá. Vens?');
end;
$$;

revoke all on function public.notify_friends_checked_in(uuid, uuid) from public, anon, authenticated;

create or replace function public.trg_friend_checkin()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if tg_table_name = 'event_checkins' then
    perform public.notify_friends_checked_in(new.wedding_id, new.user_id);
  elsif tg_table_name = 'event_tickets' then
    if new.checked_in_at is not null and old.checked_in_at is null then
      perform public.notify_friends_checked_in(new.wedding_id, new.buyer_id);
    end if;
  end if;
  return new;
exception when others then
  -- O aviso nunca impede a entrada.
  return new;
end;
$$;

drop trigger if exists friend_checkin_notify on public.event_checkins;
create trigger friend_checkin_notify
  after insert on public.event_checkins
  for each row execute function public.trg_friend_checkin();

drop trigger if exists friend_checkin_notify on public.event_tickets;
create trigger friend_checkin_notify
  after update of checked_in_at on public.event_tickets
  for each row execute function public.trg_friend_checkin();

insert into public.applied_migrations (id) values ('248') on conflict do nothing;

commit;
