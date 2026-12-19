-- 261: Modo criador — tocar e escolher, ordem do «Em destaque» e os números
-- da publicidade (pedido do Rafael, 2026-12-19).
--
-- * Os estilos de cada lugar são só os que a app já tem: topo do Explorar e
--   dos Parceiros, caixa verde (hero_green) ou caixa branca com seta
--   (hero_line); Mensagens, a caixa branca; Perfil, a verde clara com o
--   número (hero_info) ou a branca. A foto grande (B) nunca vai no topo.
-- * Quanto o anunciante pagou por cada anúncio (para o CPC, CPM e CPA).
-- * A ordem do «Em destaque» dos Parceiros escolhida no admin.
-- * Os números de cada anúncio: vistas, pessoas, toques, reservas e o valor
--   delas (uma reserva conta se a pessoa tocou no anúncio do parceiro e
--   reservou com ele até 30 dias depois).
--
-- Precisa da 257 e da 260. Pode correr várias vezes.
begin;

update public.app_anchors set designs = '{hero_green,hero_line}' where key in ('explorar.topo', 'parceiros.topo');
update public.app_anchors set designs = '{hero_line}', label = 'Mensagens, por baixo da pesquisa' where key = 'mensagens.topo';
update public.app_anchors set designs = '{hero_info,hero_line}', label = 'Perfil, por baixo dos botões' where key = 'perfil.topo';
-- Meus eventos deixou de ter caixa (pedido 2026-12-19): o lugar fica sem estilos.
update public.app_anchors set designs = '{}' where key = 'meus_eventos.topo';

alter table public.app_cards add column if not exists paid_amount numeric(10,2) check (paid_amount is null or paid_amount >= 0);
alter table public.app_cards add column if not exists advertiser text check (advertiser is null or char_length(advertiser) <= 80);

-- Ordem do «Em destaque» escolhida no admin: estes vêm primeiro, por esta
-- ordem; os outros a seguir, pela regra de sempre.
create table if not exists public.app_featured_order (
  partner_id uuid primary key references public.partner_profiles(id) on delete cascade,
  position int not null check (position between 1 and 50),
  updated_at timestamptz not null default now()
);
alter table public.app_featured_order enable row level security;
drop policy if exists "Featured order readable" on public.app_featured_order;
create policy "Featured order readable" on public.app_featured_order for select using (true);
drop policy if exists "Featured order admin" on public.app_featured_order;
create policy "Featured order admin" on public.app_featured_order for all using (public.is_admin()) with check (public.is_admin());
grant select on public.app_featured_order to anon, authenticated;

-- Números de cada anúncio entre duas datas (só para a equipa).
create or replace function public.app_card_stats(p_from timestamptz default now() - interval '30 days', p_to timestamptz default now())
returns table (card_id uuid, views bigint, viewers bigint, taps bigint, tappers bigint, bookings bigint, booking_value numeric)
language plpgsql stable security definer set search_path = public, pg_temp as $$
#variable_conflict use_column
begin
  if not public.is_admin() then
    raise exception 'Só a equipa.';
  end if;
  return query
  with ev as (
    select e.card_id, e.kind, e.profile_id, e.created_at
    from public.app_card_events e
    where e.created_at >= p_from and e.created_at <= p_to
  ),
  conv as (
    select t.card_id, b.id as booking_id, b.total_amount
    from (select distinct on (e.card_id, e.profile_id) e.card_id, e.profile_id, e.created_at
            from ev e where e.kind = 'tap' and e.profile_id is not null
           order by e.card_id, e.profile_id, e.created_at) t
    join public.app_cards c on c.id = t.card_id and c.partner_id is not null
    join public.bookings b on b.partner_id = c.partner_id and b.couple_id = t.profile_id
     and b.created_at >= t.created_at and b.created_at < t.created_at + interval '30 days'
     and b.status::text not in ('cancelled', 'declined', 'expired')
  )
  select c.id,
         (select count(*) from ev where ev.card_id = c.id and ev.kind = 'view'),
         (select count(distinct ev.profile_id) from ev where ev.card_id = c.id and ev.kind = 'view'),
         (select count(*) from ev where ev.card_id = c.id and ev.kind = 'tap'),
         (select count(distinct ev.profile_id) from ev where ev.card_id = c.id and ev.kind = 'tap'),
         (select count(distinct conv.booking_id) from conv where conv.card_id = c.id),
         coalesce((select sum(x.total_amount) from (select distinct conv.booking_id, conv.total_amount from conv where conv.card_id = c.id) x), 0)
  from public.app_cards c;
end;
$$;
revoke execute on function public.app_card_stats(timestamptz, timestamptz) from public, anon;
grant execute on function public.app_card_stats(timestamptz, timestamptz) to authenticated;

-- Vistas e toques por dia de um anúncio (o gráfico).
create or replace function public.app_card_daily(p_card uuid, p_days int default 30)
returns table (day date, views bigint, taps bigint)
language plpgsql stable security definer set search_path = public, pg_temp as $$
#variable_conflict use_column
begin
  if not public.is_admin() then
    raise exception 'Só a equipa.';
  end if;
  return query
  select d::date,
         count(*) filter (where e.kind = 'view'),
         count(*) filter (where e.kind = 'tap')
  from generate_series(current_date - (greatest(1, least(p_days, 365)) - 1), current_date, interval '1 day') d
  left join public.app_card_events e on e.card_id = p_card and e.created_at::date = d::date
  group by d order by d;
end;
$$;
revoke execute on function public.app_card_daily(uuid, int) from public, anon;
grant execute on function public.app_card_daily(uuid, int) to authenticated;

insert into public.applied_migrations (id) values ('261') on conflict do nothing;

commit;
