-- 259: foto opcional em cada menu / pacote e em cada extra (entradas,
-- bebidas, sobremesas). Pedido do Rafael, 2026-12-19: o perfil do
-- restaurante mostra a foto de cada menu e de cada extra.
-- As fotos ficam no bucket `portfolio`, na pasta do parceiro
-- (`<partner_id>/menus/...`), que já tem as regras de escrita do dono.

alter table public.partner_service_packages
  add column if not exists image_url text;

alter table public.partner_service_extras
  add column if not exists image_url text;

insert into public.applied_migrations (id) values ('259') on conflict do nothing;
