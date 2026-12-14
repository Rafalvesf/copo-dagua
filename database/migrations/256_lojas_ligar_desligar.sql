-- 256 · Ligar e desligar as Lojas no admin (pedido do Rafael, 2026-12-14,
-- piloto só com restaurantes). As categorias das empresas já se ligam e
-- desligam uma a uma (`partner_categories.is_active`); as Lojas (presentes e
-- produtos) passam a ter o seu interruptor em `platform_settings`.
-- Desligadas, a app tira o separador «Lojas» da página Parceiros.
begin;

alter table public.platform_settings
  add column if not exists shops_enabled boolean not null default true;

commit;
