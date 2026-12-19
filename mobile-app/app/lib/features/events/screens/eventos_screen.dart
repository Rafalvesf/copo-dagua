import 'dart:ui' as ui;

import '../../../shared/widgets/first_run_tour.dart' show TourAnchor;
import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:copo_dagua_app/shared/utils_clipboard.dart';
import 'package:flutter/material.dart';
import '../widgets/event_actions_sheet.dart';
import '../../../shared/widgets/alert_outline.dart';
import '../../../shared/text_case.dart';
import 'package:copo_dagua_app/shared/widgets/partner_notification_bell.dart';
import '../../../shared/widgets/snap_carousel.dart';
import '../../../shared/widgets/dense_card.dart';
import '../../../core/events/event_people.dart';
import '../../../shared/widgets/attendees_line.dart';
import '../../../shared/widgets/photo_card.dart' show CardsDivider, PhotoCard;
import '../../partners/widgets/partner_cards.dart' show InfoTag;
import '../../../core/tasks/task_models.dart' show taskPriorityWeight, taskPriorityFromDb;
import 'package:copo_dagua_app/features/events/screens/tickets_screens.dart';
import '../../../shared/widgets/search_pill.dart';
import '../../../shared/public_link.dart';
import 'package:share_plus/share_plus.dart';
import 'package:flutter/services.dart';
import 'package:copo_dagua_app/features/messages/team_messages.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/auth/auth_controller.dart';
import '../../../core/events/events_providers.dart';
import '../../../core/events/external_events.dart';
import 'external_event_screen.dart' show ExternalEventPhoto, externalEventPrice;
import '../../../core/home/home_providers.dart' show coupleBookingsProvider, pendingProposalsProvider;
import '../../../core/guest_home/event_tables.dart' show EventTable, myEventTablesProvider;
import '../../../core/guest_home/guest_home_providers.dart';
import '../../../core/models/models.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/event/date_format_pt.dart';
import '../../../core/event/event_controller.dart';
import '../../../core/event/organizers.dart';
import '../../../core/supabase/supabase_config.dart';
import '../../../shared/widgets/floating_bottom_nav.dart';
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/page_header.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/v2_kit.dart';
import '../../../shared/widgets/page_kit.dart' show KitTag;
import '../../../shared/widgets/line_tabs.dart' show BigTitle, LineTab, LineTabs;
import '../../../shared/widgets/section_frame.dart' show FrameEmpty;
import '../../../shared/widgets/page_hero_card.dart';
import '../../../shared/widgets/sponsored_ads.dart';
import '../../../shared/widgets/see_more.dart';
import '../../../core/creator/app_cards.dart';
import '../../../core/creator/creator_bridge.dart';
import '../../../shared/widgets/estrela.dart' show Estrela;
import '../../../core/events/tickets.dart' show BoughtTicket, myBoughtTicketsProvider;
import '../../../core/events/interests.dart';
import '../widgets/interest_row.dart';
import '../../guest_home/screens/guest_mode_screen.dart' show showGuestModeSheet;
import 'package:copo_dagua_app/shared/widgets/sized_network_image.dart';
import 'package:copo_dagua_app/shared/widgets/island_sheet.dart';
import 'package:copo_dagua_app/shared/widgets/skeleton.dart';
import 'package:copo_dagua_app/shared/widgets/press_scale.dart';
import 'package:copo_dagua_app/core/riverpod_cache.dart';
import 'package:copo_dagua_app/core/event/recent_events.dart';
import '../../../core/page_transitions.dart' show ExpandOrigin;
import '../../../shared/leave.dart';

/// Separador "Eventos" (pedido 2026-11): os eventos da conta — o que
/// organizo e aqueles a que já tenho acesso — e os eventos públicos
/// ("Aberto a todos", migração 141), onde qualquer utilizador entra.
class EventosScreen extends ConsumerStatefulWidget {
  /// 1 = abrir em "Os meus eventos" (vindo do modo convidado).
  final int? initialTab;

  /// «Meus eventos» (pedido 2026-11-27, prancheta «Meus eventos»): o QR em
  /// cima, os convites e os carrosséis «Organizas» / «Convidado». Sem isto
  /// é o «Explorar» (só os eventos para descobrir, prancheta «Explorar · A»).
  final bool mine;
  const EventosScreen({super.key, this.initialTab, this.mine = false});

  @override
  ConsumerState<EventosScreen> createState() => _EventosScreenState();
}

/// Dois separadores (pedido 2026-11): "Descobrir" com os eventos
/// públicos em cartaz (ao estilo da Shotgun) e "Os meus" com os eventos
/// que organizo e aqueles a que já tenho acesso.
class _EventosScreenState extends ConsumerState<EventosScreen> {
  /// Abas de «Meus eventos» (pedido 2026-12-07, proposta B): A seguir,
  /// Organizo, Convidado e Passados (os bilhetes são o QR da Entrada).
  int _mineTab = 0;

  /// Quantos se mostram em cada aba de «Meus eventos» (15 de cada vez).
  final Map<int, int> _mineShown = {};

  /// Quantos de «Hoje» se mostram no Explorar (15 de cada vez).
  int _todayShown = kVerticalPage;
  // Descobrir: procurar por nome ou zona e filtrar por data (2026-11).
  final _search = TextEditingController();
  _When _when = _When.any;

  /// «Pago» ou «Grátis» (pedido 2026-11-25); nulo = os dois.
  String? _price;

  /// Zona e tipo escolhidos nos filtros do Explorar (pedido 2026-11-30);
  /// nulo = todos.
  String? _zone;
  String? _kind;

