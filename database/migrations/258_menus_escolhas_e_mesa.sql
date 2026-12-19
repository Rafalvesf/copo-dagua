-- ============================================================
-- 258 · Escolhas dentro de cada menu e o que o grupo já pediu
-- ============================================================
--
-- Pedido do Rafael (2026-12-19): nos restaurantes, cada menu pode ter
-- escolhas (entrada, prato, sobremesa — «Escolhe 1», com preço a mais
-- opcional), e depois dos menus vêm as entradas e o resto para partilhar
-- na mesa (os extras do parceiro). Nos dois sítios aparece o que os outros
-- do grupo já escolheram («Ana e mais 2»).
--
--   * `partner_service_packages.courses`: as escolhas do menu,
--     [{"name": "Entrada", "options": [{"name": "Sopa", "extra": 0,
--       "tag": "Vegetariano"}]}]. Cada grupo escolhe 1 e é obrigatório.
--   * `booking_guest_choices.courses` / `course_extra`: o que cada pessoa
--     escolheu e quanto custam a mais as escolhas (entra em `amount`
--     quando escolhe quem paga; quando troca quem não paga, a diferença
--     vai para `upgrade_amount`, como na 219).
--   * `choose_menus` aceita `courses` em cada pessoa; `menu_people`
--     devolve-as.
--   * `booking_group_picks`: por escolha e por extra, quantos escolheram e
--     os primeiros nomes — só a quem está no evento, nunca alergias nem
--     valores (a RLS esconde as linhas dos outros a um convidado).
-- ============================================================

begin;

alter table public.partner_service_packages
  add column if not exists courses jsonb not null default '[]'::jsonb;
alter table public.booking_guest_choices
  add column if not exists courses jsonb not null default '[]'::jsonb,
  add column if not exists course_extra numeric(12,2) not null default 0;

-- Valida as escolhas contra o menu e devolve {courses, extra}.
create or replace function public.menu_course_pick(p_def jsonb, p_pick jsonb)
returns jsonb
language plpgsql
immutable
set search_path = public, pg_temp
as $$
declare
  v_course jsonb;
  v_name text;
  v_choice text;
  v_opt jsonb;
  v_out jsonb := '[]'::jsonb;
  v_extra numeric(12,2) := 0;
begin
  if jsonb_typeof(coalesce(p_pick, '[]'::jsonb)) <> 'array' then
    raise exception 'validation_error' using errcode = '22023';
  end if;
  for v_course in select * from jsonb_array_elements(coalesce(p_def, '[]'::jsonb)) loop
    v_name := v_course->>'name';
    select x->>'option' into v_choice
    from jsonb_array_elements(coalesce(p_pick, '[]'::jsonb)) x
    where x->>'course' = v_name limit 1;
    if v_choice is null then
      raise exception 'courses_incomplete' using errcode = 'P0001';
    end if;
    select o into v_opt from jsonb_array_elements(coalesce(v_course->'options', '[]'::jsonb)) o
    where o->>'name' = v_choice limit 1;
    if v_opt is null then
      raise exception 'not_found' using errcode = 'P0002';
    end if;
    v_extra := v_extra + greatest(0, coalesce((v_opt->>'extra')::numeric, 0));
    v_out := v_out || jsonb_build_array(jsonb_build_object(
      'course', v_name, 'option', v_choice, 'extra', coalesce((v_opt->>'extra')::numeric, 0)));
    v_choice := null;
    v_opt := null;
  end loop;
  return jsonb_build_object('courses', v_out, 'extra', v_extra);
end;
$$;

