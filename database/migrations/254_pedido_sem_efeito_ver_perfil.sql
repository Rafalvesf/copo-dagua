-- 254 · «Pedido sem resposta» nas notificações com «Ver perfil» (pedido do
-- Rafael, 2026-12-07): a notificação da 251 passa a levar a foto e o link
-- para a página do parceiro; as que já existem ficam com o link também.
-- Corre depois da 253.
begin;

create or replace function public.expire_unanswered_package_requests()
returns integer
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_window integer;
  v_n integer := 0;
  r record;
begin
  select coalesce(deposit_refund_window_hours, 48) into v_window from public.platform_settings where id = 1;
  for r in
    update public.quote_requests q
       set status = 'expired'
     where q.package_snapshot is not null
       and q.status in ('pending', 'viewed')
       and q.cancelled_at is null
       and q.created_at + make_interval(hours => coalesce(v_window, 48)) <= now()
    returning q.id, q.wedding_id, q.partner_id
  loop
    v_n := v_n + 1;
    insert into public.notifications (wedding_id, type, title, subtitle, body, link, image_url)
    select
      r.wedding_id, 'request_expired',
      'Pedido sem resposta',
      coalesce(pp.business_name, 'Parceiro'),
      'O parceiro não respondeu em 48 h e o pedido ficou sem efeito. Se pagaste ao pedir, o valor é libertado no cartão. Podes pedir a outro parceiro (ou ao mesmo).',
      '/parceiro/' || r.partner_id,
      pp.cover_photo_url
    from (select 1) one
    left join public.partner_profiles pp on pp.id = r.partner_id;
  end loop;
  return v_n;
end;
$$;
revoke execute on function public.expire_unanswered_package_requests() from public, anon, authenticated;

-- As que já foram enviadas: o parceiro do pedido expirado desse evento.
update public.notifications n
   set link = '/parceiro/' || q.partner_id,
       image_url = coalesce(n.image_url, pp.cover_photo_url)
  from public.quote_requests q
  join public.partner_profiles pp on pp.id = q.partner_id
 where n.type = 'request_expired'
   and n.link is null
   and q.wedding_id = n.wedding_id
   and q.status = 'expired'
   and pp.business_name = n.subtitle;

insert into public.applied_migrations (id) values ('254') on conflict do nothing;

commit;