  @override
  void initState() {
    super.initState();
    _search.addListener(() => setState(() {}));
  }

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  /// Popup de um filtro do Explorar: «Todas…» em cima e uma linha por
  /// opção; a escolhida com o visto verde.
  Future<void> _pick(String title, String all, List<String> options, String? current, ValueChanged<String?> onPick) async {
    final picked = await showIslandSheet<(String?,)>(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => ConstrainedBox(
        constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(ctx).height * 0.7),
        child: ListView(
          shrinkWrap: true,
          padding: const EdgeInsets.fromLTRB(20, 8, 20, 20),
          children: [
            Text(title, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            const SizedBox(height: 8),
            for (final (i, o) in [null, ...options].indexed)
              SnappyTap(
                onTap: () => Navigator.of(ctx).pop((o,)),
                child: Container(
                  height: 52,
                  decoration: BoxDecoration(
                    border: i == 0 ? null : const Border(top: BorderSide(color: AppTheme.line)),
                  ),
                  child: Row(children: [
                    Expanded(
                      child: Text(o ?? all,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                    ),
                    if (o == current) Icon(Hi.checkCircle, size: 22, color: AppTheme.accentOliveDark),
                  ]),
                ),
              ),
          ],
        ),
      ),
    );
    if (picked != null) onPick(picked.$1);
  }

  bool _matches(PublicEvent e) {
    if (_zone != null && ![e.location ?? '', e.venue ?? '', e.place ?? ''].join(' ').toLowerCase().contains(_zone!.toLowerCase())) return false;
    if (_kind != null && e.eventType.label != _kind) return false;
    if (_price == 'free' && e.isPaid) return false;
    if (_price == 'paid' && !e.isPaid) return false;
    final q = _search.text.trim().toLowerCase();
    if (q.isNotEmpty) {
      final hay = [e.displayNames, e.venue ?? '', e.location ?? '', e.eventType.label].join(' ').toLowerCase();
      if (!q.split(RegExp(r'\s+')).every(hay.contains)) return false;
    }
    final d = e.date;
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    switch (_when) {
      case _When.any:
        return true;
      case _When.today:
        return d != null && d.year == today.year && d.month == today.month && d.day == today.day;
      case _When.month:
        return d != null && d.year == now.year && d.month == now.month && !d.isBefore(today);
    }
  }


  /// Eventos reais (migração 222): os mesmos filtros do Descobrir. Um
  /// evento de vários dias conta enquanto não acabar.
  bool _matchesReal(ExternalEvent e) {
    if (_zone != null && e.city != _zone && e.district != _zone) return false;
    if (_kind != null && e.categoryLabel != _kind) return false;
    if (_price == 'free' && !e.isFree) return false;
    if (_price == 'paid' && e.isFree) return false;
    final q = _search.text.trim().toLowerCase();
    if (q.isNotEmpty) {
      final hay = [e.title, e.venue ?? '', e.city, e.district ?? '', e.categoryLabel].join(' ').toLowerCase();
      if (!q.split(RegExp(r'\s+')).every(hay.contains)) return false;
    }
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final from = e.startsOn.isBefore(today) ? today : e.startsOn;
    final to = e.lastDay;
    bool overlaps(DateTime a, DateTime b) => !to.isBefore(a) && !from.isAfter(b);
    switch (_when) {
      case _When.any:
        return true;
      case _When.today:
        return overlaps(today, today);
      case _When.month:
        return overlaps(today, DateTime(now.year, now.month + 1, 0));
    }
  }

  Future<void> _refresh() async {
    ref.invalidate(externalEventsProvider);
    ref.invalidate(guestEventsProvider);
    ref.invalidate(publicEventsProvider);
    ref.invalidate(_pendingInvitesProvider);
    ref.invalidate(myOrganizerInvitesProvider);
    ref.invalidate(_orgSummaryProvider);
    ref.invalidate(_guestStepsProvider);
    await ref.read(publicEventsProvider.future);
  }

  @override
  Widget build(BuildContext context) {
    final role = ref.watch(authControllerProvider.select((s) => s.profile?.role));
    final mine = widget.mine;
    // Já não há contas só de convidado (2026-11-11): organizadores e
    // convidados são a mesma conta, com a mesma barra de baixo.
    final organizer = role != UserRole.partner;
    final eventState = ref.watch(eventControllerProvider);
    final myEvents = organizer ? eventState.events : const <Event>[];
    final activeId = eventState.event?.id;
    final invited = ref.watch(guestEventsProvider).value ?? const <GuestEvent>[];
    final publicAsync = ref.watch(publicEventsProvider);
    final joinedIds = invited.map((w) => w.eventId).toSet();
    final allPublic = (publicAsync.value ?? const <PublicEvent>[])
        .where((e) => !joinedIds.contains(e.eventId))
        .toList();
    final publicEvents = allPublic.where(_matches).toList();
    // Eventos reais em Portugal continental (pedido 2026-11-23), os grátis
    // primeiro em cada dia.
    final realEvents = (ref.watch(externalEventsProvider).value ?? const <ExternalEvent>[]).where(_matchesReal).toList()
      ..sort((a, b) {
        final c = a.startsOn.compareTo(b.startsOn);
        return c != 0 ? c : (a.isFree == b.isFree ? 0 : (a.isFree ? -1 : 1));
      });
    final filtering = _search.text.trim().isNotEmpty || _when != _When.any || _price != null || _zone != null || _kind != null;
    // Opções dos filtros «Zona» e «Por tipo» (dos eventos que há).
    final allReal = ref.watch(externalEventsProvider).value ?? const <ExternalEvent>[];
    final zones = <String>{
      for (final e in allReal) e.city,
      for (final e in allPublic) if ((e.location ?? '').trim().isNotEmpty) e.location!.trim(),
    }.toList()
      ..sort();
    final hasMine = myEvents.isNotEmpty || invited.isNotEmpty;

    // Os meus eventos por data: os próximos primeiro, os passados no fim.
    final today = DateTime.now();
    final day0 = DateTime(today.year, today.month, today.day);
    int byDate(DateTime? a, DateTime? b) {
      final pa = a == null || a.isBefore(day0), pb = b == null || b.isBefore(day0);
      if (pa != pb) return pa ? 1 : -1;
      if (a == null || b == null) return 0;
      return pa ? b.compareTo(a) : a.compareTo(b);
    }
    final own = [...myEvents]..sort((a, b) => compareRecent(a.id, b.id, () => byDate(a.eventDate, b.eventDate)));
    final guest = [...invited]..sort((a, b) => compareRecent(a.eventId, b.eventId, () => byDate(a.eventDate, b.eventDate)));

    // Uma só página (pedido 2026-11-10): criar / código, os meus eventos
    // e "Descobrir" — nunca vazia, mesmo numa conta nova.
    // Convites por responder (a pessoa está ligada a um convidado deste
    // evento e ainda não disse se vai) — 2026-11-11.
    final pendingIds = ref.watch(_pendingInvitesProvider).value ?? const <String>{};
    final pending = [for (final w in guest) if (pendingIds.contains(w.eventId)) w];
    // Convites para co-organizar, dirigidos a mim e por responder (migração
    // 202) — aparecem aqui, como os convites de convidado.
    final orgInvites = ref.watch(myOrganizerInvitesProvider).value ?? const <OrganizerInvite>[];


    // Eventos com bilhete comprado (pedido 2026-12-07): a etiqueta diz
    // «Bilhete» em vez de «Convidado»; o bilhete em si é o QR da Entrada.
    final ticketed = {
      for (final t in ref.watch(myBoughtTicketsProvider).value ?? const <BoughtTicket>[])
        if (t.status == 'paid') t.eventId,
    };
    String guestRole(String id) => ticketed.contains(id) ? 'Bilhete' : 'Convidado';
    bool past(DateTime? d) => d != null && DateTime(d.year, d.month, d.day).isBefore(day0);
    int asc(DateTime? a, DateTime? b) => a == null ? (b == null ? 0 : 1) : (b == null ? -1 : a.compareTo(b));
    final ownNext = [for (final e in own) if (!past(e.eventDate)) e];
    final guestNext = [for (final e in guest) if (!past(e.eventDate)) e];
    // «A seguir» (pedido 2026-12-19): sempre os 2 mais próximos, os que
    // organizo e os de convidado juntos, em cartões completos. Sem a caixa
    // verde.
    final upcomingCards = <(DateTime?, Widget)>[
      for (final e in ownNext) (e.eventDate, _MyEventCard(event: e, active: e.id == activeId, role: 'Organizas')),
      for (final e in guestNext) (e.eventDate, _InvitedEventCard(event: e, role: guestRole(e.eventId))),
    ]..sort((a, b) => asc(a.$1, b.$1));
    final nextCards = [for (final c in upcomingCards.take(2)) c.$2];
    // Passados (pedido 2026-12-19): em linhas, como no Convidado.
    final pastLines = <(DateTime?, Widget)>[
      for (final e in own) if (past(e.eventDate)) (e.eventDate, _MyEventLine(event: e, role: 'Organizaste')),
      for (final e in guest) if (past(e.eventDate)) (e.eventDate, _InvitedEventLine(event: e, role: ticketed.contains(e.eventId) ? 'Bilhete' : 'Foste convidado', past: true)),
    ]..sort((a, b) => asc(b.$1, a.$1));
    // 15 de cada vez em cada aba, com «Ver mais» (pedido 2026-12-19).
    final cap = _mineShown[_mineTab] ?? kVerticalPage;
    Widget? more(int total) => total > cap
        ? SeeMoreButton(onTap: () => setState(() => _mineShown[_mineTab] = cap + kVerticalPage))
        : null;
    List<Widget> stack(List<Widget> cards) => [
          for (final (i, c) in cards.take(cap).indexed) ...[
            if (i > 0) const SizedBox(height: 24),
            _Pad(c),
          ],
          ?more(cards.length),
        ];
    // Linhas com a linha fina entre elas.
    List<Widget> lines(List<Widget> rows) => [
          _Pad(Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            for (final (i, r) in rows.take(cap).indexed) ...[
              if (i > 0) const Divider(height: 1, thickness: 1, color: AppTheme.line),
              r,
            ],
          ])),
          ?more(rows.length),
        ];
    Widget empty(String title, String text) => _Pad(Padding(
          padding: const EdgeInsets.only(top: 24),
          child: FrameEmpty(title: title, text: text),
        ));

    final mineContent = <Widget>[
      if (pending.isNotEmpty) _Pad(_InviteNotice(event: pending.first, more: pending.length - 1)),
      for (final inv in orgInvites) _Pad(_OrganizerInviteNotice(invite: inv)),
      // Abas (pedido 2026-12-07, proposta B «Abas e cartões largos»).
      LineTabs(
        tabs: [
          LineTab('A seguir', count: nextCards.length),
          LineTab('Organizo', count: ownNext.length),
          LineTab('Convidado', count: guestNext.length),
          const LineTab('Passados'),
        ],
        selected: _mineTab,
        onSelect: (i) => setState(() => _mineTab = i),
      ),
      const SizedBox(height: 16),
      ...switch (_mineTab) {
        0 => nextCards.isNotEmpty
            ? stack(nextCards)
            : [
                    _RowLabel('Criar um evento'),
                    const _Pad(_CelebrateCard()),
                    const SizedBox(height: 12),
                    const _Pad(_InviteTile()),
                  ],
        1 => ownNext.isEmpty
            ? [
                empty('Ainda não organizas nenhum evento', 'Toca no «+» em cima para criar o teu.'),
              ]
            : stack([for (final e in ownNext) _MyEventCard(event: e, active: e.id == activeId, role: 'Organizas')]),
        // Convidado em linhas (pedido 2026-12-19): menos detalhe que o cartão.
        2 => guestNext.isEmpty
            ? [
                empty('Ainda não és convidado', 'Os eventos para onde te convidam aparecem aqui.'),
                const SizedBox(height: 16),
                const _Pad(_InviteTile()),
              ]
            : lines([for (final e in guestNext) _InvitedEventLine(event: e, role: guestRole(e.eventId))]),
        _ => pastLines.isEmpty
            ? [empty('Ainda sem eventos passados', 'Os eventos que já aconteceram ficam aqui, com as fotos.')]
            : lines([for (final c in pastLines) c.$2]),
      },
      const SizedBox(height: 16),
    ];

