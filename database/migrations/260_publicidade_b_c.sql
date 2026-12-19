-- 260: publicidade em dois formatos (pedido do Rafael, 2026-12-19).
--
-- * C, cartão no carrossel: um cartão igual aos outros, com «Patrocinado»,
--   no 3.º lugar de «Para ti» (Explorar) e de «Em destaque» (Parceiros).
--   Vários anunciantes ao mesmo tempo, a rodar.
-- * B, foto a toda a largura: entre a 1.ª e a 2.ª secção. Um só por página,
--   por zona e por datas.
--
-- A 257 já correu (tem as tabelas mas não deixa marca). Esta migração só
-- troca a função das regras e junta os lugares novos; pode correr várias
-- vezes.
begin;

-- Os dois lugares do carrossel (só publicidade).
alter table public.app_anchors add column if not exists ads_only boolean not null default false;

insert into public.app_anchors (key, page, label, position, is_top, allows_ads, designs, ads_only) values
  ('explorar.para_ti', 'explorar', 'Explorar, 3.º cartão de «Para ti»', 2, false, true, '{partner,event}', true),
  ('parceiros.destaque', 'parceiros', 'Parceiros, 3.º cartão de «Em destaque»', 2, false, true, '{partner}', true)
on conflict (key) do update set page = excluded.page, label = excluded.label, position = excluded.position,
  is_top = excluded.is_top, allows_ads = excluded.allows_ads, designs = excluded.designs, ads_only = excluded.ads_only;

-- O B fica entre a 1.ª e a 2.ª secção, e só publicidade.
update public.app_anchors set label = 'Explorar, entre «Para ti» e «Hoje»', position = 3,
  designs = '{photo_banner}', allows_ads = true, ads_only = true
 where key = 'explorar.meio';
update public.app_anchors set label = 'Parceiros, entre «Em destaque» e a secção seguinte', position = 3,
  designs = '{photo_banner}', allows_ads = true, ads_only = true
 where key = 'parceiros.meio';

-- As regras novas.
create or replace function public.app_cards_check()
returns trigger language plpgsql set search_path = public as $$
declare
  a public.app_anchors;
  pages_with int;
  banners int;
begin
  new.updated_at := now();
  select * into a from public.app_anchors where key = new.anchor;
  if not (new.design = any (a.designs)) then
    raise exception 'Este desenho não pode ir em «%».', a.label;
  end if;
  if new.sponsored and not a.allows_ads then
    raise exception 'Publicidade não pode ir em «%».', a.label;
  end if;
  if a.ads_only and not new.sponsored then
    raise exception '«%» é só para publicidade.', a.label;
  end if;
  if new.design = 'hero_green' and not a.is_top then
    raise exception 'O cartão verde com mascote só vai nos lugares de topo.';
  end if;
  if new.anchor in ('explorar.para_ti', 'parceiros.destaque') and new.design = 'partner' and new.partner_id is null then
    raise exception 'O cartão de parceiro precisa do parceiro.';
  end if;
  if new.status = 'published' then
    -- No máximo 2 lugares de topo/meio com cartão por página (o carrossel
    -- não conta: é um cartão no meio dos outros).
    if a.key not in ('explorar.para_ti', 'parceiros.destaque') then
      select count(distinct c.anchor) into pages_with
        from public.app_cards c join public.app_anchors x on x.key = c.anchor
       where c.status = 'published' and x.page = a.page and c.id <> new.id and c.anchor <> new.anchor
         and c.anchor not in ('explorar.para_ti', 'parceiros.destaque')
         and coalesce(c.ends_at, 'infinity') > coalesce(new.starts_at, now())
         and coalesce(c.starts_at, '-infinity') < coalesce(new.ends_at, 'infinity');
      if pages_with >= 2 then
        raise exception 'Esta página já tem 2 lugares com cartão nessas datas.';
      end if;
    end if;
    -- B: um só por página, nas mesmas zonas e datas (zonas vazias = todas).
    if new.design = 'photo_banner' and new.sponsored then
      select count(*) into banners
        from public.app_cards c join public.app_anchors x on x.key = c.anchor
       where c.status = 'published' and c.sponsored and c.design = 'photo_banner'
         and x.page = a.page and c.id <> new.id
         and (cardinality(c.zones) = 0 or cardinality(new.zones) = 0 or c.zones && new.zones)
         and coalesce(c.ends_at, 'infinity') > coalesce(new.starts_at, now())
         and coalesce(c.starts_at, '-infinity') < coalesce(new.ends_at, 'infinity');
      if banners >= 1 then
        raise exception 'Já há uma publicidade grande nesta página para essas zonas e datas.';
      end if;
    end if;
  end if;
  return new;
end $$;

insert into public.applied_migrations (id) values ('260') on conflict do nothing;

commit;
