-- 251 · Pedidos de reserva sem resposta em 48 h ficam sem efeito (pedido do
-- Rafael, 2026-12-07: «já passaram 48 horas mas ainda me aparece nas
-- mensagens à espera do parceiro até 48 h e não ficou cancelado»).
--
-- Um pedido de reserva de um pacote (`package_snapshot`) que o parceiro não
-- aceita nem recusa em 48 h (`deposit_refund_window_hours`) passa a
-- `expired`. O sinal pago ao pedir já era libertado pela
-- `release-partner-funds` (207); agora o pedido também muda de estado, o
-- cartão na conversa diz «Sem resposta em 48 h» e o organizador é avisado.
-- Corre a cada 15 minutos. Corre depois da 250.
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
    insert into public.notifications (wedding_id, type, title, subtitle, body)
    values (
      r.wedding_id, 'request_expired',
      'Pedido sem resposta',
      coalesce((select pp.business_name from public.partner_profiles pp where pp.id = r.partner_id), 'Parceiro'),
      'O parceiro não respondeu em 48 h e o pedido ficou sem efeito. Se pagaste ao pedir, o valor é libertado no cartão. Podes pedir a outro parceiro (ou ao mesmo).'
    );
  end loop;
  return v_n;
end;
$$;
revoke execute on function public.expire_unanswered_package_requests() from public, anon, authenticated;

-- Os que já passaram das 48 h ficam já sem efeito.
select public.expire_unanswered_package_requests();

select cron.unschedule('expire-unanswered-package-requests')
 where exists (select 1 from cron.job where jobname = 'expire-unanswered-package-requests');
select cron.schedule('expire-unanswered-package-requests', '*/15 * * * *',
                     'select public.expire_unanswered_package_requests();');

insert into public.applied_migrations (id) values ('251') on conflict do nothing;

commit;