    // Explorar (mockup 2026-11-30, à maneira do Shotgun): a localização e
    // a saudação, a pesquisa cinzenta, «PARA TI» num carrossel de cartões
    // quadrados e «HOJE» com os cartões grandes. Eventos da À Nossa! e
    // eventos reais juntos, por data.
    final items = <_ExploreItem>[
      for (final e in publicEvents) _ExploreItem.public(e),
      for (final e in realEvents) _ExploreItem.real(e),
    ]..sort((a, b) => a.day.compareTo(b.day));
    final day0Explore = DateTime(today.year, today.month, today.day);
    final todays = [for (final i in items) if (!i.day.isAfter(day0Explore)) i];
    final forYou = [for (final i in items) if (i.day.isAfter(day0Explore)) i];
    final loading = publicAsync.isLoading && publicAsync.value == null;
    // Publicidade (pedido 2026-12-19, 260): C no 3.º cartão de «Para ti» e
    // B entre «Para ti» e «Hoje» (sem «Para ti», depois de «Hoje»). Não
    // aparece a filtrar nem a procurar.
    final searching = _search.text.trim().isNotEmpty || _when != _When.any || _price != null || _kind != null;
    final ads = mine || searching ? const <AppCard>[] : (ref.watch(pageAdsProvider('explorar')).value ?? const <AppCard>[]);
    final adC = forYou.isEmpty ? null : pickCarouselAd(ads, 'explorar.para_ti', _zone);
    final adB = pickBannerAd(ads, 'explorar.meio', _zone);
    // A feita no admin (Modo criador): fica no lugar da caixa verde automática.
    final topCard = pickTopCard(ads, 'explorar.topo', _zone);
    final forYouCards = <Widget>[for (final it in forYou) _SquareEventCard(item: it)];
    // No Modo criador do admin o lugar vê-se mesmo vazio (tracejado).
    if (adC != null || (creatorMode && forYouCards.isNotEmpty)) {
      forYouCards.insert(
        forYouCards.length < 2 ? forYouCards.length : 2,
        CreatorSlot(
          anchor: 'explorar.para_ti',
          label: 'Cartão (C)',
          cardId: adC?.id,
          emptyHeight: 150,
          emptyWidth: 150,
          child: adC == null ? null : SponsoredSquareCard(card: adC),
        ),
      );
    }
    // No máximo 5 no carrossel (pedido 2026-12-19); com mais, o último é
    // «Ver mais», que abre «Para ti» todo.
    if (forYouCards.length > kCarouselMax) {
      forYouCards
        ..removeRange(kCarouselMax, forYouCards.length)
        ..add(SeeMoreTile(
          width: 150,
          height: 150,
          onTap: () => openSeeAll(
            context,
            title: 'Para ti',
            count: forYou.length,
            itemBuilder: (_, k) => _WideEventCard(item: forYou[k]),
          ),
        ));
    }
    Widget? banner(double top) => adB == null && !creatorMode
        ? null
        : adB == null
            ? Padding(
                padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, top, AppTheme.screenMargin, 0),
                child: const CreatorSlot(anchor: 'explorar.meio', label: 'Foto grande (B)', emptyHeight: 120),
              )
            : CreatorSlot(
                anchor: 'explorar.meio',
                label: 'Foto grande (B)',
                cardId: adB.id,
                child: SponsoredBanner(
                  card: adB,
                  padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, top, AppTheme.screenMargin, 0),
                ),
              );
    final content = mine ? mineContent : <Widget>[
      Padding(
        padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 0, AppTheme.screenMargin, 0),
        child: Row(children: [
          Flexible(
            child: SnappyTap(
              onTap: () => _pick('Zona', 'Todas as zonas', zones, _zone, (v) => setState(() => _zone = v)),
              semanticLabel: 'Escolher a zona',
              child: SizedBox(
                height: 44,
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  const Icon(Hi.mapPin, size: 18, color: AppTheme.ink),
                  const SizedBox(width: 6),
                  Flexible(
                    child: Text(_zone ?? 'Todas as zonas',
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                  ),
                ]),
              ),
            ),
          ),
        ]),
      ),
      Padding(
        padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 12, AppTheme.screenMargin, 0),
        child: Text(_greeting(ref.watch(authControllerProvider.select((s) => s.profile?.fullName))),
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontSize: 22, height: 1.2, fontWeight: FontWeight.w700, color: AppTheme.ink)),
      ),
      Padding(
        padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 14, AppTheme.screenMargin, 0),
        child: SearchPill(controller: _search, hint: 'Procurar por nome ou zona'),
      ),
      // Caixa de destaque do Explorar (pedido 2026-12-14): quem ainda não
      // organiza nada que venha aí é convidado a criar um evento.
      if ((topCard != null || creatorMode) && !filtering)
        Padding(
          padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
          child: CreatorSlot(
            anchor: 'explorar.topo',
            label: 'Caixa verde (A)',
            cardId: topCard?.id,
            child: topCard == null ? null : CreatorHeroCard(card: topCard),
          ),
        )
      else if (organizer && ownNext.isEmpty && !filtering)
        Padding(
          padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
          child: HeroGreenCard(
            kicker: 'Planeia com amigos',
            title: 'Vais sair este fim de semana?',
            cta: 'Criar um evento',
            reaction: Estrela.feliz,
            onTap: () => context.push('/novo-evento'),
          ),
        ),
      if (loading)
        const Padding(padding: EdgeInsets.only(top: 24), child: SkeletonPhotoCardList(count: 2, cardHeight: null))
      else if (items.isEmpty)
        Padding(
          padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 24, AppTheme.screenMargin, 0),
          child: _EmptyNote(filtering
              ? 'Nenhum evento com estes filtros.'
              : 'Ainda não há eventos abertos. Cria o teu e abre-o a todos: aparece aqui para quem procura.'),
        )
      else ...[
        if (forYou.isNotEmpty) ...[
          const Padding(
            padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, 26, AppTheme.screenMargin, 14),
            child: BigTitle('Para ti', size: 30),
          ),
          SizedBox(
            height: 292,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              physics: const BouncingScrollPhysics(),
              padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
              itemCount: forYouCards.length,
              separatorBuilder: (_, _) => const SizedBox(width: 12),
              itemBuilder: (context, i) => forYouCards[i],
            ),
          ),
          ?banner(20),
        ],
        Padding(
          padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
          child: Container(height: 2, color: AppTheme.sectionLine),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 20, AppTheme.screenMargin - 10, 14),
          child: Row(children: [
            const Expanded(child: BigTitle('Hoje', size: 30)),
            V2RoundButton(
              icon: Hi.calendar,
              tooltip: 'Escolher o dia',
              onTap: () => _pick('Quando', 'Qualquer dia', [_When.today.label, _When.month.label],
                  _when == _When.any ? null : _when.label,
                  (v) => setState(() => _when = _When.values.firstWhere((w) => w.label == v, orElse: () => _When.any))),
            ),
          ]),
        ),
        if (todays.isEmpty)
          const Padding(
            padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, 0, AppTheme.screenMargin, 0),
            child: Text('Hoje não há eventos por aqui. Vê os que vêm aí em «Para ti».',
                style: TextStyle(fontSize: 14, color: AppTheme.inkMuted)),
          )
        else
        ...[
          // 15 de cada vez, com «Ver mais» (pedido 2026-12-19).
          for (final (i, it) in todays.take(_todayShown).indexed)
            Padding(
              padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, i == 0 ? 0 : 22, AppTheme.screenMargin, 0),
              child: _WideEventCard(item: it),
            ),
          if (todays.length > _todayShown) SeeMoreButton(onTap: () => setState(() => _todayShown += kVerticalPage)),
        ],
        if (forYou.isEmpty) ?banner(24),
        const SizedBox(height: 24),
      ],
    ];

    return GradientScaffold(
      background: AppBackground.subtle,
      body: Stack(
        children: [
          SafeArea(top: false, 
            bottom: false,
            child: RefreshIndicator(
              onRefresh: _refresh,
              child: ListView(
                padding: ( const EdgeInsets.fromLTRB(0, 0, 0, 150)).add(EdgeInsets.only(top: MediaQuery.paddingOf(context).top)),
                children: [
                  // Sem título nas páginas da navbar (pedido 2026-11-30). Em
                  // «Meus eventos»: o QR e o sino à esquerda, o carrinho (as
                  // reservas) à direita; o sino só existe aqui.
                  if (mine)
                    Padding(
                      padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 12, AppTheme.screenMargin, 0),
                      child: Row(children: [
                        V2RoundButton(icon: Hi.qrCode, tooltip: 'O meu código', onTap: () => context.push('/entrada')),
                        const SizedBox(width: 10),
                        const TourAnchor(id: 'bell', child: PartnerNotificationBell()),
                        const Spacer(),
                        if (organizer) ...[
                          V2RoundButton(icon: Hi.shoppingBag, tooltip: 'Reservas', onTap: () => context.push('/bookings')),
                          const SizedBox(width: 10),
                          V2RoundButton(icon: Hi.plus, tooltip: 'Criar um evento', onTap: () => context.push('/novo-evento')),
                        ],
                      ]),
                    )
                  else
                    const SizedBox(height: 12),
                  const SizedBox(height: 14),
                  const TeamBannerCard(),
                  // Quem não tem Chat vê aqui a conversa com a equipa.
                  ...content,
                ],
              ),
            ),
          ),
          Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            child: FloatingBottomNav(current: mine ? AppTab.mine : AppTab.events),
          ),
        ],
      ),
    );
  }
}

class _Pad extends StatelessWidget {
  final Widget child;
  const _Pad(this.child);

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 0, AppTheme.screenMargin, 10),
        child: child,
      );
}

class _EmptyNote extends StatelessWidget {
  final String text;
  const _EmptyNote(this.text);

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.all(16),
        decoration: softCard(),
        child: Text(text, style: const TextStyle(fontSize: 13, height: 1.4, color: AppTheme.inkMuted)),
      );
}

IconData _typeIcon(EventType t) => switch (t) {
      EventType.wedding => Hi.heartOutline,
      EventType.birthday => Hi.cake,
      EventType.baptism => Hi.sparkles,
      _ => Hi.sparkles,
    };

class _PublicEventCard extends ConsumerStatefulWidget {
  final PublicEvent event;
  const _PublicEventCard({required this.event});

  @override
  ConsumerState<_PublicEventCard> createState() => _PublicEventCardState();
}

class _PublicEventCardState extends ConsumerState<_PublicEventCard> {
  bool _busy = false;

  Future<void> _join() async {
    setState(() => _busy = true);
    try {
      await joinOrOpenPublicEvent(context, ref, widget.event);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final e = widget.event;
    return _PosterCard(event: e, busy: _busy, onTap: _busy ? null : _join);
  }
}

/// Evento aberto em "Descobrir" (cartões densos, 2026-11-11): foto mais
/// baixa com a data e o preço por cima; por baixo, nome, quando e onde,
/// tipo, quantos vão e "Ver".
class _PosterCard extends StatelessWidget {
  final PublicEvent event;
  final bool busy;
  final VoidCallback? onTap;
  const _PosterCard({required this.event, required this.busy, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final e = event;
    final date = e.date;
    final when = date == null
        ? null
        : '${_weekdaysShort[date.weekday - 1]} ${date.day} ${_monthsShort[date.month - 1]}${e.time?.isNotEmpty == true ? ', ${e.time}' : ''}';
    final price = e.isPaid ? e.priceLabel.replaceAll(' por pessoa', '') : 'Grátis';
    // Cartão com foto (DESIGN.md §4, 2026-11-22): sem caixa nem sombra.
    return PhotoCard(
      onTap: onTap ?? () {},
      photo: e.coverPhotoUrl == null
          ? _PosterPlaceholder(type: e.eventType, seed: e.eventId.hashCode)
          : SizedNetworkImage(e.coverPhotoUrl!, fit: BoxFit.cover),
      leftTag: InfoTag(e.mine ? 'O teu evento' : (e.joined ? 'Vais' : e.eventType.label), green: e.mine || e.joined, onPhoto: true),
      rightTag: date == null ? null : PhotoPill('${date.day} ${_monthsShort[date.month - 1]}'),
      photoAction: busy
          ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
          : null,
      avatar: _HostAvatar(eventId: e.eventId, fallbackName: e.displayNames),
      title: capFirst(e.displayNames),
      // Partilhar o evento por link (2026-11).
      titleAction: SnappyTap(
        onTap: () => sharePublicEvent(context, e),
        semanticLabel: 'Partilhar',
        child: const SizedBox(width: 32, height: 32, child: Icon(Hi.share, size: 20, color: AppTheme.ink)),
      ),
      meta: [
        ?when,
        [
          ?e.place,
          if (e.venue?.isNotEmpty == true && e.location?.isNotEmpty == true) e.location!,
        ].join(', '),
      ],
      // Quem confirmou (mockup «Quem vai nos eventos», D, 2026-11-22).
      footerLeft: _Attendees(
        eventId: e.eventId,
        total: e.goingCount,
        // Limite (migração 182): poucos lugares ou esgotado.
        suffix: e.isFull ? 'esgotado' : ((e.spotsLeft ?? 99) <= 10 ? 'restam ${e.spotsLeft}' : null),
      ),
      footerRight: PriceBox('ENTRADA', price, outlined: true),
    );
  }
}

/// Sem foto de capa: fundo de cor com o símbolo do tipo de evento.
class _PosterPlaceholder extends StatelessWidget {
  final EventType type;
  final int seed;
  const _PosterPlaceholder({required this.type, required this.seed});

