-- 249: «Interessado» nos eventos (pedido do Rafael, 2026-12-07).
--
-- Quem vê um evento público (da À Nossa! ou um evento real) pode marcar
-- «Interessado» (o coração). Na página do evento aparecem os amigos com
-- interesse («Ana e mais 2 têm interesse») e no perfil de quem marcou, a
-- secção «Interessado em» com os eventos que ainda não acabaram.
--
-- Privacidade: cada um só lê as suas marcas na tabela. Os outros só as veem
-- pelas funções abaixo: os amigos na página do evento (só quem eu sigo e
-- tem perfil público, ou nos seguimos um ao outro) e a secção do perfil
-- (perfil público, ou nos seguimos um ao outro, ou sou eu). Só eventos
-- públicos e eventos reais publicados.
begin;

create table if not exists public.event_interests (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  event_id uuid references public.events(id) on delete cascade,
  external_event_id uuid references public.external_events(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint event_interests_one_target check ((event_id is null) <> (external_event_id is null))
);

create unique index if not exists event_interests_event_uq
  on public.event_interests (profile_id, event_id) where event_id is not null;
create unique index if not exists event_interests_external_uq
  on public.event_interests (profile_id, external_event_id) where external_event_id is not null;
create index if not exists event_interests_event_idx on public.event_interests (event_id);
create index if not exists event_interests_external_idx on public.event_interests (external_event_id);

alter table public.event_interests enable row level security;

drop policy if exists "Own interests readable" on public.event_interests;
create policy "Own interests readable" on public.event_interests
  for select using (profile_id = (select auth.uid()));

drop policy if exists "Mark interest as myself" on public.event_interests;
create policy "Mark interest as myself" on public.event_interests
  for insert with check (
    profile_id = (select auth.uid())
    and (
      (event_id is not null and exists (
         select 1 from public.events e where e.id = event_id and e.is_public and e.deleted_at is null))
      or (external_event_id is not null and exists (
         select 1 from public.external_events x where x.id = external_event_id and x.published))
    )
  );

drop policy if exists "Remove own interest" on public.event_interests;
create policy "Remove own interest" on public.event_interests
  for delete using (profile_id = (select auth.uid()));

grant select, insert, delete on public.event_interests to authenticated;

-- Pode quem vê (auth.uid()) ver o que esta pessoa marcou?
create or replace function public.can_see_interests(p_profile uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select auth.uid() is not null and (
    p_profile = auth.uid()
    or (
      not exists (
        select 1 from public.user_blocks b
         where (b.blocker_id = p_profile and b.blocked_id = auth.uid())
            or (b.blocker_id = auth.uid() and b.blocked_id = p_profile))
      and (
        coalesce((select p.profile_public from public.profiles p where p.id = p_profile), false)
        or (exists (select 1 from public.follows f where f.follower_id = auth.uid() and f.profile_id = p_profile)
            and exists (select 1 from public.follows f where f.follower_id = p_profile and f.profile_id = auth.uid()))
      )
    )
  );
$$;

revoke all on function public.can_see_interests(uuid) from public, anon;
grant execute on function public.can_see_interests(uuid) to authenticated;

-- Página do evento: total, se eu marquei e os amigos (até 3) com interesse.
create or replace function public.event_interest_summary(p_event uuid default null, p_external uuid default null)
returns jsonb
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  with marks as (
    select i.profile_id from public.event_interests i
     where (p_event is not null and i.event_id = p_event)
        or (p_external is not null and i.external_event_id = p_external)
  ),
  friends as (
    select p.id, p.full_name, p.avatar_url
      from marks m
      join public.follows f on f.follower_id = auth.uid() and f.profile_id = m.profile_id
      join public.profiles p on p.id = m.profile_id
     where m.profile_id <> auth.uid() and public.can_see_interests(m.profile_id)
  )
  select jsonb_build_object(
    'total', (select count(*) from marks),
    'mine', exists (select 1 from marks where profile_id = auth.uid()),
    'friends_count', (select count(*) from friends),
    'friends', coalesce((select jsonb_agg(jsonb_build_object('id', id, 'name', full_name, 'avatar_url', avatar_url))
                           from (select * from friends order by full_name limit 3) f3), '[]'::jsonb)
  )
  where auth.uid() is not null;
$$;

revoke all on function public.event_interest_summary(uuid, uuid) from public, anon;
grant execute on function public.event_interest_summary(uuid, uuid) to authenticated;

-- Perfil: os eventos (que ainda não acabaram) em que a pessoa tem interesse.
create or replace function public.profile_interests(p_profile uuid)
returns table (
  kind text,
  id uuid,
  title text,
  starts_on date,
  time_label text,
  place text,
  cover_url text,
  is_free boolean
)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select * from (
    select 'event'::text, e.id,
           coalesce(nullif(trim(concat_ws(' & ', nullif(e.partner_name_1, ''), nullif(e.partner_name_2, ''))), ''), e.event_type::text),
           e.wedding_date, e.ceremony_time, coalesce(nullif(e.venue, ''), e.location),
           e.cover_photo_url, not coalesce(e.is_paid, false)
      from public.event_interests i
      join public.events e on e.id = i.event_id
     where i.profile_id = p_profile and e.is_public and e.deleted_at is null
       and (e.wedding_date is null or e.wedding_date >= current_date)
    union all
    select 'real'::text, x.id, x.title, x.starts_on, x.time_label,
           concat_ws(', ', nullif(x.venue, ''), nullif(x.city, '')), x.image_url, x.is_free
      from public.event_interests i
      join public.external_events x on x.id = i.external_event_id
     where i.profile_id = p_profile and x.published
       and coalesce(x.ends_on, x.starts_on) >= current_date
  ) s
  where public.can_see_interests(p_profile)
  order by 4 nulls last;
$$;

revoke all on function public.profile_interests(uuid) from public, anon;
grant execute on function public.profile_interests(uuid) to authenticated;

insert into public.applied_migrations (id) values ('249') on conflict do nothing;

commit;