create or replace function public.menu_people(p_booking_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  v_b public.bookings%rowtype;
begin
  select * into v_b from public.bookings where id = p_booking_id;
  if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
  if not public.is_event_member(v_b.wedding_id) then raise exception 'forbidden' using errcode = '42501'; end if;

  return coalesce((
    select jsonb_agg(x.j order by x.me desc, x.mine desc, x.name)
    from (
      select
        coalesce(p.profile_id = auth.uid(), false) as me,
        (coalesce(p.profile_id = auth.uid(), false) or (p.person_key like 'c:%' and coalesce(p.owner_profile_id = auth.uid(), false))) as mine,
        public.can_choose_menu(v_b, p.person_key, p.owner_profile_id) as menu,
        p.name,
        p.person_key,
        jsonb_build_object(
          'key', p.person_key,
          'name', p.name,
          'age_group', p.age_group,
          'is_me', coalesce(p.profile_id = auth.uid(), false),
          'mine', coalesce(p.profile_id = auth.uid(), false) or (p.person_key like 'c:%' and coalesce(p.owner_profile_id = auth.uid(), false)),
          'menu', public.can_choose_menu(v_b, p.person_key, p.owner_profile_id),
          'owner_name', p.owner_name,
          'pays', case when public.menu_payer(v_b, p.person_key, p.owner_profile_id) = auth.uid() then 'me'
                       when public.menu_payer(v_b, p.person_key, p.owner_profile_id) = v_b.couple_id then 'organizers'
                       else 'other' end,
          'choice', (select jsonb_build_object(
                              'package_id', c.package_id,
                              'base_package_id', coalesce(c.base_package_id, c.package_id),
                              'base_price', c.amount,
                              'upgrade', c.upgrade_amount,
                              'package_name', c.package_snapshot->>'name',
                              'allergies', c.allergies,
                              'courses', coalesce(c.courses, '[]'::jsonb),
                              'amount', c.amount,
                              'extras', case when c.extras_payer = auth.uid() or c.chosen_by = auth.uid() then c.extras_snapshot else '[]'::jsonb end)
                     from public.booking_guest_choices c
                     where c.booking_id = v_b.id and c.person_key = p.person_key)
        ) as j
      from public.event_menu_people(v_b.wedding_id) p
    ) x
    where x.mine or x.menu
  ), '[]'::jsonb);
end;
$$;


create or replace function public.choose_menus(p_booking_id uuid, p_people jsonb, p_extra_ids uuid[])
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_b public.bookings%rowtype;
  v_org boolean;
  v_item jsonb;
  v_key text;
  v_person record;
  v_mine boolean;
  v_menu boolean;
  v_pkg public.partner_service_packages%rowtype;
  v_has_pkg boolean;
  v_has_allergies boolean;
  v_extras jsonb := '[]'::jsonb;
  v_extras_total numeric(12,2) := 0;
  v_self text;
  v_self_person record;
  v_extras_payer uuid;
  v_payment public.payments%rowtype;
  v_cur public.booking_guest_choices%rowtype;
  v_upgrade boolean;
  v_pick jsonb;
  v_courses jsonb := '[]'::jsonb;
  v_course_extra numeric(12,2) := 0;
  v_has_courses boolean;
begin
  select * into v_b from public.bookings where id = p_booking_id for update;
  if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
  if not public.is_event_member(v_b.wedding_id) then raise exception 'forbidden' using errcode = '42501'; end if;
  if v_b.choice_mode <> 'each' or v_b.status <> 'confirmed' then raise exception 'invalid_state' using errcode = 'P0001'; end if;
  if v_b.choice_deadline is not null and current_date > v_b.choice_deadline then
    raise exception 'closed' using errcode = 'P0001';
  end if;
  if v_b.payer_mode = 'organizer' and exists (
    select 1 from public.payments where booking_id = v_b.id and type = 'final_payment' and status = 'paid'
  ) then
    raise exception 'closed' using errcode = 'P0001';
  end if;
  if jsonb_typeof(coalesce(p_people, '[]'::jsonb)) <> 'array' then
    raise exception 'validation_error' using errcode = '22023';
  end if;
  v_org := public.is_event_organizer(v_b.wedding_id);

  for v_item in select * from jsonb_array_elements(coalesce(p_people, '[]'::jsonb)) loop
    v_key := v_item->>'key';
    select * into v_person from public.event_menu_people(v_b.wedding_id) p where p.person_key = v_key;
    if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
    v_mine := coalesce(v_person.profile_id = auth.uid(), false)
              or (v_key like 'c:%' and coalesce(v_person.owner_profile_id = auth.uid(), false));
    v_menu := public.can_choose_menu(v_b, v_key, v_person.owner_profile_id);
    v_has_pkg := nullif(v_item->>'package_id', '') is not null;
    v_has_allergies := v_item ? 'allergies' and jsonb_typeof(v_item->'allergies') = 'string';
    -- Trocar o menu que outro paga (pedido 2026-11-22): só por um do mesmo
    -- valor ou mais caro, e a diferença paga-a quem troca.
    v_upgrade := v_has_pkg and not v_menu;
    if v_upgrade and not v_mine then raise exception 'forbidden' using errcode = '42501'; end if;
    if v_has_allergies and not (v_mine or v_menu) then raise exception 'forbidden' using errcode = '42501'; end if;
    if not v_has_pkg and not v_has_allergies then continue; end if;

    if v_has_pkg then
      if not v_upgrade and exists (
        select 1 from public.booking_guest_choices c join public.payments p on p.id = c.payment_id
        where c.booking_id = v_b.id and c.person_key = v_key and p.status = 'paid'
      ) then
        raise exception 'already_paid' using errcode = 'P0001';
      end if;
      select * into v_pkg from public.partner_service_packages
      where id = (v_item->>'package_id')::uuid and partner_id = v_b.partner_id;
      if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
      -- 258: as escolhas dentro do menu (entrada, prato, sobremesa).
      v_has_courses := v_item ? 'courses';
      if v_has_courses then
        v_pick := public.menu_course_pick(v_pkg.courses, v_item->'courses');
        v_courses := v_pick->'courses';
        v_course_extra := (v_pick->>'extra')::numeric;
      else
        v_courses := '[]'::jsonb;
        v_course_extra := 0;
      end if;
    end if;

    if v_upgrade then
      select * into v_cur from public.booking_guest_choices where booking_id = v_b.id and person_key = v_key for update;
      if not found or v_cur.package_id is null then
        raise exception 'menu_not_chosen' using errcode = 'P0001';
      end if;
      if exists (select 1 from public.payments p where p.id = v_cur.upgrade_payment_id and p.status = 'paid') then
        raise exception 'already_paid' using errcode = 'P0001';
      end if;
      if v_pkg.price < v_cur.amount - coalesce(v_cur.course_extra, 0) then
        raise exception 'cheaper_menu' using errcode = '22023';
      end if;
      update public.booking_guest_choices
        set base_package_id = coalesce(base_package_id, package_id),
            package_id = v_pkg.id,
            package_snapshot = jsonb_build_object('id', v_pkg.id, 'name', v_pkg.name, 'description', v_pkg.description,
                                                  'price', v_pkg.price, 'price_unit', v_pkg.price_unit,
                                                  'includes', to_jsonb(v_pkg.includes), 'excludes', v_pkg.excludes),
            -- A diferença (menu mais caro e escolhas com preço a mais) paga-a
            -- quem troca (219, 258).
            upgrade_amount = greatest(0, v_pkg.price + v_course_extra - amount),
            upgrade_payer = case when v_pkg.price + v_course_extra > amount then auth.uid() end,
            courses = case when v_has_courses then v_courses else courses end,
            allergies = case when v_has_allergies then trim(v_item->>'allergies') else allergies end,
            updated_at = now()
      where id = v_cur.id;
      continue;
    end if;

    insert into public.booking_guest_choices (
      booking_id, profile_id, guest_id, companion_id, person_name, chosen_by, payer_id,
      package_id, package_snapshot, allergies, amount, courses, course_extra
    ) values (
      v_b.id,
      case when v_key like 'p:%' then substr(v_key, 3)::uuid else v_person.profile_id end,
      case when v_key like 'g:%' then substr(v_key, 3)::uuid end,
      case when v_key like 'c:%' then substr(v_key, 3)::uuid end,
      v_person.name,
      auth.uid(),
      public.menu_payer(v_b, v_key, v_person.owner_profile_id),
      case when v_has_pkg then v_pkg.id end,
      case when v_has_pkg then jsonb_build_object('id', v_pkg.id, 'name', v_pkg.name, 'description', v_pkg.description,
                                                  'price', v_pkg.price, 'price_unit', v_pkg.price_unit,
                                                  'includes', to_jsonb(v_pkg.includes), 'excludes', v_pkg.excludes)
           else '{}'::jsonb end,
      case when v_has_allergies then trim(v_item->>'allergies') end,
      case when v_has_pkg then v_pkg.price + v_course_extra else 0 end,
      case when v_has_pkg then v_courses else '[]'::jsonb end,
      case when v_has_pkg then v_course_extra else 0 end
    )
    on conflict (booking_id, person_key) do update
      set package_id = case when v_has_pkg then excluded.package_id else public.booking_guest_choices.package_id end,
          package_snapshot = case when v_has_pkg then excluded.package_snapshot else public.booking_guest_choices.package_snapshot end,
          amount = case when v_has_pkg then excluded.amount else public.booking_guest_choices.amount end,
          courses = case when v_has_pkg then excluded.courses else public.booking_guest_choices.courses end,
          course_extra = case when v_has_pkg then excluded.course_extra else public.booking_guest_choices.course_extra end,
          base_package_id = case when v_has_pkg then null else public.booking_guest_choices.base_package_id end,
          upgrade_amount = case when v_has_pkg then 0 else public.booking_guest_choices.upgrade_amount end,
          upgrade_payer = case when v_has_pkg then null else public.booking_guest_choices.upgrade_payer end,
          allergies = case when v_has_allergies then excluded.allergies else public.booking_guest_choices.allergies end,
          person_name = excluded.person_name,
          chosen_by = case when v_has_pkg then excluded.chosen_by else public.booking_guest_choices.chosen_by end,
          payer_id = excluded.payer_id,
          updated_at = now();
  end loop;

  -- Os meus extras: na minha linha; paga-os quem os junta (com «Pagamos
  -- nós», os organizadores juntam para a conta deles).
  if p_extra_ids is not null then
    select * into v_self_person from public.event_menu_people(v_b.wedding_id) p where p.profile_id = auth.uid() limit 1;
    v_self := coalesce(v_self_person.person_key, 'p:' || auth.uid()::text);
    if v_self_person.person_key is null and not v_org then raise exception 'forbidden' using errcode = '42501'; end if;
    if exists (
      select 1 from public.booking_guest_choices c join public.payments p on p.id = c.extras_payment_id
      where c.booking_id = v_b.id and c.person_key = v_self and p.status = 'paid'
    ) then
      raise exception 'already_paid' using errcode = 'P0001';
    end if;

    select coalesce(jsonb_agg(jsonb_build_object(
             'id', e.id, 'name', e.name, 'details', to_jsonb(e.details),
             'price', e.price, 'price_unit', e.price_unit) order by e.position, e.name), '[]'::jsonb),
           coalesce(sum(e.price), 0)
      into v_extras, v_extras_total
    from public.partner_service_extras e
    where e.partner_id = v_b.partner_id and e.id = any(p_extra_ids);

    v_extras_payer := case when v_b.payer_mode = 'organizer' and v_org then v_b.couple_id else auth.uid() end;

    insert into public.booking_guest_choices (
      booking_id, profile_id, guest_id, person_name, chosen_by, payer_id,
      extras_snapshot, extras_amount, extras_payer
    ) values (
      v_b.id,
      case when v_self like 'p:%' then substr(v_self, 3)::uuid else auth.uid() end,
      case when v_self like 'g:%' then substr(v_self, 3)::uuid end,
      v_self_person.name, auth.uid(),
      public.menu_payer(v_b, v_self, auth.uid()),
      v_extras, v_extras_total, v_extras_payer
    )
    on conflict (booking_id, person_key) do update
      set extras_snapshot = excluded.extras_snapshot,
          extras_amount = excluded.extras_amount,
          extras_payer = excluded.extras_payer,
          updated_at = now();
  end if;

  perform public.refresh_menu_payments(v_b.id);

  select * into v_payment from public.payments
  where booking_id = v_b.id and payer_id = auth.uid() and status = 'pending'
    and type::text in ('guest_share', 'final_payment')
  order by created_at desc limit 1;

  return jsonb_build_object('payment_id', v_payment.id, 'amount', coalesce(v_payment.amount, 0));
end;
$$;


grant execute on function public.choose_menus(uuid, jsonb, uuid[]) to authenticated;
grant execute on function public.menu_people(uuid) to authenticated;

create or replace function public.booking_group_picks(p_booking_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  v_b public.bookings%rowtype;
begin
  select * into v_b from public.bookings where id = p_booking_id;
  if not found then raise exception 'not_found' using errcode = 'P0002'; end if;
  if not public.is_event_member(v_b.wedding_id) then raise exception 'forbidden' using errcode = '42501'; end if;

  return jsonb_build_object(
    'extras', coalesce((
      select jsonb_agg(jsonb_build_object('extra_id', t.k, 'count', t.n, 'names', to_jsonb(t.names[1:3])) order by t.n desc)
      from (
        select x->>'id' as k, count(*) as n,
               array_agg(split_part(btrim(coalesce(nullif(c.person_name, ''), 'Alguém')), ' ', 1) order by c.updated_at) as names
        from public.booking_guest_choices c
        cross join lateral jsonb_array_elements(coalesce(c.extras_snapshot, '[]'::jsonb)) x
        where c.booking_id = v_b.id and x ? 'id'
        group by x->>'id'
      ) t
    ), '[]'::jsonb),
    'courses', coalesce((
      select jsonb_agg(jsonb_build_object('package_id', t.p, 'course', t.c, 'option', t.o, 'count', t.n,
                                          'names', to_jsonb(t.names[1:3])) order by t.n desc)
      from (
        select c.package_id as p, x->>'course' as c, x->>'option' as o, count(*) as n,
               array_agg(split_part(btrim(coalesce(nullif(c.person_name, ''), 'Alguém')), ' ', 1) order by c.updated_at) as names
        from public.booking_guest_choices c
        cross join lateral jsonb_array_elements(coalesce(c.courses, '[]'::jsonb)) x
        where c.booking_id = v_b.id and c.package_id is not null
        group by c.package_id, x->>'course', x->>'option'
      ) t
    ), '[]'::jsonb)
  );
end;
$$;

revoke execute on function public.booking_group_picks(uuid) from public, anon;
grant execute on function public.booking_group_picks(uuid) to authenticated;

create table if not exists public.applied_migrations (id text primary key, applied_at timestamptz not null default now());
insert into public.applied_migrations (id) values ('258') on conflict do nothing;

commit;