  @override
  Widget build(BuildContext context) {
    // Cinzento escuro liso com o símbolo a branco (2026-11-23): os degradês
    // claros deixavam o ícone branco quase invisível.
    return ColoredBox(
      color: const Color(0xFF3A3733),
      child: Center(child: Icon(_typeIcon(type), size: 72, color: Colors.white)),
    );
  }
}

/// Título de grupo em maiúsculas por cima de cada linha de «Os meus
/// eventos» («ORGANIZAS · 2», «CONVIDADO · 3»).
class _RowLabel extends StatelessWidget {
  final String text;
  final int? count;
  const _RowLabel(this.text, [this.count]);

  @override
  Widget build(BuildContext context) => Padding(
        // Título grosso 22, sem número (mockup «Meus eventos», 2026-11-30).
        padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 10, AppTheme.screenMargin, 14),
        child: BigTitle(text),
      );
}

/// Linha de secção (2 px `#CFCFCF`) entre os eventos e «Criar um evento».
class _SectionRule extends StatelessWidget {
  const _SectionRule();

  @override
  Widget build(BuildContext context) => Container(
        height: 2,
        margin: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 4, AppTheme.screenMargin, 16),
        color: AppTheme.sectionLine,
      );
}

/// "O que vamos celebrar?" (mockup 2026-11-11): cartão verde com
/// Casamento, Aniversário e Outro; cada um abre a criação já com o tipo.
/// «CRIAR UM EVENTO» (mockup «Meus eventos», 2026-11-30): três mosaicos
/// brancos com a linha preta 1,5, ícone 24 + nome 12 negrito ao centro.
class _CelebrateCard extends StatelessWidget {
  const _CelebrateCard();

  Widget _tile(BuildContext context, IconData icon, String label, EventType type) => Expanded(
        child: SnappyTap(
          onTap: () => context.push('/novo-evento?tipo=${type.name}'),
          child: Container(
            height: 82,
            decoration: ShapeDecoration(
              color: Colors.white,
              shape: RoundedSuperellipseBorder(
                borderRadius: BorderRadius.circular(22),
                side: const BorderSide(color: AppTheme.ink, width: 1.5),
              ),
            ),
            child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
              Icon(icon, size: 24, color: AppTheme.ink),
              const SizedBox(height: 6),
              Text(label, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            ]),
          ),
        ),
      );

  @override
  Widget build(BuildContext context) => Row(children: [
        _tile(context, Hi.heart, 'Casamento', EventType.wedding),
        const SizedBox(width: 10),
        _tile(context, Hi.cake, 'Aniversário', EventType.birthday),
        const SizedBox(width: 10),
        _tile(context, Hi.plus, 'Outro', EventType.other),
      ]);
}

/// «Bom dia / Boa tarde / Boa noite, Nome» no topo do Explorar (pedido
/// 2026-11-30); sem emoji (§8).
String _greeting(String? fullName) {
  final first = (fullName ?? '').trim().split(RegExp(r'\s+')).first;
  return first.isEmpty ? 'O que vamos festejar?' : '$first, o que vamos festejar?';
}

const _weekdaysShort = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const _monthsShort = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

class _InviteTile extends StatelessWidget {
  const _InviteTile();

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: () => showGuestModeSheet(context),
        child: Container(
          height: 72,
          padding: const EdgeInsets.symmetric(horizontal: 14),
          decoration: ShapeDecoration(
            color: Colors.white,
            shape: RoundedSuperellipseBorder(
              borderRadius: BorderRadius.circular(22),
              side: const BorderSide(color: AppTheme.ink, width: 1.5),
            ),
          ),
          child: Row(children: [
            Container(
              width: 44,
              height: 44,
              alignment: Alignment.center,
              child: const Icon(Hi.qrCode, size: 24, color: AppTheme.ink),
            ),
            const SizedBox(width: 12),
            const Expanded(
              child: Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('Recebeste um convite?', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                Text('Entra com o código ou o link', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.inkMuted)),
              ]),
            ),
            const Icon(Hi.chevronRight, size: 16, color: AppTheme.inkMuted),
          ]),
        ),
      );
}




/// Foto do evento (ou o símbolo do tipo, sem foto) para o [PhotoCard].
Widget _coverImage(String id, EventType type, String? photo) => photo != null
    ? SizedNetworkImage(photo, fit: BoxFit.cover)
    // Sem foto: cinzento escuro com o símbolo do tipo a branco (mockup
    // «Perfis com contraste», 2026-11-23) — antes, bege claro.
    : Container(
        color: const Color(0xFF3A3733),
        alignment: Alignment.center,
        child: Icon(_typeIcon(type), size: 56, color: Colors.white),
      );

/// Etiqueta do cartão de «Meus eventos» (mockup 2026-11-30): quanto falta
/// («Faltam 40 dias», «Hoje», «Amanhã») ou, já passado, o dia.
Widget? _whenTag(DateTime? d, {bool countdown = true}) {
  if (d == null) return null;
  final now = DateTime.now();
  final n = DateTime(d.year, d.month, d.day).difference(DateTime(now.year, now.month, now.day)).inDays;
  final day = '${_weekdaysShort[d.weekday - 1]} ${d.day} ${_monthsShort[d.month - 1]}';
  return PhotoPill(switch (n) {
    0 => 'Hoje',
    1 => 'Amanhã',
    > 1 when countdown => 'Faltam $n dias',
    _ => day,
  });
}

/// O dia e o papel («Organizas» / «Convidado») lado a lado na foto
/// (proposta B de «Meus eventos», 2026-12-07).
Widget? _tags(Widget? when, String? role) {
  if (role == null) return when;
  return Row(mainAxisSize: MainAxisSize.min, children: [
    ?when,
    if (when != null) const SizedBox(width: 6),
    PhotoPill(role),
  ]);
}

/// Por baixo do cartão: quem vai e, com coisas por fazer, a linha fina e
/// a tarefa com o botão (mockup «Meus eventos», 2026-11-30).
Widget _cardBelow(Widget attendees, Widget? task) => Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      attendees,
      if (task != null) ...[
        const SizedBox(height: 10),
        const Divider(height: 1, thickness: 1, color: AppTheme.line),
        const SizedBox(height: 10),
        task,
      ],
    ]);

String _dayLine(DateTime? d) => d == null ? '' : '${_weekdaysShort[d.weekday - 1]} ${d.day} ${_monthsShort[d.month - 1]}';

/// Números de um evento que organizo, para o cartão (cartões densos,
/// 2026-11-11): convidados, confirmados, reservas e o planeamento.
class _OrgSummary {
  final int guests;
  final int confirmed;
  final int bookings;
  final int done;
  final int total;
  final ({String id, String title})? next;

  /// Prazos das tarefas por fazer que já abriram (null = sem prazo).
  final List<DateTime?> dues;

  /// Título da tarefa aberta mais urgente (a pílula do cartão).
  final String? firstOpen;
  const _OrgSummary(
      {this.guests = 0,
      this.confirmed = 0,
      this.bookings = 0,
      this.done = 0,
      this.total = 0,
      this.next,
      this.dues = const [],
      this.firstOpen});
}

final _orgSummaryProvider = FutureProvider.autoDispose.family<_OrgSummary, String>((ref, id) async {
  ref.staleWhileRevalidate(); // desempenho, 2026-11-26
  try {
    Future<List> list(Future<dynamic> q) async => (await q) as List;
    final r = await Future.wait([
      list(supabase.from('guests').select('rsvp_status').eq('wedding_id', id)),
      list(supabase.from('bookings').select('status').eq('wedding_id', id)),
      list(supabase
          .from('wedding_tasks')
          .select('id, title, status, priority, created_at, due_date, available_at')
          .eq('wedding_id', id)
          .eq('source', 'system')
          .inFilter('status', ['active', 'completed'])),
    ]);
    final guests = r[0].cast<Map<String, dynamic>>();
    final bookings = r[1].cast<Map<String, dynamic>>();
    final tasks = r[2].cast<Map<String, dynamic>>();
    final active = tasks.where((t) => t['status'] == 'active').toList()
      ..sort((a, b) {
        final pw = taskPriorityWeight(taskPriorityFromDb(b['priority'] as String)) -
            taskPriorityWeight(taskPriorityFromDb(a['priority'] as String));
        if (pw != 0) return pw;
        return (a['created_at'] as String).compareTo(b['created_at'] as String);
      });
    return _OrgSummary(
      guests: guests.length,
      confirmed: guests.where((g) => g['rsvp_status'] == 'confirmed').length,
      bookings: bookings.where((b) => b['status'] == 'confirmed' || b['status'] == 'completed').length,
      done: tasks.length - active.length,
      total: tasks.length,
      next: active.isEmpty ? null : (id: active.first['id'] as String, title: active.first['title'] as String),
      dues: [
        for (final t in active)
          if (_isOpen(t['available_at'] as String?)) t['due_date'] == null ? null : DateTime.tryParse(t['due_date'] as String),
      ],
      firstOpen: _mostUrgent([
        for (final t in active)
          if (_isOpen(t['available_at'] as String?))
            (t['title'] as String, t['due_date'] == null ? null : DateTime.tryParse(t['due_date'] as String)),
      ]),
    );
  } catch (_) {
    return const _OrgSummary();
  }
});

/// Os passos de quem é convidado: responder e, se houver lista,
/// oferecer um presente.
class _GuestSteps {
  final bool answered;
  final bool declined;
  final bool hasGifts;
  final bool gave;
  const _GuestSteps({this.answered = true, this.declined = false, this.hasGifts = false, this.gave = false});

  // Presença e presente com o visto verde (mockup 2026-11-11; o menu saiu
  // a 2026-11-15).
  List<(String, String, bool)> get steps => [
        ('rsvp', 'Presença', answered),
        if (hasGifts) ('gift', 'Presente', gave),
      ];
}

