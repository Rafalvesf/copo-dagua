-- 264: o prémio de convites volta a ser metade da taxa de serviço numa
-- reserva (pedido do Rafael, 2026-12-20): a cada 5 convidados que já
-- pagaram na app, a próxima reserva paga metade — a percentagem e o valor
-- fixo de 1 € a metade (4 % + 1 € passa a 2 % + 0,50 €). O valor fixo dos
-- pedidos pequenos (0,50 €, até 15 €) e o +% do destaque não mudam. Vale
-- para uma reserva e não tem prazo. Substitui os 2 pontos da 210. As contas
-- fazem-se em `create-payment-intent` (crédito `invite` com `pct`).
begin;

-- Prémios de convite ainda por usar passam à regra nova.
update public.fee_credits
set pct = (select coalesce(invite_discount_pct, 50) from public.platform_settings where id = 1), points = null
where kind = 'invite' and used_at is null and points is not null;

-- «metade» para os textos (antes «2 %»).
create or replace function public.invite_points_label()
returns text
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select case when coalesce(invite_discount_pct, 50) = 50 then 'para metade'
              else trim(to_char(coalesce(invite_discount_pct, 50), 'FM990D##'), ',.') || ' %' end
  from public.platform_settings where id = 1;
$$;

create or replace function public.grant_invite_credit(p_profile uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_pct numeric;
  v_every integer;
  v_left integer;
begin
  select coalesce(invite_discount_pct, 50), greatest(coalesce(invite_every, 5), 1)
    into v_pct, v_every from public.platform_settings where id = 1;
  insert into public.fee_credits (profile_id, kind, pct) values (p_profile, 'invite', v_pct);
  select count(*) into v_left from public.fee_credits
  where profile_id = p_profile and kind = 'invite' and used_at is null;
  insert into public.notifications (profile_id, type, title, body, link)
  values (p_profile, 'partner_referral', 'A taxa desce para metade',
          'Convidaste mais ' || v_every || ' pessoas que já pagaram na app. Na tua próxima reserva pagas metade da taxa de serviço '
          || '(4 % + 1 € passa a 2 % + 0,50 €).'
          || case when v_left > 1 then ' Tens este prémio em ' || v_left || ' reservas.' else '' end,
          '/settings');
end;
$$;

revoke all on function public.grant_invite_credit(uuid) from public, anon, authenticated;

insert into public.applied_migrations (id) values ('264') on conflict do nothing;

commit;
