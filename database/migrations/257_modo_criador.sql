-- 257 · Modo criador (pedido do Rafael, 2026-12-14, mockups «criador» e
-- «criador2»): cartões e publicidade que se mudam no admin sem nova versão
-- da app. Só conteúdo: a app monta-os com as peças que já tem.
--
-- * app_anchors: os lugares da app onde pode ir um cartão. Entre dois lugares
--   há sempre conteúdo a sério, por isso dois cartões nunca ficam seguidos.
-- * app_cards: os cartões (rascunho, publicado, arquivado).
-- * app_card_events: vistas, toques e «fechar» (para os números).
--
-- Regras (também verificadas no admin e na app): um cartão por lugar à vez
-- (ganha a maior prioridade); cada desenho só nos lugares que o aceitam;
-- publicidade só onde é permitida, sempre «Patrocinado» e nunca com as cores
-- de aviso; no máximo 2 lugares com cartão e 1 patrocinado por página.
begin;

create table if not exists public.app_anchors (
  key text primary key,
  page text not null,
  label text not null,
  position int not null,
  is_top boolean not null default false,
  allows_ads boolean not null default false,
  designs text[] not null
);

insert into public.app_anchors (key, page, label, position, is_top, allows_ads, designs) values
  ('explorar.topo', 'explorar', 'Topo do Explorar (por baixo dos filtros)', 1, true, false, '{hero_green,hero_info,hero_line,photo_banner}'),
  ('explorar.meio', 'explorar', 'Explorar, depois do destaque', 2, false, true, '{hero_line,photo_banner,partner,event}'),
  ('explorar.fim', 'explorar', 'Fim do Explorar', 3, false, true, '{hero_info,hero_line,photo_banner,partner,event}'),
  ('parceiros.topo', 'parceiros', 'Topo dos Parceiros (por baixo das categorias)', 1, true, false, '{hero_green,hero_info,hero_line}'),
  ('parceiros.meio', 'parceiros', 'Parceiros, entre «Em destaque» e «Mais bem avaliados»', 2, false, true, '{hero_line,photo_banner,partner}'),
  ('meus_eventos.topo', 'meus_eventos', 'Topo de Meus eventos', 1, true, false, '{hero_info,hero_line}'),
  ('mensagens.topo', 'mensagens', 'Topo das Mensagens', 1, true, false, '{hero_line}'),
  ('perfil.topo', 'perfil', 'Perfil, por baixo dos botões', 1, true, false, '{hero_info,hero_line}')
on conflict (key) do update set page = excluded.page, label = excluded.label, position = excluded.position,
  is_top = excluded.is_top, allows_ads = excluded.allows_ads, designs = excluded.designs;

create table if not exists public.app_cards (
  id uuid primary key default gen_random_uuid(),
  anchor text not null references public.app_anchors(key) on update cascade,
  design text not null check (design in ('hero_green', 'hero_info', 'hero_line', 'photo_banner', 'partner', 'event')),
  tone text not null default 'green' check (tone in ('green', 'green_soft', 'white', 'blue_soft', 'yellow_soft')),
  kicker text check (char_length(kicker) <= 24),
  title text not null check (char_length(title) between 1 and 40),
  body text check (char_length(body) <= 80),
  cta_label text check (char_length(cta_label) <= 22),
  cta_route text check (cta_route is null or cta_route like '/%'),
  big_text text check (char_length(big_text) <= 8),
  mascot text,
  image_url text,
  partner_id uuid references public.partner_profiles(id) on delete set null,
  event_id uuid references public.events(id) on delete set null,
  sponsored boolean not null default false,
  audience text[] not null default '{couple,guest,partner}',
  zones text[] not null default '{}',
  starts_at timestamptz,
  ends_at timestamptz,
  priority int not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_by uuid default auth.uid() references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint app_cards_ad_tone check (not sponsored or tone in ('green', 'green_soft', 'white', 'blue_soft')),
  constraint app_cards_dates check (ends_at is null or starts_at is null or ends_at > starts_at)
);
create index if not exists app_cards_anchor_idx on public.app_cards (anchor, status);

-- As regras que dependem do lugar e da página.
create or replace function public.app_cards_check()
returns trigger language plpgsql set search_path = public as $$
declare
  a public.app_anchors;
  pages_with int;
  ads int;
begin
  new.updated_at := now();
  select * into a from public.app_anchors where key = new.anchor;
  if not (new.design = any (a.designs)) then
    raise exception 'Este desenho não pode ir em «%».', a.label;
  end if;
  if new.sponsored and not a.allows_ads then
    raise exception 'Publicidade não pode ir em «%».', a.label;
  end if;
  if new.design = 'hero_green' and not a.is_top then
    raise exception 'O cartão verde com mascote só vai nos lugares de topo.';
  end if;
  if new.status = 'published' then
    select count(distinct c.anchor) into pages_with
      from public.app_cards c join public.app_anchors x on x.key = c.anchor
     where c.status = 'published' and x.page = a.page and c.id <> new.id and c.anchor <> new.anchor
       and coalesce(c.ends_at, 'infinity') > coalesce(new.starts_at, now())
       and coalesce(c.starts_at, '-infinity') < coalesce(new.ends_at, 'infinity');
    if pages_with >= 2 then
      raise exception 'Esta página já tem 2 lugares com cartão nessas datas.';
    end if;
    if new.sponsored then
      select count(*) into ads
        from public.app_cards c join public.app_anchors x on x.key = c.anchor
       where c.status = 'published' and c.sponsored and x.page = a.page and c.id <> new.id
         and coalesce(c.ends_at, 'infinity') > coalesce(new.starts_at, now())
         and coalesce(c.starts_at, '-infinity') < coalesce(new.ends_at, 'infinity');
      if ads >= 1 then
        raise exception 'Esta página já tem um cartão patrocinado nessas datas.';
      end if;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists app_cards_check on public.app_cards;
create trigger app_cards_check before insert or update on public.app_cards
  for each row execute function public.app_cards_check();

create table if not exists public.app_card_events (
  id bigint generated always as identity primary key,
  card_id uuid not null references public.app_cards(id) on delete cascade,
  kind text not null check (kind in ('view', 'tap', 'dismiss')),
  profile_id uuid default auth.uid() references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists app_card_events_card_idx on public.app_card_events (card_id, kind);

alter table public.app_anchors enable row level security;
alter table public.app_cards enable row level security;
alter table public.app_card_events enable row level security;

drop policy if exists "Anchors readable" on public.app_anchors;
create policy "Anchors readable" on public.app_anchors for select using (true);
drop policy if exists "Anchors admin" on public.app_anchors;
create policy "Anchors admin" on public.app_anchors for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Published cards readable" on public.app_cards;
create policy "Published cards readable" on public.app_cards for select using (
  status = 'published'
  and (starts_at is null or starts_at <= now())
  and (ends_at is null or ends_at > now())
);
drop policy if exists "Cards admin" on public.app_cards;
create policy "Cards admin" on public.app_cards for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Log own card events" on public.app_card_events;
create policy "Log own card events" on public.app_card_events for insert to authenticated
  with check (profile_id = auth.uid());
drop policy if exists "Card events admin" on public.app_card_events;
create policy "Card events admin" on public.app_card_events for select using (public.is_admin());

grant select on public.app_anchors, public.app_cards to anon, authenticated;
grant insert on public.app_card_events to authenticated;

commit;