final _guestStepsProvider = FutureProvider.autoDispose.family<_GuestSteps, String>((ref, id) async {
  ref.staleWhileRevalidate(); // desempenho, 2026-11-26
  final me = supabase.auth.currentUser?.id;
  if (me == null) return const _GuestSteps();
  Future<List> safe(Future<dynamic> f) async {
    try {
      return (await f) as List;
    } catch (_) {
      return const [];
    }
  }

  final r = await Future.wait([
    safe(supabase.from('guests').select('rsvp_status, menu_selection').eq('wedding_id', id).eq('linked_profile_id', me).limit(1)),
    safe(supabase.rpc('gift_list', params: {'p_wedding': id})),
    safe(supabase.from('gift_claims').select('id').eq('wedding_id', id).eq('guest_id', me).limit(1)),
    safe(supabase.from('gift_envelopes').select('id').eq('wedding_id', id).eq('guest_profile_id', me).limit(1)),
    safe(supabase.from('gift_orders').select('id').eq('wedding_id', id).eq('buyer_id', me).limit(1)),
  ]);
  final row = r[0].isEmpty ? null : r[0].first as Map<String, dynamic>;
  return _GuestSteps(
    answered: row == null || row['rsvp_status'] != 'pending',
    declined: row == null || row['rsvp_status'] == 'declined',
    hasGifts: r[1].isNotEmpty,
    gave: r[2].isNotEmpty || r[3].isNotEmpty || r[4].isNotEmpty,
  );
});




/// Tarefa já aberta (o resto e o pagamento único só abrem 6 dias antes do
/// prazo — `available_at`).
bool _isOpen(String? availableAt) {
  final a = availableAt == null ? null : DateTime.tryParse(availableAt);
  return a == null || !a.isAfter(DateTime.now());
}

/// Cor do sinal do cartão (DESIGN.md §7, B1, 2026-11-22): vermelho se
/// alguma coisa por fazer acaba em 3 dias ou menos (ou já acabou), pelo
/// prazo dela; sem prazo, conta a data do evento. Senão, amarelo.
AlertTone _toneForAll(Iterable<DateTime?> dues, DateTime? eventDate) =>
    dues.any((d) => toneForDue(d ?? eventDate) == AlertTone.urgent) ? AlertTone.urgent : AlertTone.pending;

/// A tarefa com o prazo mais perto (as sem prazo ficam no fim).
String? _mostUrgent(List<(String, DateTime?)> tasks) {
  if (tasks.isEmpty) return null;
  final sorted = [...tasks]..sort((a, b) {
      if (a.$2 == null && b.$2 == null) return 0;
      if (a.$2 == null) return 1;
      if (b.$2 == null) return -1;
      return a.$2!.compareTo(b.$2!);
    });
  return sorted.first.$1;
}

/// Pílula de alerta por baixo do rodapé do cartão (mockup «Alerta com ação
/// nos cartões», 2026-11-22): branca, linha 1,5 da cor do tom, ponto, a
/// tarefa mais urgente (+N) e o botão preto 36 com a ação.
class _TaskPill extends StatelessWidget {
  final AlertTone tone;
  final String task;
  final int more;
  final String action;
  final VoidCallback onTap;
  const _TaskPill({required this.tone, required this.task, required this.more, required this.action, required this.onTap});

  @override
  Widget build(BuildContext context) => Padding(
        // Sem pílula nem fundo (proposta B, 2026-11-22): a cor do tom está
        // na linha à volta do cartão.
        padding: EdgeInsets.zero,
        child: Row(children: [
          AlertDot(tone),
          const SizedBox(width: 8),
          Expanded(
            child: Text(more > 0 ? '$task, +$more' : task,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          ),
          const SizedBox(width: 8),
          PressScale(child: FilledButton(
            onPressed: onTap,
            style: FilledButton.styleFrom(
              backgroundColor: AppTheme.action,
              foregroundColor: Colors.white,
              minimumSize: const Size(0, 32),
              padding: const EdgeInsets.symmetric(horizontal: 14),
              shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
              tapTargetSize: MaterialTapTargetSize.shrinkWrap,
              textStyle: const TextStyle(
                  fontFamily: AppTheme.fontFamily, fontFamilyFallback: AppTheme.fontFamilyFallback, fontSize: 13, fontWeight: FontWeight.w700),
            ),
            child: Text(action),
          )),
        ]),
      );
}

/// Dias até ao prazo (hoje = 0; negativo = já passou).
int? _daysTo(DateTime? d) {
  if (d == null) return null;
  final now = DateTime.now();
  return DateTime(d.year, d.month, d.day).difference(DateTime(now.year, now.month, now.day)).inDays;
}


/// Foto de quem criou o evento no círculo do cartão, como o logótipo dos
/// parceiros (pedido 2026-11-22, migração 214); sem ela, as iniciais.
class _HostAvatar extends ConsumerWidget {
  final String eventId;
  final String fallbackName;
  const _HostAvatar({required this.eventId, required this.fallbackName});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final host = ref.watch(eventHostProvider(eventId)).value;
    final name = host?.name.isNotEmpty == true ? host!.name : fallbackName;
    return V2Avatar(name, size: 44, imageUrl: host?.avatarUrl);
  }
}

/// Rodapé com quem confirmou (forma D do mockup «Quem vai nos eventos»).
class _Attendees extends ConsumerWidget {
  final String eventId;
  final int total;
  final String? suffix;
  final String? emptyText;

  /// Cartões brancos de «Os meus eventos»: o aro das fotos a branco.
  final bool onWhite;
  const _Attendees({required this.eventId, required this.total, this.suffix, this.emptyText, this.onWhite = false});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final people = total > 0 ? ref.watch(eventAttendeesProvider(eventId)).value ?? const <EventPerson>[] : const <EventPerson>[];
    return AttendeesLine(
      people: people,
      total: total,
      suffix: suffix,
      emptyText: emptyText ?? 'Sê o primeiro a ir!',
      ring: onWhite ? Colors.white : AppTheme.background,
    );
  }
}

/// Evento que organizo: abre o painel desse evento.
class _MyEventCard extends ConsumerWidget {
  final Event event;
  final bool active;
  final String? role;
  const _MyEventCard({required this.event, required this.active, this.role});

  Future<void> _open(BuildContext context, WidgetRef ref) async {
    await ref.read(eventControllerProvider.notifier).select(event.id);
    // Por cima da lista (push, não go): ao voltar, o cartão encolhe para o
    // seu sítio e a lista fica onde estava (pedido 2026-11-27).
    if (context.mounted) context.push('/evento');
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final place = event.venue?.isNotEmpty == true
        ? event.venue
        : (event.location?.isNotEmpty == true ? event.location : null);
    final summary = ref.watch(_orgSummaryProvider(event.id)).value ?? const _OrgSummary();
    // Só o que está na lista «Para fazer» do painel (pedido 2026-11-22 —
    // as sugestões não contam): pagamentos com prazo (o sinal logo; o
    // restante só nos 6 dias antes do prazo), propostas dos parceiros e
    // pedidos para entrar.
    final items = <(String, DateTime?, String)>[];
    for (final b in ref.watch(coupleBookingsProvider).value ?? const <CoupleBooking>[]) {
      if (b.eventId != event.id || b.status == BookingStatus.recusado) continue;
      if (b.pendingDepositPaymentId != null) {
        items.add((b.depositIsFull ? 'Pagar, ${b.partnerName}' : 'Pagar o sinal, ${b.partnerName}', b.pendingDepositDueAt, 'Pagar'));
      }
      if (b.pendingFinalPaymentId != null && (b.isRestaurant || (_daysTo(b.finalPaymentDueAt) ?? 0) <= 6)) {
        items.add(('Pagar o restante, ${b.partnerName}', b.finalPaymentDueAt, 'Pagar'));
      }
    }
    for (final p in ref.watch(pendingProposalsProvider).value ?? const <ReceivedProposal>[]) {
      if (p.eventId == event.id) items.add(('Proposta de ${p.partnerName}', null, 'Ver'));
    }
    final requests = ref.watch(joinRequestsProvider(event.id)).value?.length ?? 0;
    if (requests > 0) {
      items.add(('$requests ${requests == 1 ? 'pedido para entrar' : 'pedidos para entrar'}', null, 'Aceitar'));
    }
    // A mais urgente primeiro (com prazo, o mais perto; sem prazo no fim).
    items.sort((x, y) {
      if (x.$2 == null && y.$2 == null) return 0;
      if (x.$2 == null) return 1;
      if (y.$2 == null) return -1;
      return x.$2!.compareTo(y.$2!);
    });
    final dues = [for (final i in items) i.$2];
    final todo = items.length;
    final first = items.firstOrNull;
    final tone = _toneForAll(dues, event.eventDate);
    // Cartão com foto (DESIGN.md §4, 2026-11-22): sem caixa nem sombra,
    // como os parceiros, dentro da moldura. Toque longo: arquivar ou
    // apagar (185).
    return PhotoCard(
      coverHeight: 170,
      onTap: () => _open(context, ref),
      onLongPress: () => showEventActionsSheet(context, ref,
          eventId: event.id,
          name: capFirst(event.displayNames),
          isOwner: event.ownerId == ref.read(authControllerProvider).profile?.id),
      photo: _coverImage(event.id, event.eventType, event.coverPhotoUrl),
      leftTag: _tags(_whenTag(event.eventDate), role),
      title: capFirst(event.displayNames),
      meta: [
        [if (event.eventDate != null) _dayLine(event.eventDate), ?place].join(', '),
      ],
      // Quem confirmou (sempre as 3 fotos) e a tarefa mais urgente.
      below: _cardBelow(
        _Attendees(
          eventId: event.id,
          total: summary.confirmed,
          onWhite: true,
          emptyText: summary.guests > 0 ? 'Ninguém respondeu ainda' : 'Ainda sem convidados',
        ),
        first == null
            ? null
            : _TaskPill(tone: tone, task: first.$1, more: todo - 1, action: first.$3, onTap: () => _open(context, ref)),
      ),
    );
  }
}

