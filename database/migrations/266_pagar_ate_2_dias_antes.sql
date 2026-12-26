-- Reservas em que cada um escolhe e paga o seu (restaurantes): pagar até
-- 2 dias antes do jantar e avisar 7 dias antes, 3 dias antes e no último
-- dia (pedido do Rafael, 2026-12-26). Antes: até 3 dias antes, com aviso
-- 48 h antes do prazo.
-- - `bookings.choice_deadline` passa a ser o dia do evento menos 2. O
--   pagamento da parte de cada um vence no fim desse dia; quem não paga até
--   lá sai da reserva (como antes) e, se ninguém pagar, a reserva cancela.
-- - Trocar o menu continua até 12 h antes (não muda aqui).
-- Corre depois da 265 (ou da 263, se a 264 foi dispensada).
begin;

-- 1) Novas reservas e mudanças de dia: o prazo é sempre 2 dias antes.
create or replace function public.choice_deadline_two_days()
returns trigger language plpgsql set search_path = public, pg_temp as $$
begin
  if new.choice_deadline is not null and new.event_date is not null then
    new.choice_deadline := new.event_date - 2;
  end if;
  return new;
end;
$$;

drop trigger if exists choice_deadline_two_days on public.bookings;
create trigger choice_deadline_two_days
  before insert or update of event_date, choice_deadline on public.bookings
  for each row execute function public.choice_deadline_two_days();

-- 2) Reservas que já existem e ainda não chegaram ao prazo novo.
update public.bookings
   set choice_deadline = event_date - 2
 where choice_deadline is not null
   and event_date is not null
   and choice_deadline <> event_date - 2
   and event_date - 2 >= current_date;

update public.payments pay
   set due_at = (b.choice_deadline + 1)::timestamptz
  from public.bookings b
 where b.id = pay.booking_id
   and pay.type = 'guest_share'
   and pay.status = 'pending'
   and b.choice_deadline is not null
   and b.choice_deadline >= current_date;

-- 3) A parte de cada um deixa de ter o aviso único de 48 h (passa para os
--    avisos de baixo); o resto da daily_reminders fica igual à da 205.
create or replace function public.daily_reminders()
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  p record;
  w record;
  g record;
  v_what text;
begin
  -- Outros pagamentos (partes de convidados): 48 h antes do prazo, como antes.
  for p in
    select pay.id, pay.type, pay.amount, pay.due_at, b.wedding_id, b.private_owner, pp.business_name
    from public.payments pay
    join public.bookings b on b.id = pay.booking_id
    left join public.partner_profiles pp on pp.id = b.partner_id
    where pay.status = 'pending' and pay.reminder_sent_at is null
      and pay.type not in ('deposit', 'final_payment', 'guest_share')
      and pay.due_at is not null and pay.due_at between now() and now() + interval '48 hours'
      and b.status in ('awaiting_deposit', 'confirmed', 'completed')
  loop
    perform public.set_private_context(null);
    insert into public.notifications (wedding_id, profile_id, type, title, subtitle, body, link)
    values (p.wedding_id, p.private_owner, 'payment_due', 'Pagamento por fazer',
            coalesce(p.business_name, 'Parceiro'),
            public.fmt_eur(p.amount) || ' até ' || public.fmt_quando(p.due_at), '/bookings');
    update public.payments set reminder_sent_at = now() where id = p.id;
  end loop;

  -- Sinal e resto: quando faltam 6 dias e nos últimos 3 dias.
  for p in
    select pay.id, pay.type, pay.amount, pay.due_at, pay.open_notice_at, pay.urgent_notice_at,
           b.wedding_id, b.private_owner, pp.business_name,
           (pay.type = 'deposit' and coalesce(b.deposit_amount, 0) >= coalesce(b.total_amount, 0)) as full_pay
    from public.payments pay
    join public.bookings b on b.id = pay.booking_id
    left join public.partner_profiles pp on pp.id = b.partner_id
    where pay.type in ('deposit', 'final_payment') and pay.status = 'pending'
      and pay.due_at is not null and pay.due_at > now()
      and b.status in ('awaiting_deposit', 'confirmed', 'completed')
      and (
        (pay.open_notice_at is null and now() >= public.final_payment_opens_at(pay.due_at))
        or (pay.urgent_notice_at is null and pay.due_at <= now() + interval '3 days')
      )
  loop
    perform public.set_private_context(null);
    v_what := case when p.full_pay then 'a reserva' when p.type = 'deposit' then 'o sinal' else 'o resto' end;
    if p.urgent_notice_at is null and p.due_at <= now() + interval '3 days' then
      insert into public.notifications (wedding_id, profile_id, type, title, subtitle, body, link)
      values (p.wedding_id, p.private_owner, 'payment_due', 'Último aviso: paga ' || v_what,
              coalesce(p.business_name, 'Parceiro'),
              public.fmt_eur(p.amount) || ' até ' || public.fmt_quando(p.due_at) || '. Sem pagamento, a reserva é cancelada.',
              '/bookings');
      update public.payments set urgent_notice_at = now(), open_notice_at = coalesce(open_notice_at, now()) where id = p.id;
    else
      insert into public.notifications (wedding_id, profile_id, type, title, subtitle, body, link)
      values (p.wedding_id, p.private_owner, 'payment_due',
              case when p.full_pay then 'Já podes pagar a reserva'
                   when p.type = 'deposit' then 'Falta pagar o sinal' else 'Já podes pagar o resto' end,
              coalesce(p.business_name, 'Parceiro'),
              public.fmt_eur(p.amount) || ' até ' || public.fmt_quando(p.due_at) || '.',
              '/bookings');
      update public.payments set open_notice_at = now() where id = p.id;
    end if;
  end loop;
  perform public.set_private_context(null);

  for w in
    select id, wedding_date - current_date as days from public.events
    where wedding_date - current_date in (1, 7)
  loop
    insert into public.notifications (wedding_id, type, title, body, link)
    values (w.id, 'event_reminder',
            case when w.days = 1 then 'O grande dia é amanhã!' else 'Falta uma semana!' end,
            case when w.days = 1 then 'Confirma os últimos detalhes com os parceiros.'
                 else 'Revê as tarefas e os pagamentos que faltam.' end,
            '/tasks');
  end loop;

  for g in
    select distinct gu.linked_profile_id as profile_id, wd.id as wedding_id
    from public.guests gu join public.events wd on wd.id = gu.wedding_id
    where gu.linked_profile_id is not null and wd.wedding_date = current_date + 1
      and coalesce(gu.rsvp_status::text, '') <> 'declined'
  loop
    insert into public.notifications (profile_id, type, title, body, link)
    values (g.profile_id, 'event_reminder', 'É amanhã!', 'Vê o programa e onde ficas sentado.', '/guest-home/' || g.wedding_id);
  end loop;