/// Evento onde sou convidado: abre a página de convidado, com os meus
/// passos (presença, presente) e o próximo em alerta.
class _InvitedEventCard extends ConsumerWidget {
  final GuestEvent event;
  final String? role;
  const _InvitedEventCard({required this.event, this.role});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final place = event.venue?.isNotEmpty == true
        ? event.venue
        : (event.location?.isNotEmpty == true ? event.location : null);
    final open = '/guest-home/${event.eventId}';
    final stepsAsync = ref.watch(_guestStepsProvider(event.eventId));
    final steps = stepsAsync.value?.steps ?? const <(String, String, bool)>[];
    final next = steps.where((s) => !s.$3).firstOrNull;
    // Mesas (restaurantes): escolher e pagar a minha parte contam logo —
    // paga-se ao escolher os menus (migração 246); vermelho nos últimos 3.
    final tables = ref.watch(myEventTablesProvider(event.eventId)).value ?? const <EventTable>[];
    final dues = <DateTime?>[
      for (final s in steps)
        if (!s.$3) null,
      for (final t in tables)
        if (t.needsAction) t.choiceDeadline,
    ];
    final todo = dues.length;
    final tone = _toneForAll(dues, event.eventDate);
    // A tarefa da pílula: responder primeiro; depois as mesas (escolher e
    // pagar); depois o presente.
    final tableTodo = tables
        .where((t) => t.needsAction)
        .toList();
    final (String, String)? first = next?.$1 == 'rsvp'
        ? ('Diz se vais', 'Responder')
        : tableTodo.isNotEmpty
            ? (tableTodo.first.eachChooses && !tableTodo.first.chose ? 'Escolher o menu e pagar a tua parte' : 'Pagar a tua parte', 'Pagar')
            : next?.$1 == 'gift'
                ? ('Oferece um presente', 'Ver')
                : null;
    final going = ref.watch(eventGoingCountProvider(event.eventId)).value;
    return PhotoCard(
      coverHeight: 170,
      onTap: () {
        markEventOpened(event.eventId); // o mais recente primeiro (2026-11-26)
        context.push(open);
      },
      photo: _coverImage(event.eventId, event.eventType, event.coverPhotoUrl),
      leftTag: _tags(_whenTag(event.eventDate, countdown: false), role),
      title: capFirst(event.displayNames),
      meta: [
        [if (event.eventDate != null) _dayLine(event.eventDate), ?place].join(', '),
      ],
      // Quem vai (pedido 2026-11-22, mockup «Os meus eventos · cartões
      // brancos»): as 3 fotos, como no organizador; o que falta fazer vai
      // na tarefa por baixo. Antes da 220 (sem contagem), o estado.
      // Sem a migração 220 conta quem se pode ver (amigos e perfis
      // públicos); os 3 círculos aparecem sempre.
      below: _cardBelow(
        _Attendees(
          eventId: event.eventId,
          total: going ?? (ref.watch(eventAttendeesProvider(event.eventId)).value?.length ?? 0),
          onWhite: true,
          emptyText: 'Ninguém confirmou ainda',
        ),
        todo > 0 && first != null
            ? _TaskPill(tone: tone, task: first.$1, more: todo - 1, action: first.$2, onTap: () => context.go(open))
            : null,
      ),
    );
  }
}


enum _When {
  any('Todos', 'Todos'),
  today('Hoje', 'Hoje'),
  month('Este mês', 'Este mês');

  const _When(this.label, this.short);
  final String label;
  final String short;
}

/// Partilha o link de um evento público (abre /evento/<id> na app).
Future<void> sharePublicEvent(BuildContext context, PublicEvent e) async {
  final link = publicLink('/evento/${e.eventId}');
  final messenger = ScaffoldMessenger.of(context);
  var shared = false;
  try {
    final r = await SharePlus.instance.share(ShareParams(text: '${e.displayNames} na À Nossa!: $link', subject: e.displayNames));
    shared = r.status != ShareResultStatus.unavailable;
  } catch (_) {}
  if (!shared) {
    await copyText(link);
    messenger.showSnackBar(const SnackBar(content: Text('Link copiado.')));
  }
}

/// Página de um evento público aberta por link partilhado.
class PublicEventScreen extends ConsumerStatefulWidget {
  final String id;
  const PublicEventScreen({super.key, required this.id});

  @override
  ConsumerState<PublicEventScreen> createState() => _PublicEventScreenState();
}

/// Página de um evento público (mockup «Página do evento», 2026-11-30, à
/// maneira do Shotgun): em cima voltar e partilhar a preto; a foto 230 reta
/// com a margem 20 começa por baixo deles; o nome 28; as linhas com ícone
/// (quando, onde, morada, quem vai); «BILHETES» e o botão preto em baixo.
class _PublicEventScreenState extends ConsumerState<PublicEventScreen> {
  bool _busy = false;

  Future<void> _go(PublicEvent e) async {
    setState(() => _busy = true);
    try {
      await joinOrOpenPublicEvent(context, ref, e);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Widget _row(IconData icon, Widget child, {bool last = false}) => Container(
        padding: const EdgeInsets.symmetric(vertical: 13),
        decoration: BoxDecoration(border: last ? null : const Border(bottom: BorderSide(color: AppTheme.line))),
        child: Row(children: [
          Icon(icon, size: 20, color: AppTheme.ink),
          const SizedBox(width: 14),
          Expanded(child: child),
        ]),
      );

  @override
  Widget build(BuildContext context) {
    final async = ref.watch(publicEventsProvider);
    final e = async.value?.where((x) => x.eventId == widget.id).firstOrNull;
    final top = MediaQuery.paddingOf(context).top;
    final bottom = MediaQuery.paddingOf(context).bottom;
    final head = Padding(
      padding: EdgeInsets.fromLTRB(AppTheme.screenMargin - 10, top + 6, AppTheme.screenMargin - 10, 8),
      child: Row(children: [
        V2RoundButton(icon: Hi.chevronLeft, tooltip: 'Voltar', onTap: () => leave(context)),
        const Spacer(),
        if (e != null) V2RoundButton(icon: Hi.share, tooltip: 'Partilhar', onTap: () => sharePublicEvent(context, e)),
      ]),
    );
    if (e == null) {
      return GradientScaffold(
        body: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          head,
          if (async.isLoading)
            const SkeletonPhotoCardList(count: 1, cardHeight: null)
          else
            const _Pad(_EmptyNote('Este evento já não está disponível ou deixou de ser público.')),
        ]),
      );
    }
    final d = e.date;
    final price = e.isPaid ? e.priceLabel.replaceAll(' por pessoa', '') : 'Grátis';
    final cta = e.mine
        ? 'Abrir o evento'
        : e.joined
            ? 'Ver o evento'
            : e.isFull
                ? 'Esgotado'
                : e.isPaid
                    ? 'Comprar bilhete $price'
                    : 'Entrar no evento';
    return GradientScaffold(
      body: Stack(children: [
        ListView(
          padding: EdgeInsets.only(bottom: bottom + 110),
          children: [
            head,
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
              child: SizedBox(
                height: 230,
                child: e.coverPhotoUrl == null
                    ? _PosterPlaceholder(type: e.eventType, seed: e.eventId.hashCode)
                    : SizedNetworkImage(e.coverPhotoUrl!, fit: BoxFit.cover),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 18, AppTheme.screenMargin, 0),
              child: Text(capFirst(e.displayNames),
                  style: const TextStyle(fontSize: 28, height: 1.15, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 10, AppTheme.screenMargin, 0),
              child: Column(children: [
                if (d != null)
                  _row(
                    Hi.calendar,
                    Text.rich(TextSpan(children: [
                      TextSpan(
                          text: '${_weekdaysShort[d.weekday - 1]} ${d.day} ${_monthsShort[d.month - 1]}',
                          style: TextStyle(fontWeight: FontWeight.w700, color: AppTheme.accentOliveDark)),
                      if (e.time?.isNotEmpty == true) ...[
                        const TextSpan(text: ', às '),
                        TextSpan(text: e.time!.substring(0, e.time!.length.clamp(0, 5)), style: const TextStyle(fontWeight: FontWeight.w700)),
                      ],
                    ]), style: const TextStyle(fontSize: 15, color: AppTheme.ink)),
                  ),
                if (e.place?.isNotEmpty == true)
                  _row(Hi.homeModern, Text(e.place!, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppTheme.ink))),
                if (e.location?.isNotEmpty == true && e.location != e.place)
                  _row(Hi.mapPin, Text(e.location!, style: const TextStyle(fontSize: 15, color: AppTheme.ink))),
                Container(
                  padding: const EdgeInsets.symmetric(vertical: 13),
                  decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
                  child: InterestRow(target: (id: e.eventId, external: false)),
                ),
                _row(
                  Hi.userGroup,
                  _Attendees(eventId: e.eventId, total: e.goingCount, suffix: e.isFull ? 'esgotado' : null, onWhite: true),
                  last: true,
                ),
              ]),
            ),
            if (e.welcomeMessage?.isNotEmpty == true)
              Padding(
                padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 8, AppTheme.screenMargin, 0),
                child: Text(e.welcomeMessage!,
                    textAlign: TextAlign.justify, style: const TextStyle(fontSize: 14, height: 1.5, color: AppTheme.ink)),
              ),
            Container(height: 2, margin: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 20, AppTheme.screenMargin, 16), color: AppTheme.sectionLine),
            const Padding(
              padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, 0, AppTheme.screenMargin, 12),
              child: Text('BILHETES', style: TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
            ),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                decoration: BoxDecoration(border: Border.all(color: AppTheme.line), borderRadius: BorderRadius.circular(6)),
                child: Row(children: [
                  Expanded(
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      const Text('Entrada geral', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                      if (e.spotsLeft != null)
                        Text(e.isFull ? 'Esgotado' : 'Restam ${e.spotsLeft}', style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                    ]),
                  ),
                  PriceBox(e.isPaid ? 'DESDE' : 'ENTRADA', price, outlined: true),
                ]),
              ),
            ),
          ],
        ),
        Positioned(
          left: AppTheme.screenMargin,
          right: AppTheme.screenMargin,
          bottom: (bottom > 0 ? bottom : 0) + 16,
          child: SnappyTap(
            onTap: _busy || (e.isFull && !e.joined && !e.mine) ? null : () => _go(e),
            child: Container(
              height: 52,
              alignment: Alignment.center,
              decoration: ShapeDecoration(color: AppTheme.action, shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.circular(AppRadius.button))),
              child: _busy
                  ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                  : Text(cta, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Colors.white)),
            ),
          ),
        ),
      ]),
    );
  }
}


/// Eventos em que a pessoa é convidada e ainda não respondeu.
final _pendingInvitesProvider = FutureProvider<Set<String>>((ref) async {
  final me = ref.watch(authControllerProvider.select((s) => s.profile?.id));
  if (me == null) return const {};
  try {
    final rows = await supabase.from('guests').select('wedding_id').eq('linked_profile_id', me).eq('rsvp_status', 'pending');
    return {for (final r in (rows as List).cast<Map<String, dynamic>>()) r['wedding_id'] as String};
  } catch (_) {
    return const {};
  }
});

/// "Convite por responder": quem convidou, para quê e o botão para ir
/// confirmar.
class _InviteNotice extends ConsumerStatefulWidget {
  final GuestEvent event;
  final int more;
  const _InviteNotice({required this.event, required this.more});

  @override
  ConsumerState<_InviteNotice> createState() => _InviteNoticeState();
}

class _InviteNoticeState extends ConsumerState<_InviteNotice> {
  bool _busy = false;

  // «Vou / Não vou» só aqui (pedido 2026-11-21): o painel do evento e o
  // assistente já não perguntam (só o RSVP pelo link). «Vou» abre o painel,
  // que segue para o assistente (quem vai contigo, idades, alergias).
  Future<void> _answer(bool going) async {
    final id = widget.event.eventId;
    final messenger = ScaffoldMessenger.of(context);
    setState(() => _busy = true);
    try {
      final guest = await ref.read(myGuestRowProvider(id).future);
      if (guest == null) throw StateError('sem convite');
      await setMyRsvp(guest, going);
      ref.invalidate(myGuestRowProvider(id));
      ref.invalidate(_pendingInvitesProvider);
      if (!mounted) return;
      if (going) {
        context.go('/guest-home/$id');
      } else {
        messenger.showSnackBar(const SnackBar(content: Text('Os anfitriões ficam a saber.')));
      }
    } catch (_) {
      messenger.showSnackBar(const SnackBar(content: Text('Não deu para guardar a resposta. Tenta outra vez.')));
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final event = widget.event;
    final more = widget.more;
    final two = event.partnerName2 != null && event.partnerName2!.isNotEmpty;
    final noun = event.eventType.noun;
    final fem = noun.startsWith('festa') || noun.startsWith('comunhão') || noun.startsWith('renovação');
    final what = noun == 'evento' ? 'um evento' : '${fem ? 'a' : 'o'} $noun';
    final date = event.eventDate == null ? null : formatEventDateCaps(event.eventDate!);
    // Mockup "Alertas" (2026-11-12): uma linha fina, branca, com
    // contorno verde que brilha uns segundos ao entrar.
    return SnappyTap(
      onTap: () => context.go('/guest-home/${event.eventId}'),
      child: AlertOutline(
        tone: AlertTone.invite,
        radius: 22,
        padding: const EdgeInsets.fromLTRB(14, 12, 12, 12),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Row(children: [
          Container(
            width: 40,
            height: 40,
            alignment: Alignment.center,
            decoration: const BoxDecoration(color: Color(0xFFE6EDE1), shape: BoxShape.circle),
            child: const Icon(Hi.envelope, size: 18, color: Color(0xFF3F7A4F)),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
              Text(more > 0 ? 'CONVITES POR RESPONDER (${more + 1})' : 'CONVITE POR RESPONDER',
                  style: const TextStyle(fontSize: 11, letterSpacing: 1.5, fontWeight: FontWeight.w700, color: Color(0xFF3F7A4F))),
              Text('${capFirst(event.displayNames)} ${two ? 'convidaram' : 'convidou'}-te para $what',
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 15, height: 1.25, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              if (date != null)
                Text(date, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.inkMuted)),
            ]),
          ),
        ]),
        const SizedBox(height: 12),
        Row(children: [
          Expanded(child: _btn('Não vou', outlined: true, onTap: _busy ? null : () => _answer(false))),
          const SizedBox(width: 8),
          Expanded(child: _btn('Vou', onTap: _busy ? null : () => _answer(true))),
        ]),
        ]),
      ),
    );
  }

  Widget _btn(String label, {bool outlined = false, VoidCallback? onTap}) => GestureDetector(
        onTap: onTap,
        child: Container(
          height: 36,
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: outlined ? Colors.white : AppTheme.action,
            borderRadius: BorderRadius.circular(18),
            border: outlined ? Border.all(color: AppTheme.ink, width: 1.5) : null,
          ),
          child: Text(label, style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: outlined ? AppTheme.ink : Colors.white)),
        ),
      );
}

/// "Convite para organizar": quem te convidou, para que evento, e o botão
/// para ir ver e aceitar (migração 202). Mesma linha verde dos convites (§7).
class _OrganizerInviteNotice extends StatelessWidget {
  final OrganizerInvite invite;
  const _OrganizerInviteNotice({required this.invite});

  @override
  Widget build(BuildContext context) {
    final inviter = capFirst((invite.inviterName ?? 'Alguém').trim());
    final event = (invite.eventName ?? '').trim();
    return SnappyTap(
      onTap: () => context.go('/juntar/${invite.token}'),
      child: AlertOutline(
        tone: AlertTone.invite,
        radius: 22,
        padding: const EdgeInsets.fromLTRB(14, 12, 12, 12),
        child: Row(children: [
          Container(
            width: 40,
            height: 40,
            alignment: Alignment.center,
            decoration: const BoxDecoration(color: Color(0xFFE6EDE1), shape: BoxShape.circle),
            child: const Icon(Hi.envelope, size: 18, color: Color(0xFF3F7A4F)),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
              const Text('CONVITE PARA ORGANIZAR',
                  style: TextStyle(fontSize: 11, letterSpacing: 1.5, fontWeight: FontWeight.w700, color: Color(0xFF3F7A4F))),
              Text(
                  event.isEmpty
                      ? '$inviter convidou-te para a organização de um evento'
                      : '$inviter convidou-te para a organização de $event',
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 15, height: 1.25, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            ]),
          ),
          const SizedBox(width: 10),
          Container(
            height: 36,
            padding: const EdgeInsets.symmetric(horizontal: 14),
            alignment: Alignment.center,
            decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(18)),
            child: const Text('Ver', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Colors.white)),
          ),
        ]),
      ),
    );
  }
}

/// Verde da app nas caixas de criar evento (pedido 2026-11-11).

/// "Os meus eventos" com os mesmos cartões, para o Perfil (mockup
/// "Perfil", 2026-11-12).
class MyEventsCarousel extends ConsumerWidget {
  const MyEventsCarousel({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final role = ref.watch(authControllerProvider.select((s) => s.profile?.role));
    final organizer = role != UserRole.partner;
    final eventState = ref.watch(eventControllerProvider);
    final myEvents = organizer ? eventState.events : const <Event>[];
    final activeId = eventState.event?.id;
    final invited = ref.watch(guestEventsProvider).value ?? const <GuestEvent>[];
    final today = DateTime.now();
    final day0 = DateTime(today.year, today.month, today.day);
    int byDate(DateTime? a, DateTime? b) {
      final pa = a == null || a.isBefore(day0), pb = b == null || b.isBefore(day0);
      if (pa != pb) return pa ? 1 : -1;
      if (a == null || b == null) return 0;
      return pa ? b.compareTo(a) : a.compareTo(b);
    }
    final own = [...myEvents]..sort((a, b) => compareRecent(a.id, b.id, () => byDate(a.eventDate, b.eventDate)));
    final guest = [...invited]..sort((a, b) => compareRecent(a.eventId, b.eventId, () => byDate(a.eventDate, b.eventDate)));
    if (own.isEmpty && guest.isEmpty) return const SizedBox.shrink();
    return SnapCarousel(
      peek: true,
      itemCount: own.length + guest.length,
      itemBuilder: (context, i) => i < own.length
          ? _MyEventCard(event: own[i], active: own[i].id == activeId)
          : _InvitedEventCard(event: guest[i - own.length]),
    );
  }
}

/// Cartão de um evento público (Descobrir), para o perfil de um amigo.
class EventPosterCard extends StatelessWidget {
  final PublicEvent event;
  const EventPosterCard({super.key, required this.event});

  @override
  Widget build(BuildContext context) => _PublicEventCard(event: event);
}



/// Um evento do Explorar: da À Nossa! ou real (migração 222).
class _ExploreItem {
  final DateTime day;
  final String dayTag;
  final String title;
  final String meta;
  final bool free;
  final String price;
  final Widget Function() photo;
  final String route;

  /// O id para o «Interessado» (evento ou evento real).
  final String interestId;
  final bool interestExternal;

  const _ExploreItem({
    required this.interestId,
    this.interestExternal = false,
    required this.day,
    required this.dayTag,
    required this.title,
    required this.meta,
    required this.free,
    required this.price,
    required this.photo,
    required this.route,
  });

  static String _tag(DateTime d, String? time) {
    final now = DateTime.now();
    final today = d.year == now.year && d.month == now.month && d.day == now.day;
    final t = time == null || time.isEmpty ? '' : ' ${time.substring(0, time.length.clamp(0, 5))}';
    return today ? 'Hoje$t' : '${_weekdaysShort[d.weekday - 1]} ${d.day} ${_monthsShort[d.month - 1]}';
  }

  factory _ExploreItem.public(PublicEvent e) {
    final d = e.date ?? DateTime(2100);
    return _ExploreItem(
      day: DateTime(d.year, d.month, d.day),
      dayTag: e.date == null ? e.eventType.label : _tag(d, e.time),
      title: capFirst(e.displayNames),
      meta: [?e.place, if (e.location?.isNotEmpty == true && e.location != e.place) e.location!].join(', '),
      free: !e.isPaid,
      price: e.isPaid ? e.priceLabel.replaceAll(' por pessoa', '') : 'Grátis',
      photo: () => e.coverPhotoUrl == null
          ? _PosterPlaceholder(type: e.eventType, seed: e.eventId.hashCode)
          : SizedNetworkImage(e.coverPhotoUrl!, fit: BoxFit.cover),
      route: '/evento/${e.eventId}',
      interestId: e.eventId,
    );
  }

  factory _ExploreItem.real(ExternalEvent e) {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    // Um evento de vários dias que já começou conta como de hoje.
    final from = e.startsOn.isBefore(today) ? today : e.startsOn;
    return _ExploreItem(
      day: DateTime(from.year, from.month, from.day),
      dayTag: _tag(from, e.timeLabel),
      title: e.title,
      meta: [?e.venue, e.city].join(', '),
      free: e.isFree,
      price: e.isFree ? 'Grátis' : externalEventPrice(e).$2,
      photo: () => ExternalEventPhoto.card(e),
      route: '/evento-real/${e.id}',
      interestId: e.id,
      interestExternal: true,
    );
  }