end;
$$;

alter table public.payments add column if not exists last_day_notice_at timestamptz;

-- 4) Avisos da parte de cada um: 7 dias antes do jantar, 3 dias antes e no
--    último dia (um de cada vez, guardados nas colunas da 204).
create or replace function public.guest_share_reminders()
returns void language plpgsql security definer set search_path = public, pg_temp as $$
declare
  p record;
  v_title text;
begin
  for p in
    select pay.id, pay.amount, pay.due_at, pay.payer_id, pay.open_notice_at, pay.urgent_notice_at,
           pay.last_day_notice_at, b.wedding_id, b.event_date, pp.business_name
    from public.payments pay
    join public.bookings b on b.id = pay.booking_id
    left join public.partner_profiles pp on pp.id = b.partner_id
    where pay.type = 'guest_share' and pay.status = 'pending'
      and pay.due_at is not null and pay.due_at > now()
      and b.status in ('awaiting_deposit', 'confirmed', 'completed')
      and b.event_date is not null
      and (
        (pay.open_notice_at is null and current_date >= b.event_date - 7)
        or (pay.urgent_notice_at is null and current_date >= b.event_date - 3)
        or (pay.last_day_notice_at is null and pay.due_at <= now() + interval '24 hours')
      )
  loop
    perform public.set_private_context(null);
    if p.last_day_notice_at is null and p.due_at <= now() + interval '24 hours' then
      v_title := 'Acaba hoje: paga a tua parte';
      update public.payments set last_day_notice_at = now(),
        urgent_notice_at = coalesce(urgent_notice_at, now()),
        open_notice_at = coalesce(open_notice_at, now()) where id = p.id;
    elsif p.urgent_notice_at is null and current_date >= p.event_date - 3 then
      v_title := 'Faltam poucos dias para pagar';
      update public.payments set urgent_notice_at = now(),
        open_notice_at = coalesce(open_notice_at, now()) where id = p.id;
    else
      v_title := 'Já podes pagar a tua parte';
      update public.payments set open_notice_at = now() where id = p.id;
    end if;
    insert into public.notifications (wedding_id, profile_id, type, title, subtitle, body, link)
    values (p.wedding_id, p.payer_id, 'payment_due', v_title,
            coalesce(p.business_name, 'Parceiro'),
            public.fmt_eur(p.amount) || ' até ' || public.fmt_quando(p.due_at)
              || '. Sem pagamento, sais da reserva.',
            '/bookings');
  end loop;
  perform public.set_private_context(null);
end;
$$;

-- Corre com os outros avisos do dia (o mesmo agendamento da daily_reminders).
select cron.unschedule(jobid) from cron.job where jobname = 'guest-share-reminders';
select cron.schedule('guest-share-reminders', '15 * * * *', 'select public.guest_share_reminders();');

insert into public.applied_migrations (id) values ('266') on conflict do nothing;

commit;