  factory _ExploreItem.interest(ProfileInterest i) {
    final d = i.date;
    return _ExploreItem(
      day: d == null ? DateTime(2100) : DateTime(d.year, d.month, d.day),
      dayTag: d == null ? 'Em breve' : _tag(d, i.time),
      title: capFirst(i.title ?? 'Evento'),
      meta: i.place ?? '',
      free: i.free,
      price: i.free ? 'Grátis' : 'Pago',
      photo: () => i.cover == null
          ? Container(color: const Color(0xFF3A3733), alignment: Alignment.center, child: const Icon(Hi.calendar, size: 28, color: Colors.white))
          : SizedNetworkImage(i.cover!, fit: BoxFit.cover),
      route: i.external ? '/evento-real/${i.id}' : '/evento/${i.id}',
      interestId: i.id,
      interestExternal: i.external,
    );
  }
}

/// Cartão quadrado de «PARA TI» (mockup 2026-11-30): foto 150 reta com o dia
/// numa etiqueta preta, o nome 16, o sítio 13 e «Grátis» numa etiqueta.
class _SquareEventCard extends StatelessWidget {
  final _ExploreItem item;
  const _SquareEventCard({required this.item});

  @override
  Widget build(BuildContext context) => Builder(
        builder: (context) => SnappyTap(
          onTap: () {
            ExpandOrigin.capture(context);
            context.push(item.route);
          },
          child: SizedBox(
            width: 150,
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              SizedBox(
                width: 150,
                height: 150,
                child: Stack(fit: StackFit.expand, children: [
                  item.photo(),
                  Positioned(left: 8, top: 8, child: PhotoPill(item.dayTag)),
                ]),
              ),
              const SizedBox(height: 8),
              Text(item.title,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              if (item.meta.isNotEmpty)
                Text(item.meta, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              const SizedBox(height: 8),
              KitTag(item.price),
              InterestedTag(eventId: item.interestId, external: item.interestExternal),
            ]),
          ),
        ),
      );
}

/// Cartão grande de «HOJE» (mockup 2026-11-30): foto 200 reta a toda a
/// largura, o dia e a hora à esquerda e a entrada à direita em etiquetas
/// pretas, o nome 19 e o sítio 13.
class _WideEventCard extends StatelessWidget {
  final _ExploreItem item;
  const _WideEventCard({required this.item});

  @override
  Widget build(BuildContext context) => Builder(
        builder: (context) => SnappyTap(
          onTap: () {
            ExpandOrigin.capture(context);
            context.push(item.route);
          },
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            SizedBox(
              height: 200,
              child: Stack(fit: StackFit.expand, children: [
                item.photo(),
                Positioned(left: 10, top: 10, child: PhotoPill(item.dayTag)),
                Positioned(right: 10, top: 10, child: PhotoPill(item.price)),
              ]),
            ),
            const SizedBox(height: 10),
            Text(item.title,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontSize: 19, height: 1.2, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            if (item.meta.isNotEmpty)
              Padding(
                padding: const EdgeInsets.only(top: 3),
                child: Text(item.meta, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              ),
            InterestedTag(eventId: item.interestId, external: item.interestExternal),
          ]),
        ),
      );
}

/// Cartão quadrado de um evento público (fora do Explorar: «Vai a» no
/// perfil de outra pessoa).
class EventSquareCard extends StatelessWidget {
  final PublicEvent event;
  const EventSquareCard({super.key, required this.event});

  @override
  Widget build(BuildContext context) => _SquareEventCard(item: _ExploreItem.public(event));
}

/// Entrar num evento público (ou abri-lo, se já é meu ou já vou): pago
/// compra-se o bilhete, grátis pergunta antes.
Future<void> joinOrOpenPublicEvent(BuildContext context, WidgetRef ref, PublicEvent e) async {
  if (e.mine) {
    await ref.read(eventControllerProvider.notifier).select(e.eventId);
    if (context.mounted) context.go('/evento');
    return;
  }
  if (e.joined) {
    context.go('/guest-home/${e.eventId}');
    return;
  }
  // Sem lugares (migração 182).
  if (e.isFull) {
    ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Este evento está esgotado.')));
    return;
  }
  // Evento pago: entra-se comprando bilhete (migração 149).
  if (e.isPaid) {
    await showBuyTicketSheet(context, e);
    return;
  }
  final ok = await showIslandDialog<bool>(
    context: context,
    builder: (ctx) => IslandAlert(
      title: Text('Entrar em ${e.displayNames}?'),
      content: Text([
        'É um evento aberto a todos. Ficas na lista de convidados e vês o programa, a galeria e as novidades.',
        if (e.isPaid) '\n\nEntrada: ${e.priceLabel}, paga diretamente ao organizador.',
        if (e.welcomeMessage?.isNotEmpty == true) '\n"${e.welcomeMessage}"',
      ].join()),
      actions: [
        PressScale(child: TextButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Agora não'))),
        PressScale(child: FilledButton(onPressed: () => Navigator.pop(ctx, true), child: const Text('Entrar'))),
      ],
    ),
  );
  if (ok != true || !context.mounted) return;
  final messenger = ScaffoldMessenger.of(context);
  try {
    await joinPublicEvent(e.eventId);
    ref.invalidate(guestEventsProvider);
    ref.invalidate(publicEventsProvider);
    if (context.mounted) context.go('/guest-home/${e.eventId}');
  } catch (err) {
    messenger.showSnackBar(SnackBar(
        content: Text(isEventFull(err) ? 'Este evento está esgotado.' : 'Não foi possível entrar no evento. Tenta outra vez.')));
    if (isEventFull(err)) ref.invalidate(publicEventsProvider);
  }
}



/// Cartão quadrado de um evento de «Interessado em» no perfil (249).
class InterestSquareCard extends StatelessWidget {
  final ProfileInterest interest;
  const InterestSquareCard({super.key, required this.interest});

  @override
  Widget build(BuildContext context) => _SquareEventCard(item: _ExploreItem.interest(interest));
}

/// «INTERESSADO EM» no perfil (o meu e o de outra pessoa; migração 249):
/// a linha de secção, o título em maiúsculas e os cartões quadrados a
/// deslizar. Sem nada (ou sem poder ver), não aparece.
class ProfileInterestsSection extends ConsumerWidget {
  final String profileId;
  final bool edgeToEdge;
  const ProfileInterestsSection({super.key, required this.profileId, this.edgeToEdge = true});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final list = ref.watch(profileInterestsProvider(profileId)).value ?? const <ProfileInterest>[];
    if (list.isEmpty) return const SizedBox.shrink();
    final m = edgeToEdge ? AppTheme.screenMargin : 0.0;
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      Container(height: 2, margin: EdgeInsets.fromLTRB(m, 20, m, 16), color: AppTheme.sectionLine),
      Padding(
        padding: EdgeInsets.fromLTRB(m, 0, m, 12),
        child: const Text('INTERESSADO EM',
            style: TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
      ),
      SizedBox(
        height: 262,
        child: ListView.separated(
          scrollDirection: Axis.horizontal,
          physics: const BouncingScrollPhysics(),
          clipBehavior: Clip.none,
          padding: EdgeInsets.symmetric(horizontal: m),
          itemCount: list.length,
          separatorBuilder: (_, _) => const SizedBox(width: 12),
          itemBuilder: (context, i) => InterestSquareCard(interest: list[i]),
        ),
      ),
    ]);
  }
}


/// Linha de um evento (pedido 2026-12-19: Convidado e Passados em linhas):
/// capa quadrada reta 56, nome 16, «dia, local» 13 e, por baixo, o estado
/// 13 ou o que falta fazer a amarelo; a seta à direita e a linha fina
/// entre linhas.
class _EventLineRow extends StatelessWidget {
  final Widget cover;
  final String title;
  final String meta;
  final String? note;
  final bool noteIsTask;
  final VoidCallback onTap;
  const _EventLineRow({
    required this.cover,
    required this.title,
    required this.meta,
    required this.note,
    required this.onTap,
    this.noteIsTask = false,
  });

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 12),
          child: Row(children: [
            SizedBox(width: 56, height: 56, child: cover),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                Text(title, maxLines: 1, overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                if (meta.isNotEmpty) ...[
                  const SizedBox(height: 2),
                  Text(meta, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                ],
                if (note != null && note!.isNotEmpty) ...[
                  const SizedBox(height: 2),
                  Text(note!,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: noteIsTask
                          ? const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFF8A5A00))
                          : const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                ],
              ]),
            ),
            const SizedBox(width: 8),
            const Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted),
          ]),
        ),
      );
}

String _placeOf(String? venue, String? location) =>
    venue?.trim().isNotEmpty == true ? venue!.trim() : (location?.trim().isNotEmpty == true ? location!.trim() : '');

/// Evento meu em linha (Passados).
class _MyEventLine extends ConsumerWidget {
  final Event event;
  final String role;
  const _MyEventLine({required this.event, required this.role});

  @override
  Widget build(BuildContext context, WidgetRef ref) => _EventLineRow(
        cover: _coverImage(event.id, event.eventType, event.coverPhotoUrl),
        title: capFirst(event.displayNames),
        meta: [if (event.eventDate != null) _dayLine(event.eventDate), _placeOf(event.venue, event.location)]
            .where((x) => x.isNotEmpty)
            .join(', '),
        note: role,
        onTap: () async {
          await ref.read(eventControllerProvider.notifier).select(event.id);
          if (context.mounted) context.push('/evento');
        },
      );
}

/// Evento de convidado em linha (Convidado e Passados): o que falta fazer
/// a amarelo («Diz se vais», «Escolher o menu e pagar»…) ou o papel.
class _InvitedEventLine extends ConsumerWidget {
  final GuestEvent event;
  final String role;
  final bool past;
  const _InvitedEventLine({required this.event, required this.role, this.past = false});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    String? task;
    if (!past) {
      final steps = ref.watch(_guestStepsProvider(event.eventId)).value?.steps ?? const <(String, String, bool)>[];
      final next = steps.where((s) => !s.$3).firstOrNull;
      final tables = (ref.watch(myEventTablesProvider(event.eventId)).value ?? const <EventTable>[])
          .where((t) => t.needsAction)
          .toList();
      task = next?.$1 == 'rsvp'
          ? 'Diz se vais'
          : tables.isNotEmpty
              ? (tables.first.eachChooses && !tables.first.chose ? 'Escolher o menu e pagar' : 'Pagar a tua parte')
              : next?.$1 == 'gift'
                  ? 'Oferece um presente'
                  : null;
    }
    return _EventLineRow(
      cover: _coverImage(event.eventId, event.eventType, event.coverPhotoUrl),
      title: capFirst(event.displayNames),
      meta: [if (event.eventDate != null) _dayLine(event.eventDate), _placeOf(event.venue, event.location)]
          .where((x) => x.isNotEmpty)
          .join(', '),
      note: task ?? role,
      noteIsTask: task != null,
      onTap: () {
        markEventOpened(event.eventId);
        context.push('/guest-home/${event.eventId}');
      },
    );
  }
}
