import 'package:copo_dagua_app/shared/widgets/top_fade.dart';
import '../../../shared/widgets/top_photo_row.dart';
import '../../../shared/widgets/opening_hours.dart' show OpeningHoursSection, OpeningHoursInline, partnerOpeningHoursProvider;
import 'dart:math' as math;
import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:share_plus/share_plus.dart';
import 'package:flutter/services.dart';
import '../../../shared/public_link.dart';
import '../../../core/chat/presence.dart' show responseLabel;
import '../../../core/pending_deep_link.dart';
import '../../../shared/widgets/install_app_sheet.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/undo_toast.dart';
import '../../../core/social/social.dart';
import '../../profile/profile_widgets.dart' show FollowedByRow, ProfileButton;
import 'package:copo_dagua_app/core/partners/promotions.dart';
import 'package:copo_dagua_app/core/analytics/funnel.dart';
import '../../../shared/widgets/review_tile.dart';
import '../../../core/page_transitions.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:supabase_flutter/supabase_flutter.dart' show PostgrestException;

import '../../../core/chat/chat_helpers.dart';
import '../../../core/auth/auth_controller.dart';
import '../../../core/models/models.dart';
import '../widgets/partner_public_events.dart';
import '../../../core/partners/favorite_partners_controller.dart';
import '../../../core/partners/partner_providers.dart';
import '../../../core/partner_app/extra_layout.dart';
import '../../../core/reviews/review_providers.dart';
import '../../../core/supabase/supabase_config.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/event/event_controller.dart';
import '../../../core/event/organizers.dart';
import '../partner_style.dart';
import '../widgets/partner_cards.dart';
import '../../../core/profile/username.dart' show usernameOfProvider;
import '../widgets/reserve_flow.dart';
import '../widgets/table_reserve_sheet.dart';
import '../../../core/table/table_draft.dart';
import '../../../shared/widgets/dense_card.dart' show PriceBox;
import '../../../shared/widgets/navigation_sheet.dart' show showNavigationSheet;
import '../../../shared/widgets/venue_map.dart' show VenueMap;
import '../../../shared/money.dart';
import '../../../core/partners/category_figure.dart';
import '../../../shared/widgets/line_tabs.dart' show LineTab, LineTabs;
import '../../../shared/widgets/push_ask_sheet.dart' show askPushForReservation;
import '../../../core/guest_home/menu_prepick.dart';
import '../../../shared/widgets/buttons.dart' show PrimaryButton;
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/v2_kit.dart';
import 'package:copo_dagua_app/shared/widgets/sized_network_image.dart';
import '../../../shared/widgets/partner_badges.dart';
import '../../../shared/widgets/partner_achievements.dart';
import '../../../shared/text_case.dart';
import '../../../core/partners/partner_achievements.dart' show partnerAchievementsProvider;
import 'package:copo_dagua_app/shared/widgets/skeleton.dart';
import 'package:copo_dagua_app/shared/widgets/press_scale.dart';
import 'package:copo_dagua_app/shared/widgets/enter_scale.dart';


/// Eventos onde ainda dá para reservar este parceiro: elegíveis (sou dono, ou
/// co-organizador com permissão de tratar de parceiros — `OrganizerPerm.conversas`)
/// E onde ainda não pedi orçamento nem pacote. Em dúvida (erro), não oferece
/// (conservador, para nunca sugerir um duplo pedido).
/// Altura da foto do topo aberta (mockup «Perfil do parceiro»).
// Foto do topo: 200 (pedido 2026-11-22; o logótipo e o nome passaram para
// o cartão por baixo).
const double _kHeroHeight = 200;

/// Subida do logótipo e do nome até ao lado da seta (regra 2026-12-27,
/// «Animação a descer e a subir»): 0 com a página no topo, 1 com o topo
/// preso. Acompanha o scroll nos últimos 60 px antes de prender.
double _heroMorph(double offset, double topPad, [double? end]) {
  // Restaurantes (mockup «Parceiros, mapa: o perfil aberto ao descer» e a
  // animação): a subida vai do topo da página até as abas prenderem.
  if (end != null) return (offset / math.max(1.0, end)).clamp(0.0, 1.0).toDouble();
  final range = math.max(1.0, _kHeroHeight - (topPad + 68));
  return ((offset - (range - 60)) / 60).clamp(0.0, 1.0).toDouble();
}

double _unit(double v) => v.clamp(0.0, 1.0).toDouble();

/// O logótipo quadrado do parceiro (cantos 6 e a sombra das fotos).
Widget _partnerLogo(Partner p, double size) => Container(
      width: size,
      height: size,
      decoration: BoxDecoration(color: AppTheme.ink, borderRadius: BorderRadius.circular(6), boxShadow: AppTheme.photoShadow),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(6),
        child: p.imageUrl == null || p.imageUrl!.isEmpty
            ? Center(
                child: Text(p.name.trim().isEmpty ? '?' : p.name.trim()[0].toUpperCase(),
                    style: TextStyle(fontSize: size * 0.37, fontWeight: FontWeight.w700, color: Colors.white)),
              )
            : SizedNetworkImage(p.imageUrl!, fit: BoxFit.cover),
      ),
    );

final _partnerBookableEventsProvider =
    FutureProvider.autoDispose.family<List<Event>, String>((ref, partnerId) async {
  final myId = ref.watch(authControllerProvider).profile?.id;
  final events = ref.watch(eventControllerProvider.select((s) => s.events));
  // Desempenho (2026-11-26): as permissões de todos os eventos ao mesmo
  // tempo e as reservas / pedidos numa só consulta, em vez de 3 pedidos
  // seguidos por evento.
  final allowed = await Future.wait([
    for (final w in events)
      if (w.ownerId == myId)
        Future.value(true)
      else
        supabase.rpc('my_event_permissions', params: {'p_wedding': w.id}).then((r) {
          final perms = r is Map ? OrganizerPerms.fromJson(r, isOwner: r['is_owner'] == true) : OrganizerPerms.all;
          return perms.can(OrganizerPerm.conversas);
        }, onError: (_) => true), // antes da migração de permissões: permitido
  ]);
  final candidates = [for (var i = 0; i < events.length; i++) if (allowed[i]) events[i]];
  if (candidates.isEmpty) return const <Event>[];
  final ids = [for (final w in candidates) w.id];
  final Set<String> busy;
  try {
    final res = await Future.wait([
      supabase
          .from('bookings')
          .select('wedding_id')
          .inFilter('wedding_id', ids)
          .eq('partner_id', partnerId)
          .inFilter('status', ['awaiting_deposit', 'confirmed', 'completed']),
      supabase
          .from('quote_requests')
          .select('wedding_id')
          .inFilter('wedding_id', ids)
          .eq('partner_id', partnerId)
          .inFilter('status', ['pending', 'viewed', 'proposal_sent']),
    ]);
    busy = {for (final rows in res) for (final r in rows) r['wedding_id'] as String};
  } catch (_) {
    return const <Event>[]; // em dúvida, não oferecer eventos
  }
  final out = [for (final w in candidates) if (!busy.contains(w.id)) w];
  return out;
});

class PartnerDetailScreen extends ConsumerStatefulWidget {
  final Partner partner;
  final bool selectionMode;

  /// Página pública (link "Partilhar perfil", 2026-11-12), vista sem
  /// sessão: "À Nossa!" e "Abrir na app" no topo; seguir, mensagem e
  /// pedir orçamento pedem para entrar e voltam aqui.
  final bool publicView;

  /// O próprio parceiro (aba Perfil, pedido 2026-11-25: «deve aparecer
  /// semelhante ao que os organizadores veem»): sem voltar, favorito,
  /// seguir nem reservar; [ownerButtons] no lugar de Seguir + Mensagem,
  /// [ownerActions] no topo e [ownerFooter] no fim.
  final bool ownerView;

  /// Aberta por cima do mapa (mockups «Parceiros, mapa: o perfil aberto»):
  /// sem a seta de voltar (a seta ⌄ do mapa fica no canto) e sem o coração
  /// no topo — o coração vai para a barra de baixo.
  final bool overMap;
  final Widget? ownerButtons;
  final List<Widget> ownerActions;
  final List<Widget> ownerFooter;

  const PartnerDetailScreen({
    super.key,
    required this.partner,
    this.selectionMode = false,
    this.publicView = false,
    this.ownerView = false,
    this.overMap = false,
    this.ownerButtons,
    this.ownerActions = const [],
    this.ownerFooter = const [],
  });

  /// Abre o parceiro numa folha que sobe de baixo (canvas "Parceiro —
  /// bottom sheet"): pega no topo, cantos de 28, fecha ao tocar fora ou
  /// ao arrastar para baixo. Devolve o parceiro escolhido em
  /// [selectionMode].
  static Future<Partner?> show(
    BuildContext context,
    Partner partner, {
    bool selectionMode = false,
  }) {
    // Página inteira, como no mockup "Perfil do parceiro" (2026-10-19):
    // foto no topo com voltar e favorito, cartão branco por cima.
    return Navigator.of(context).push<Partner>(
      PageRouteBuilder<Partner>(
        transitionDuration: ExpandOrigin.pushDuration,
        reverseTransitionDuration: ExpandOrigin.popDuration,
        pageBuilder: (context, animation, secondaryAnimation) => PartnerDetailScreen(
          partner: partner,
          selectionMode: selectionMode,
        ),
        // Mesma animação dos botões da app (`page_transitions.dart`).
        transitionsBuilder: (context, animation, secondaryAnimation, child) =>
            PushTransition(animation: animation, child: child),
      ),
    );
  }

  @override
  ConsumerState<PartnerDetailScreen> createState() =>
      _PartnerDetailScreenState();
}

class _PartnerDetailScreenState extends ConsumerState<PartnerDetailScreen> with SingleTickerProviderStateMixin {
  bool _openingChat = false;
  bool _requestingQuote = false;
  /// Pacote escolhido no perfil (mockup «Perfis dos parceiros», 2026-11-15).
  int? _selectedPackage;
  final Set<String> _selectedExtras = {};
  final _packageMessage = TextEditingController();
  final _scroll = ScrollController();
  /// «Como escolhem» (190): falso = igual para todos (escolhe-se aqui um
  /// menu), verdadeiro = cada um escolhe o seu na app antes de pagar.
  bool _eachChooses = false;
  /// Abas dos restaurantes (pedido 2026-12-19): 0 Menus, 1 Sobre, 2 Avaliações.
  int _infoTab = 0;

  /// Reservar mesa (16b, migração 274): depois do 18, os menus escolhem-se
  /// aqui por quantidade, até ao número de pessoas.
  TableDraft? _table;
  void _tableChanged() {
    if (mounted) setState(() {});
  }
  // As abas ficam presas por baixo do topo ao descer (pedido 2026-12-26).
  final _tabsKey = GlobalKey();
  final _stackKey = GlobalKey();
  // A subida do logótipo e do nome (cabeça → topo preso).
  final _headLogoKey = GlobalKey();
  final _headNameKey = GlobalKey();
  final _lockLogoKey = GlobalKey();
  final _lockNameKey = GlobalKey();

  /// O topo preso «lock-in» (pedido do Rafael, 2027-01-02: «ela apenas
  /// mexe sozinha de um ponto para o outro»): passado um ponto, a capa, o
  /// logótipo e o nome vão sozinhos para o topo preso (320 ms); ao voltar
  /// para cima, voltam sozinhos.
  late final AnimationController _lock = AnimationController(vsync: this, duration: const Duration(milliseconds: 320));
  late final Listenable _morphAnim = Listenable.merge([_scroll, _lock]);

  double _morphNow() => Curves.easeInOutCubic.transform(_lock.value);

  ScrollPosition? _pos;

  void _attachPos() {
    if (!_scroll.hasClients) return;
    final p = _scroll.position;
    if (identical(p, _pos)) return;
    _pos?.isScrollingNotifier.removeListener(_onIdle);
    _pos = p;
    p.isScrollingNotifier.addListener(_onIdle);
  }

  /// Quando o dedo larga (pedido 2027-01-02: «fazer lock quando acaba a
  /// animação e bloquear nas abas»): preso, desliza sozinho até as abas
  /// prenderem (restaurantes) ou até ao fim da capa; aberto a meio, volta
  /// sozinho ao topo.
  void _onIdle() {
    final pos = _pos;
    if (pos == null || !mounted || pos.isScrollingNotifier.value) return;
    final off = pos.pixels;
    final topPad = MediaQuery.paddingOf(context).top;
    final range = math.max(1.0, _kHeroHeight - (topPad + 68));
    final lockAt = _menusOnlyNow ? 40.0 : math.max(40.0, range - 30);
    final reduce = MediaQuery.of(context).disableAnimations;
    Future<void> go(double to) => reduce
        ? Future.sync(() => pos.jumpTo(to))
        : pos.animateTo(to, duration: const Duration(milliseconds: 320), curve: Curves.easeInOutCubic);
    if (_lock.value >= 0.5 || _lock.status == AnimationStatus.forward) {
      double? end;
      if (_menusOnlyNow) {
        final tabsBox = _tabsKey.currentContext?.findRenderObject() as RenderBox?;
        final stackBox = _stackKey.currentContext?.findRenderObject() as RenderBox?;
        if (tabsBox != null && stackBox != null && tabsBox.attached) {
          end = tabsBox.localToGlobal(Offset.zero, ancestor: stackBox).dy + off - (topPad + 136);
        }
      } else {
        end = range;
      }
      if (end != null && off < end - 1) go(math.min(end, pos.maxScrollExtent));
    } else if (off > 0.5 && off < lockAt) {
      go(0);
    }
  }

  void _onScrollLock() {
    _attachPos();
    if (!_scroll.hasClients || !mounted) return;
    final off = _scroll.offset;
    final topPad = MediaQuery.paddingOf(context).top;
    final range = math.max(1.0, _kHeroHeight - (topPad + 68));
    final lockAt = _menusOnlyNow ? 40.0 : math.max(40.0, range - 30);
    final reduce = MediaQuery.of(context).disableAnimations;
    if (off >= lockAt && _lock.status != AnimationStatus.forward && _lock.value < 1) {
      reduce ? _lock.value = 1 : _lock.forward();
    } else if (off < lockAt - 24 && _lock.status != AnimationStatus.reverse && _lock.value > 0) {
      reduce ? _lock.value = 0 : _lock.reverse();
    }
  }

  bool _menusOnlyNow = false;

  /// Volta a medir as sobreposições (abas presas, subida) depois de cada
  /// layout, não só ao fazer scroll — senão ficam com medidas antigas.
  final _layoutTick = ValueNotifier<int>(0);
  // O conteúdo da página: as medidas a partir dele não dependem do scroll.
  final _contentKey = GlobalKey();

  /// Percentagem do sinal deste parceiro (`partner_deposit_pct`, 191): 100
  /// = sem sinal. Lida ao abrir «Reservar».
  double _depositPct = 30;

  @override
  void dispose() {
    _table?.removeListener(_tableChanged);
    _packageMessage.dispose();
    _scroll.removeListener(_onScrollLock);
    _pos?.isScrollingNotifier.removeListener(_onIdle);
    _lock.dispose();
    _scroll.dispose();
    _layoutTick.dispose();
    super.dispose();
  }

  /// O erro do servidor dito como deve ser no popup da reserva.
  String _requestError(PostgrestException e, {bool quote = false}) => switch (e.code) {
        'P0002' => 'Este parceiro já não está disponível.',
        // Migração 117: contratado em segredo por outro organizador.
        'P0010' => PartnerUnavailableException.message,
        'P0003' => 'Escolhe uma data com pelo menos 7 dias de antecedência.',
        // Migração 103: só um pedido de cada vez por parceiro.
        'P0009' => quote
            ? 'Já pediste orçamento a este parceiro. Só podes pedir outra vez se o pedido ou a reserva for cancelado.'
            : 'Já fizeste um pedido a este parceiro. Só podes pedir outra vez se o pedido ou a reserva for cancelado.',
        _ when e.message.contains('too_few_people') => 'Este pacote pede mais pessoas.',
        _ when e.message.contains('too_many_people') => 'Este pacote não dá para tantas pessoas.',
        _ => quote ? 'Não foi possível enviar o pedido de orçamento.' : 'Não foi possível enviar o pedido.',
      };

  /// Depois de um pedido: o botão passa a «Pedido já enviado».
  void _afterRequest() {
    ref.invalidate(partnerRelationshipStatusProvider(widget.partner.id));
    ref.invalidate(_partnerBookableEventsProvider(widget.partner.id));
  }

  String? _day(ReserveFlowResult r) => r.day?.toIso8601String().split('T').first;

  /// «Pedir este pacote» (188): pacote, extras, pessoas e o resumo. Antes
  /// da migração (função em falta) segue como pedido de orçamento com o
  /// pacote na mensagem. Devolve o `quote_requests.id`.
  Future<String?> _sendPackage(ServicePackage pkg, ReserveFlowResult r) async {
    final summary = [
      'Pacote "${pkg.name}"',
      if (pkg.perPerson) 'para ${r.people} pessoas',
      if (r.extras.isNotEmpty) 'com ${r.extras.map((e) => e.name).join(', ')}',
      if (r.eachPays) '(cada um paga o seu)',
    ].join(' ');
    final note = r.summary();
    Funnel.track('quote_request_start', ref: widget.partner.id);
    final Object? quoteId;
    try {
      quoteId = await supabase.rpc('request_package', params: {
        'p_partner_id': widget.partner.id,
        'p_wedding_id': r.event.id,
        'p_package_id': pkg.id,
        'p_extra_ids': r.extras.map((e) => e.id).toList(),
        'p_people': r.people,
        'p_event_date': _day(r),
        'p_message': note.isEmpty ? null : note,
        if (r.eachPays) 'p_payer_mode': 'each',
      });
    } on PostgrestException catch (e) {
      if (e.code == 'PGRST202' || e.code == '42883') {
        return _sendQuote(r, message: 'Olá! Queremos o ${summary.substring(0, 1).toLowerCase()}${summary.substring(1)}. $note');
      }
      throw ReserveRequestError(_requestError(e));
    } catch (_) {
      throw const ReserveRequestError('Não foi possível enviar o pedido.');
    }
    try {
      await sendQuoteRequestMessage(
        eventId: r.event.id,
        partnerId: widget.partner.id,
        partnerName: widget.partner.name,
        eventDate: r.day,
        message: [summary, if (note.isNotEmpty) note].join('\n'),
      );
    } catch (_) {}
    _afterRequest();
    return quoteId is String ? quoteId : null;
  }

  /// «Reservar mesa» (190): cada um escolhe o seu menu e extras na app; a
  /// reserva não tem sinal.
  /// Pedido de orçamento: o dia, o local e as pessoas vêm do evento; o
  /// parceiro responde com uma proposta.
  Future<String?> _sendQuote(ReserveFlowResult r, {String? message}) async {
    final e = r.event;
    final place = (e.venue?.trim().isNotEmpty == true) ? e.venue!.trim() : e.location?.trim();
    final quoteMessage = message ?? [r.summary(), ?r.message].join('\n');
    Funnel.track('quote_request_start', ref: widget.partner.id);
    for (final slug in widget.partner.categorySlugs) {
      trackInterest(slug, 'quote', partnerId: widget.partner.id);
    }
    final Object? quoteId;
    try {
      quoteId = await supabase.rpc('request_quote', params: {
        'p_partner_id': widget.partner.id,
        'p_wedding_id': e.id,
        'p_event_date': _day(r),
        'p_location': (place == null || place.isEmpty) ? null : place,
        // O parceiro define o preço na proposta (pedido de 2026-09-04).
        'p_budget_min': null,
        'p_budget_max': null,
        'p_message': quoteMessage,
      });
    } on PostgrestException catch (err) {
      throw ReserveRequestError(_requestError(err, quote: true));
    } catch (_) {
      throw const ReserveRequestError('Não foi possível enviar o pedido de orçamento.');
    }
    // A hora fica no pedido (238): aparece no cartão e em «Editar pedido».
    if (quoteId is String && r.startTime != null) {
      try {
        await supabase.rpc('set_quote_request_time', params: {'p_id': quoteId, 'p_start': r.startTime, 'p_end': r.endTime});
      } catch (_) {}
    }
    try {
      await sendQuoteRequestMessage(
        eventId: e.id,
        partnerId: widget.partner.id,
        partnerName: widget.partner.name,
        eventDate: r.day,
        location: (place == null || place.isEmpty) ? null : place,
        message: quoteMessage,
      );
    } catch (_) {}
    _afterRequest();
    return quoteId is String ? quoteId : null;
  }

  @override
  void initState() {
    super.initState();
    _scroll.addListener(_onScrollLock);
    Funnel.track('partner_view', ref: widget.partner.id);
    // Destaques personalizados (155): ver um parceiro = interesse na categoria.
    for (final slug in widget.partner.categorySlugs) {
      trackInterest(slug, 'view', partnerId: widget.partner.id);
    }
  }

  /// Sem sessão: entrar ou criar conta e voltar a esta página.
  void _needAccount() {
    PendingDeepLink.save('/parceiro/${widget.partner.id}');
    context.go('/welcome');
  }

  void _comingSoon(String message) {
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(SnackBar(content: Text(message)));
  }

  Future<void> _openChat({Event? event}) async {
    final pickedEvent = event ?? ref.read(eventControllerProvider).event;
    if (pickedEvent == null || _openingChat) return;
    setState(() => _openingChat = true);
    try {
      final partner = widget.partner;
      final conversationId = await getOrCreateConversation(
        eventId: pickedEvent.id,
        partnerId: partner.id,
      );
      if (!mounted) return;
      context.push(
        '/chat/$conversationId',
        extra: ChatConversation(
          id: conversationId,
          eventId: pickedEvent.id,
          partnerId: partner.id,
          name: partner.name,
          avatarSeed: partner.id,
          avatarUrl: partner.imageUrl,
        ),
      );
    } on PartnerUnavailableException {
      if (mounted) _comingSoon(PartnerUnavailableException.message);
    } catch (_) {
      if (mounted) _comingSoon('Não foi possível abrir o chat.');
    } finally {
      if (mounted) setState(() => _openingChat = false);
    }
  }

  /// Pedir orçamento (só orçamento): o mesmo popup da reserva, que acaba em
  /// «Pedir orçamento».
  Future<void> _requestQuote({String? initialMessage}) => _openFlow(
        kind: reserveKindFor(widget.partner.primaryCategorySlug),
        quote: true,
        reference: widget.partner.quoteOnly ? partnerReference(widget.partner) : null,
        initialMessage: initialMessage,
        send: _sendQuote,
      );

  @override
  Widget build(BuildContext context) {
    final partner = widget.partner;
    final pub = widget.publicView;
    final favorited = !pub &&
        ref.watch(
          favoritePartnersControllerProvider.select(
            (s) => s.partnerIds.contains(partner.id),
          ),
        );
    final responds = responseLabel(ref.watch(partnerPublicStatsProvider(partner.id)).value?.responseMinutes);
    // `null` enquanto a verificação real não responde ainda (ou falha) —
    // tratado como "não deixar enviar", nunca como "livre para pedir",
    // para nunca haver uma janela otimista em que um duplo pedido escapa.
    final relationshipStatus = ref
        .watch(partnerRelationshipStatusProvider(partner.id))
        .maybeWhen(data: (s) => s, orElse: () => null);
    final alreadyRelated =
        !pub && !widget.selectionMode && relationshipStatus != PartnerRelationshipStatus.none;
    // Posso reservar se houver pelo menos um evento reservável (elegível e sem
    // pedido). Mesmo "já relacionado" neste evento, se existir outro evento
    // livre, a zona de reservar reaparece (a Mensagem fica em cima). Enquanto
    // carrega (null) é conservador: não mostra, para nunca piscar um reservar
    // que leve a duplo pedido.
    final bookable = ref.watch(_partnerBookableEventsProvider(partner.id)).maybeWhen(data: (l) => l, orElse: () => null);
    final canReserve = !pub && !widget.selectionMode && bookable != null && bookable.isNotEmpty;
    final summary = ref.watch(publicReviewSummaryForPartnerProvider(partner.id));
    // Os «só para grupos» (269) não aparecem na página: só os grupos os
    // veem, ao escolher os menus da reserva.
    final allPackages = ref
        .watch(partnerPackagesForProvider(partner.id))
        .maybeWhen(data: (p) => p, orElse: () => const <ServicePackage>[]);
    final packages = [for (final x in allPackages) if (!x.groupOnly) x];
    final extras = ref
        .watch(partnerExtrasForProvider(partner.id))
        .maybeWhen(data: (e) => e, orElse: () => const <ServiceExtra>[]);
    // Menus por pessoa (restaurantes, catering): pessoas e «Como escolhem»
    // no topo da carta (190).
    // O link público mostra o mesmo (pedido 2026-12-19: «aplica ao link
    // público sempre as mudanças»).
    final perPersonMenus = !widget.selectionMode && packages.any((p) => p.perPerson);
    // O organizador nunca escolhe o menu de ninguém (pedido do Rafael,
    // 2026-11-20): com menus por pessoa reserva-se a mesa e cada convidado
    // escolhe o seu depois. No perfil os menus só se veem.
    final menusOnly = perPersonMenus && reserveKindFor(partner.primaryCategorySlug) == ReserveKind.mesa;
    _menusOnlyNow = menusOnly;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _layoutTick.value++;
    });
    _eachChooses = menusOnly;
    final portfolio = ref
        .watch(partnerPortfolioForProvider(partner.id))
        .maybeWhen(data: (p) => p, orElse: () => const <PortfolioItem>[]);
    // Primeiro quadrado: o número que faz sentido para a categoria
    // (espaço: capacidade; catering: serve até; florista: arranjos; …).
    final figure = figureForSlug(partner.primaryCategorySlug);
    final isVenue = partner.primaryCategorySlug == 'venue';
    final capacity = isVenue
        ? ref
            .watch(partnerVenueCapacityProvider(partner.id))
            .maybeWhen(data: (c) => c, orElse: () => null)
        : null;
    final keyFigure = ref
        .watch(partnerKeyFigureProvider(partner.id))
        .maybeWhen(data: (v) => v, orElse: () => null);
    final figureValue = capacity ?? keyFigure;

    final photos = <String>[
      ?partner.imageUrl,
      for (final item in portfolio)
        if (item.mediaType == PortfolioMediaType.image) item.mediaUrl,
    ];
    final minPackage = packages.isEmpty
        ? null
        : packages.map((p) => p.price).reduce((a, b) => a < b ? a : b);
    final fromPrice = minPackage ?? partner.startingPrice;

    final figureText = figureValue == null ? null : figure.format(figureValue);
    // Avaliações: a nota média em cima e o nº de avaliações por baixo, numa
    // caixa com contorno (como o Main). Sem avaliações: «—».
    final avgText = summary.count > 0
        ? summary.average.toStringAsFixed(1).replaceAll('.', ',')
        : '—';
    final stats = ref.watch(partnerPublicStatsProvider(partner.id)).value;
    const ink = AppTheme.ink;
    const muted = Color(0xFF57534E);
    // Fundo branco em todas as páginas (regra 2026-11-30).
    const cream = Colors.white;

    Widget sectionTitle(String t, {String? action, VoidCallback? onAction}) => Padding(
          padding: const EdgeInsets.fromLTRB(20, 28, 20, 12),
          child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
            Expanded(child: Text(t, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: ink))),
            if (action != null)
              SnappyTap(
                onTap: onAction,
                child: Text(action, style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.accentOliveDark)),
              ),
          ]),
        );

    // Mockup «Perfil do parceiro» (2026-11-20), tal e qual: foto no topo
    // que encolhe com o scroll e fica fixa (voltar, partilhar, favorito e o
    // resumo do parceiro); cartão de dados; pacotes para escolher; quanto
    // pode custar (só orçamento); portfólio; onde fica; avaliações; e a
    // barra fixa em baixo com o preço e o botão principal.
    final quoteOnly = packages.isEmpty;
    final reference = quoteOnly ? partnerReference(partner) : null;
    final portfolioPhotos = <String>[
      for (final item in portfolio)
        if (item.mediaType == PortfolioMediaType.image) item.mediaUrl,
    ];
    final topPad = MediaQuery.paddingOf(context).top;
    final bottomPad = MediaQuery.paddingOf(context).bottom;
    final selPkgBar = !_eachChooses && _selectedPackage != null && _selectedPackage! < packages.length
        ? packages[_selectedPackage!]
        : null;

    // --- Barra fixa em baixo ---------------------------------------------
    (String, String) defaultBox() => quoteOnly
        ? (reference != null ? ('REFERÊNCIA', '≈ ${euros(reference)}') : ('POR', 'Orçamento'))
        : (fromPrice == null ? ('POR', 'Orçamento') : ('DESDE', euros(fromPrice)));
    var barBox = defaultBox();
    String barLabel;
    VoidCallback? barAction;
    if (widget.selectionMode) {
      barLabel = 'Escolher parceiro';
      barAction = () => Navigator.of(context).pop(partner);
    } else if (pub) {
      if (_eachChooses) barBox = ('MESA', 'Grátis');
      barLabel = _eachChooses ? 'Reservar mesa' : (quoteOnly ? 'Pedir orçamento' : 'Escolher pacote');
      barAction = _needAccount;
    } else if (bookable == null) {
      // Ainda a verificar se dá para reservar: nunca deixa um duplo pedido.
      barLabel = quoteOnly ? 'Pedir orçamento' : 'Escolher pacote';
      barAction = null;
    } else if (_eachChooses && !alreadyRelated) {
      barBox = ('MESA', 'Grátis');
      barLabel = 'Reservar mesa';
      barAction = _requestingQuote ? null : () => _openTableSheet();
    } else if (!canReserve) {
      barLabel = 'Mensagem';
      barAction = _openingChat ? null : _openChat;
    } else if (quoteOnly) {
      barLabel = 'Pedir orçamento';
      barAction = _requestingQuote ? null : () => _requestQuote();
    } else if (_eachChooses) {
      barBox = ('MESA', 'Grátis');
      barLabel = 'Reservar mesa';
      barAction = _requestingQuote ? null : () => _openTableSheet();
    } else if (selPkgBar != null) {
      barBox = (
        selPkgBar.name.toUpperCase(),
        '${selPkgBar.isStartingPrice ? 'desde ' : ''}${euros(selPkgBar.price)}${priceUnitSuffix(selPkgBar.priceUnit)}',
      );
      barLabel = 'Reservar';
      barAction = _requestingQuote
          ? null
          : () => _openReserveSheet(selPkgBar, extras.where((e) => e.appliesTo(selPkgBar.id)).toList());
    } else {
      barLabel = 'Escolher pacote';
      barAction = _scrollToPackages;
    }

    // O estado vai na barra de baixo, em todos os parceiros (pedido
    // 2026-12-19; antes era o aviso por baixo da cabeça): «RESERVADO» (também
    // nas mesas de restaurante, mesmo à espera) ou «ORÇAMENTO PEDIDO», com o
    // evento por baixo. Sem outro evento livre, o botão leva à reserva ou à
    // conversa; com outro evento livre, o botão continua a ser o de reservar.
    if (alreadyRelated && relationshipStatus != null) {
      final ev = ref.watch(eventControllerProvider.select((s) => s.event));
      final evName = ev == null ? 'Este evento' : capFirst(ev.displayNames);
      final mesa = reserveKindFor(partner.primaryCategorySlug) == ReserveKind.mesa;
      final booked = relationshipStatus == PartnerRelationshipStatus.booked || mesa;
      barBox = (booked ? 'RESERVADO' : 'ORÇAMENTO PEDIDO', evName);
      if (!canReserve && bookable != null) {
        if (booked) {
          barLabel = 'Ver reserva';
          barAction = () => context.push('/bookings');
        } else {
          barLabel = 'Ver conversa';
          barAction = _openingChat ? null : _openChat;
        }
      }
    }

    // Blocos da página (pedido 2026-12-19): nos restaurantes com menus por
    // pessoa vão em abas — Menus / Sobre / Avaliações; nos outros, como antes.
    final aboutTop = <Widget>[
                // Eventos onde vai estar e onde já esteve (migração 247).
                PartnerPublicEvents(partnerId: partner.id),
                if (partner.createdAt != null)
                  Padding(
                    padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
                    child: Text('Na À Nossa! desde ${partner.createdAt!.year}',
                        style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                  ),
    ];
    final packagesBlock = <Widget>[
                if (packages.isNotEmpty) ...[
                  KeyedSubtree(
                    key: _packagesKey,
                    child: menusOnly
                        ? Padding(
                            padding: const EdgeInsets.fromLTRB(20, 28, 20, 12),
                            child: Row(children: [
                              const Expanded(child: Text('Menus', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: ink))),
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                                decoration: BoxDecoration(color: const Color(0xFFE6EDE1), borderRadius: BorderRadius.circular(999)),
                                child: const Text('Escolhes depois de reservares',
                                    style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Color(0xFF3F7A4F))),
                              ),
                            ]),
                          )
                        : sectionTitle(
                            'Pacotes',
                            action: canReserve && !_eachChooses ? 'Escolhe um' : '${packages.length} ${packages.length == 1 ? 'pacote' : 'pacotes'}',
                          ),
                  ),
                  // Pessoas e «Quem paga» perguntam-se no pedido de reserva
                  // (mockups «Reservar por categoria», 2026-11-20).
                  RowGroup(flat: true, children: [
                    for (var i = 0; i < packages.length; i++)
                      _PackageRow(
                        package: packages[i],
                        first: i == 0,
                        selected: !_eachChooses && _selectedPackage == i,
                        viewOnly: menusOnly,
                        onTap: widget.selectionMode || menusOnly || widget.ownerView
                            ? null
                            : pub
                                ? _needAccount
                                : !canReserve
                                    ? _openChat
                                    : _eachChooses
                                        ? null
                                        : () => setState(() => _selectedPackage = _selectedPackage == i ? null : i),
                      ),
                  ]),
                  if (menusOnly)
                    const Padding(
                      padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, 10, AppTheme.screenMargin, 0),
                      child: Text(
                        'Só para veres e decidires. Depois de reservares, cada convidado escolhe o seu na app (e tu o teu). Ninguém escolhe pelos outros.',
                        style: TextStyle(fontSize: 13, color: AppTheme.inkMuted, height: 1.4),
                      ),
                    ),
                  if (!widget.selectionMode && canReserve)
                    Padding(
                      padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 12, AppTheme.screenMargin, 0),
                      child: ProfileButton('Pedir orçamento à medida',
                          onTap: _requestingQuote ? null : () => _requestQuote()),
                    ),
                ],
    ];
    final quoteBlock = <Widget>[
                // Só orçamento: quanto pode custar (migração 203).
                if (quoteOnly && reference != null) ...[
                  sectionTitle('Quanto pode custar'),
                  _ReferenceCard(price: reference, note: partner.referenceNote),
                ],
    ];
    final placeBlock = <Widget>[
                // Horário de funcionamento (241): antes de «Onde fica».
                OpeningHoursSection(partnerId: partner.id, titleBuilder: (t) => sectionTitle(t)),
                if (partner.location.isNotEmpty) ...[
                  KeyedSubtree(key: _mapKey, child: sectionTitle('Onde fica')),
                  // Sem caixa branca (B, 2026-11-22); o mapa é o do Google.
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                      ClipRRect(
                        borderRadius: BorderRadius.circular(16),
                        child: VenueMap(label: partner.name, address: partner.location, height: 140),
                      ),
                      const SizedBox(height: 12),
                      Text(partner.name, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: ink)),
                      const SizedBox(height: 2),
                      Text(partner.location, style: const TextStyle(fontSize: 13, color: muted)),
                      const SizedBox(height: 12),
                      ProfileButton('Abrir mapa', onTap: () => showNavigationSheet(context, label: partner.name, address: partner.location)),
                    ]),
                  ),
                ],
    ];
    final reviewsBlock = <Widget>[
                KeyedSubtree(key: _reviewsKey, child: const SizedBox.shrink()),
                _ReviewsSection(
                  partnerId: partner.id,
                  partnerName: partner.name,
                  partnerAvatarUrl: partner.imageUrl,
                  title: (count, action, onAction) => sectionTitle('Avaliações', action: action, onAction: onAction),
                ),
    ];
    // As secções dos extras (269): as fixas e as que o restaurante criou,
    // vazias não aparecem; as partes ficam por baixo, pela ordem.
    final structure = ref.watch(partnerExtraStructureProvider(partner.id)).value;
    final menuSections = [
      for (final s in ExtraLayout(extras: extras, groups: structure?.$1 ?? const [], placements: structure?.$2 ?? const [])
          .sections(hideEmpty: true))
        (s.label, s.all),
    ];
    final table = menusOnly && !pub ? _table : null;
    final tableMenus = table == null ? const <ServicePackage>[] : _tableMenus(table, allPackages);
    final menusTab = table != null
        ? _tableMenusTab(table, tableMenus, ref.watch(partnerPackageLinksForProvider(partner.id)).value ?? const [],
            ExtraLayout(extras: extras, groups: structure?.$1 ?? const [], placements: structure?.$2 ?? const []))
        : <Widget>[
      KeyedSubtree(key: _packagesKey, child: const SizedBox(height: 8)),
      RowGroup(flat: true, children: [
        for (var i = 0; i < packages.length; i++)
          _PackageRow(
            package: packages[i],
            first: i == 0,
            selected: false,
            viewOnly: true,
            onTap: () => _openMenu(packages[i], canReserve: canReserve, pub: pub),
          ),
      ]),
      // Depois do menu: entradas, bebidas e sobremesas (258).
      for (final (label, list) in menuSections) ...[
        Padding(
          padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 24, AppTheme.screenMargin, 4),
          child: Text(label.toUpperCase(),
              style: const TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
        ),
        RowGroup(flat: true, children: [
          for (final (i, e) in list.indexed) _ExtraInfoRow(extra: e, first: i == 0),
        ]),
      ],
      const Padding(
        padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, 14, AppTheme.screenMargin, 0),
        child: Text('Cada pessoa escolhe o seu menu depois de reservar.',
            style: TextStyle(fontSize: 13, color: AppTheme.inkMuted, height: 1.4)),
      ),
    ];

    Widget infoTabs() => LineTabs(
          tabs: const [LineTab('Menus'), LineTab('Sobre'), LineTab('Avaliações')],
          selected: _infoTab,
          onSelect: (i) => setState(() => _infoTab = i),
        );

    // 16b: os menus contam-se na barra («6 DE 6 MENUS 103 €» e «Continuar»).
    if (table != null) {
      final n = table.menuCount;
      final missing = table.eachPays ? (n == 0 ? 1 : 0) : table.people - n;
      final mt = table.menusTotal(tableMenus);
      barBox = ('$n DE ${table.people} MENUS', mt == mt.roundToDouble() ? euros(mt) : euros(mt, cents: true));
      barLabel = missing > 0 ? (table.eachPays ? 'Escolhe o teu menu' : 'Faltam $missing ${missing == 1 ? 'menu' : 'menus'}') : 'Continuar';
      barAction = missing > 0 ? null : () => _openTableChoose(table, tableMenus);
    }

    void toggleFavorite() {
                if (!favorited) {
                  for (final slug in partner.categorySlugs) {
                    trackInterest(slug, 'favorite', partnerId: partner.id);
                  }
                }
                final fav = ref.read(favoritePartnersControllerProvider.notifier);
                fav.toggle(partner.id);
                if (favorited) {
                  showUndoToast(context, 'Tirado dos favoritos', onUndo: () => fav.toggle(partner.id));
                }
              }

    return Material(
      color: cream,
      child: Stack(
        key: _stackKey,
        children: [
          SingleChildScrollView(
            controller: _scroll,
            padding: EdgeInsets.only(bottom: bottomPad + 130),
            // Abas curtas (Avaliações, Sobre): a página desce sempre o
            // suficiente para as abas prenderem (pedido 2027-01-02).
            child: ConstrainedBox(
              constraints: BoxConstraints(minHeight: menusOnly ? MediaQuery.sizeOf(context).height + 360 : 0),
              child: Column(
              key: _contentKey,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                // Lugar da foto do topo (a foto está fixa por cima, no Stack).
                const SizedBox(height: _kHeroHeight),
                Padding(
                  padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
                  child: _PartnerHeadCard(
                    partner: partner,
                    morphScroll: _scroll,
                    morphAnim: _morphAnim,
                    morph: _morphNow,
                    fadeGroup: menusOnly,
                    showAchievements: !menusOnly,
                    logoKey: _headLogoKey,
                    nameKey: _headNameKey,
                    priceBox: PriceBox(defaultBox().$1, defaultBox().$2, outlined: true),
                    ratingText: summary.count > 0 ? avgText : null,
                    reviewCount: summary.count,
                    responds: responds,
                    figureText: figureText,
                    // Horário logo por baixo da nota e as fotos antes dos
                    // botões (pedido 2026-12-19: «falta as imagens»).
                    afterRating: [
                      OpeningHoursInline(partnerId: partner.id, padding: const EdgeInsets.only(top: 8)),
                    ],
                    beforeButtons: [
                      if (portfolioPhotos.isNotEmpty) ...[
                        const SizedBox(height: 14),
                        KeyedSubtree(
                          key: _portfolioKey,
                          child: _PhotoStrip(photos: portfolioPhotos, onTap: (i) => _openPhotos(portfolioPhotos, i)),
                        ),
                      ],
                    ],
                    stats: [
                      (avgText, 'Nota'),
                      ('${stats?.followers ?? 0}', 'Seguidores'),
                      ('${stats?.eventsDone ?? 0}', 'Eventos'),
                    ],
                    buttons: widget.ownerView
                        ? widget.ownerButtons
                        : widget.selectionMode
                        ? null
                        : _PartnerFollow(
                            partnerId: partner.id,
                            outlined: false,
                            onNeedAccount: pub ? _needAccount : null,
                            second: ProfileButton(
                              'Mensagem',
                              onTap: pub ? _needAccount : (_openingChat ? null : _openChat),
                            ),
                          ),
                  ),
                ),
                if (!menusOnly) ...[
                  ...aboutTop,
                  ...packagesBlock,
                  ...quoteBlock,
                  ...placeBlock,
                  ...reviewsBlock,
                ] else ...[
                  if (table != null) _tableBox(table),
                  const SizedBox(height: 18),
                  KeyedSubtree(key: _tabsKey, child: infoTabs()),
                  // Com o topo preso, a lista desce até 40 abaixo das abas
                  // (por baixo do esbatido), animado com a subida.
                  AnimatedBuilder(
                    animation: _morphAnim,
                    builder: (context, _) => SizedBox(height: 28 * _morphNow()),
                  ),
                  if (_infoTab == 0) ...menusTab,
                  if (_infoTab == 1) ...[...aboutTop, ...placeBlock],
                  if (_infoTab == 2) ...reviewsBlock,
                ],
                if (pub)
                  const Padding(
                    padding: EdgeInsets.fromLTRB(20, 16, 20, 0),
                    child: Text(
                      '"Seguir" e "Pedir orçamento" pedem para entrar ou criar conta, e voltam a esta página.',
                      textAlign: TextAlign.center,
                      style: TextStyle(fontSize: 13, color: AppTheme.inkMuted),
                    ),
                  ),
                if (widget.ownerFooter.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: widget.ownerFooter),
                  ),
              ],
            ),
            ),
          ),
          // Abas presas por baixo do topo reduzido ao descer (só restaurantes).
          if (menusOnly)
            AnimatedBuilder(
              animation: Listenable.merge([_scroll, _layoutTick]),
              builder: (context, _) {
                final tabsBox = _tabsKey.currentContext?.findRenderObject() as RenderBox?;
                final stackBox = _stackKey.currentContext?.findRenderObject() as RenderBox?;
                // Por baixo do topo preso e da caixa (56 + 12).
                final pin = topPad + 68 + 68;
                if (tabsBox == null || stackBox == null || !tabsBox.attached) return const SizedBox.shrink();
                final y = tabsBox.localToGlobal(Offset.zero, ancestor: stackBox).dy;
                if (y > pin) return const SizedBox.shrink();
                return Positioned(
                  left: 0,
                  right: 0,
                  top: pin,
                  child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                    ColoredBox(color: Colors.white, child: infoTabs()),
                    const IgnorePointer(child: TopFade()),
                  ]),
                );
              },
            ),
          // Topo fixo: a foto encolhe de 300 até à faixa dos botões e fica.
          Positioned(
            left: 0,
            right: 0,
            top: 0,
            child: _PartnerHero(
              scroll: _scroll,
              partner: partner,
              photo: photos.isEmpty ? null : photos.first,
              topPad: topPad,
              metaLine: [
                partner.primaryCategoryLabel,
                if (partner.location.isNotEmpty) partner.location.split(', ').first,
              ].join(', '),
              favorited: favorited,
              publicView: pub,
              overMap: widget.overMap,
              lockLogoKey: _lockLogoKey,
              lockNameKey: _lockNameKey,
              morph: _morphNow,
              anim: _morphAnim,
              achievementsOnCover: menusOnly,
              heartBelow: widget.overMap || menusOnly,
              ownerActions: widget.ownerView ? widget.ownerActions : null,
              onBack: () => Navigator.of(context).canPop() ? Navigator.of(context).pop() : context.go('/partners'),
              onShare: () => _share(partner),
              onFavorite: toggleFavorite,
            ),
          ),
          // O logótipo e o nome sobem da cabeça até ao lado da seta e
          // encolhem (76 → 52, 20 → 16), a acompanhar o dedo; ao subir,
          // voltam ao sítio (regra 2026-12-27).
          Positioned.fill(
            child: IgnorePointer(
              child: AnimatedBuilder(
                animation: Listenable.merge([_scroll, _layoutTick, _lock]),
                builder: (context, _) {
                  final t = _morphNow();
                  if (t <= 0) return const SizedBox.shrink();
                  final stackBox = _stackKey.currentContext?.findRenderObject() as RenderBox?;
                  Rect? rectOf(GlobalKey k) {
                    final b = k.currentContext?.findRenderObject() as RenderBox?;
                    if (b == null || stackBox == null || !b.attached || !b.hasSize) return null;
                    return b.localToGlobal(Offset.zero, ancestor: stackBox) & b.size;
                  }
                  // Restaurantes: parte do sítio da cabeça com a página no
                  // topo e vai direito ao lado da seta, ao ritmo da subida
                  // (não ao do dedo, que passaria por cima do topo).
                  // Parte do sítio onde estão agora e vai sozinho até ao lado da seta.
                  final fromLogo = rectOf(_headLogoKey);
                  final fromName = rectOf(_headNameKey);
                  final toLogo = rectOf(_lockLogoKey), toName = rectOf(_lockNameKey);
                  if (fromLogo == null || toLogo == null || fromName == null || toName == null) {
                    return const SizedBox.shrink();
                  }
                  final e = t;
                  final logo = Rect.lerp(fromLogo, toLogo, e)!;
                  final name = Rect.lerp(fromName, toName, e)!;
                  final fs = 20 + (16 - 20) * e;
                  return Stack(children: [
                    Positioned(left: logo.left, top: logo.top, child: _partnerLogo(partner, logo.width)),
                    Positioned(
                      left: name.left,
                      top: name.top,
                      width: name.width,
                      child: Row(children: [
                        Flexible(
                          child: Text(capFirst(partner.name),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: TextStyle(fontSize: fs, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                        ),
                        const SizedBox(width: 4),
                        VerifiedBadge(partner),
                      ]),
                    ),
                  ]);
                },
              ),
            ),
          ),
          // Sem os atalhos para as secções por baixo do topo reduzido
          // (pedido 2026-11-23).
          // Barra fixa: a largura das caixas de conteúdo e os cantos da navbar.
          if (!widget.ownerView)
            Positioned(
              left: AppTheme.screenMargin,
              right: AppTheme.screenMargin,
              bottom: (bottomPad > 20 ? bottomPad : 20),
              child: _BottomBar(box: barBox, label: barLabel, onTap: barAction, favorited: widget.overMap || menusOnly ? favorited : null, onFavorite: toggleFavorite),
            ),
        ],
      ),
    );
  }

  final _packagesKey = GlobalKey();
  final _portfolioKey = GlobalKey();
  final _mapKey = GlobalKey();
  final _reviewsKey = GlobalKey();

  void _scrollToPackages() {
    final ctx = _packagesKey.currentContext;
    if (ctx == null) return;
    Scrollable.ensureVisible(
      ctx,
      duration: const Duration(milliseconds: 450),
      curve: Curves.easeOutCubic,
      alignmentPolicy: ScrollPositionAlignmentPolicy.explicit,
      alignment: 0.12,
    );
  }

  /// Fotos do portfólio a toda a largura, dentro de um popup.
  void _openPhotos(List<String> photos, int start) {
    showIslandSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => SizedBox(
        height: MediaQuery.sizeOf(ctx).height * 0.62,
        child: PageView.builder(
          controller: PageController(initialPage: start),
          itemCount: photos.length,
          itemBuilder: (context, i) => InteractiveViewer(
            child: SizedNetworkImage(photos[i], fit: BoxFit.contain,
                errorBuilder: (context, error, stackTrace) => const SizedBox.shrink()),
          ),
        ),
      ),
    );
  }

  /// O popup de reservar e pagar (pranchetas «FPay», 2026-11-27): evento
  /// (ou um novo), dia, hora, o que falta saber, extras, «Está certo?» com
  /// «Desliza para pagar» e o fim. Sair pergunta antes (DESIGN.md §6.1).
  Future<void> _openFlow({
    required ReserveKind kind,
    ServicePackage? package,
    List<ServiceExtra> extras = const [],
    bool quote = false,
    double? reference,
    String? initialMessage,
    required ReserveSender send,
  }) async {
    if (_requestingQuote) return;
    setState(() => _requestingQuote = true);
    List<Event> events;
    try {
      events = await ref.read(_partnerBookableEventsProvider(widget.partner.id).future);
    } catch (_) {
      events = const [];
    }
    if (!quote && package != null) {
      try {
        final pct = await supabase.rpc('partner_deposit_pct', params: {'p_partner_id': widget.partner.id});
        if (pct is num) _depositPct = pct.toDouble();
      } catch (_) {}
    }
    if (!mounted) return;
    setState(() => _requestingQuote = false);
    final outcome = await showIslandSheet<ReserveOutcome>(
      confirmExit: true,
      context: context,
      isScrollControlled: true,
      builder: (ctx) => ReserveFlowSheet(
        partnerId: widget.partner.id,
        partnerName: widget.partner.name,
        partnerImage: widget.partner.imageUrl,
        kind: kind,
        restaurant: widget.partner.primaryCategorySlug == 'restaurants',
        package: package,
        events: events,
        extras: extras,
        depositPct: _depositPct,
        quote: quote,
        reference: reference,
        initialMessage: initialMessage,
        responds: responseLabel(ref.read(partnerPublicStatsProvider(widget.partner.id)).value?.responseMinutes),
        onRequest: (r) {
          if (mounted) {
            setState(() {
              _selectedExtras.clear();
            });
          }
          return send(r);
        },
      ),
    );
    // Avisos dos pagamentos e do dia da reserva (só se ainda não estão ligados).
    if (outcome != null && mounted) await askPushForReservation(context);
    if (outcome != null && outcome.openChat && mounted) await _openChat(event: outcome.event);
    if (outcome != null && outcome.openBooking && mounted) context.push('/bookings');
  }

  /// «Reservar» com o pacote escolhido.
  Future<void> _openReserveSheet(ServicePackage pkg, List<ServiceExtra> pkgExtras) => _openFlow(
        kind: reserveKindFor(widget.partner.primaryCategorySlug),
        package: pkg,
        extras: pkgExtras,
        send: (r) => _sendPackage(pkg, r),
      );

  /// 18 «Reservar mesa» (274): o dia, a hora, as pessoas e quem paga; depois
  /// os menus escolhem-se aqui por quantidade (16b) e o resto no 17 e 20.
  Future<void> _openTableSheet() async {
    if (_requestingQuote) return;
    List<Event> events;
    try {
      events = await ref.read(_partnerBookableEventsProvider(widget.partner.id).future);
    } catch (_) {
      events = const [];
    }
    if (!mounted) return;
    final today = DateTime.now();
    final upcoming = [
      for (final e in events)
        if (e.eventDate == null || !e.eventDate!.isBefore(DateTime(today.year, today.month, today.day))) e,
    ];
    final p = widget.partner;
    final d = await showTableReserveSheet(
      context,
      partnerId: p.id,
      partnerName: p.name,
      partnerImage: p.imageUrl,
      partnerCity: p.location.isEmpty ? null : p.location.split(', ').first,
      events: upcoming,
      initial: _table,
    );
    if (d == null || !mounted) return;
    if (!identical(d, _table)) {
      _table?.removeListener(_tableChanged);
      d.addListener(_tableChanged);
      // «Reservar com este menu»: já vem um.
      final pre = await readMenuPrepick(p.id);
      if (pre != null && d.menus.isEmpty) d.setMenu(pre, 1);
    }
    // Menos pessoas do que menus: tira-se do fim.
    var over = d.menuCount - d.people;
    for (final k in d.menus.keys.toList().reversed) {
      if (over <= 0) break;
      final q = d.menus[k]!;
      final take = q < over ? q : over;
      d.setMenu(k, q - take);
      over -= take;
    }
    setState(() {
      _table = d;
      _infoTab = 0;
    });
  }

  /// Os menus que se podem escolher nesta reserva: nos grupos, os de grupo
  /// (só esses com «Grupos só com menu de grupo»); fora deles, sem os «só
  /// para grupos».
  List<ServicePackage> _tableMenus(TableDraft t, List<ServicePackage> all) {
    final perPerson = [for (final p in all) if (p.perPerson && !p.isStartingPrice) p];
    if (!t.isGroup) return [for (final p in perPerson) if (!p.groupOnly) p];
    if (t.groupMenusOnly) {
      final g = [for (final p in perPerson) if (p.isGroup) p];
      if (g.isNotEmpty) return g;
    }
    return perPerson;
  }

  /// A caixa verde do 16b: o dia, a hora, as pessoas, quem paga e «Mudar».
  Widget _tableBox(TableDraft t) => Padding(
        padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
        child: Container(
          padding: const EdgeInsets.fromLTRB(14, 12, 12, 12),
          decoration: BoxDecoration(
            color: const Color(0xFFF1F6F2),
            borderRadius: BorderRadius.circular(6),
            border: Border.all(color: const Color(0xFFE2EDE5)),
          ),
          child: Row(children: [
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('${tableDay(t.date)} ${t.time}, ${t.people} ${t.people == 1 ? 'pessoa' : 'pessoas'}',
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                const SizedBox(height: 2),
                Text(
                  t.eachPays
                      ? 'Cada um o seu: escolhe o teu e o de quem trazes'
                      : 'Pagas tu: escolhe ${t.people == 1 ? 'o menu' : 'os ${t.people} menus'}',
                  style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted),
                ),
              ]),
            ),
            const SizedBox(width: 12),
            _SmallOutline('Mudar', onTap: _openTableSheet),
          ]),
        ),
      );

  /// 16b / 16b′: os menus com o «−» e o «+».
  List<Widget> _tableMenusTab(TableDraft t, List<ServicePackage> menus, List<PackageLink> links, ExtraLayout layout) {
    final full = t.menuCount >= t.people;
    return [
      if (t.isGroup) ...[
        Padding(
          padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
          child: Container(
            padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
            decoration: BoxDecoration(color: const Color(0xFFF1F6F2), borderRadius: BorderRadius.circular(6)),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('Para ${t.people} pessoas, menus de grupo',
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              const SizedBox(height: 2),
              Text(
                t.groupMenusOnly
                    ? 'A ${t.partnerName} pede um menu de grupo a partir de ${t.groupThreshold} pessoas.'
                    : 'A partir de ${t.groupThreshold} pessoas, os menus de grupo têm o preço de grupo.',
                style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted),
              ),
            ]),
          ),
        ),
        const Padding(
          padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, 24, AppTheme.screenMargin, 0),
          child: Text('MENUS DE GRUPO',
              style: TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
        ),
      ],
      KeyedSubtree(key: _packagesKey, child: const SizedBox(height: 8)),
      Padding(
        padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
        child: Column(children: [
          for (final (i, p) in menus.indexed)
            _QtyMenuRow(
              package: p,
              first: i == 0,
              group: t.isGroup,
              groupExtras: t.isGroup ? layout.groupIncludesNames(p.id, links) : const [],
              qty: t.menus[p.id] ?? 0,
              canAdd: !full,
              onTap: () => showIslandSheet<bool>(
                context: context,
                isScrollControlled: true,
                builder: (ctx) => _MenuSheet(package: p, canReserve: false),
              ),
              onChanged: (q) => t.setMenu(p.id, q),
            ),
          const Divider(height: 1, thickness: 1, color: AppTheme.line),
        ]),
      ),
      Padding(
        padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 14, AppTheme.screenMargin, 0),
        child: Text(
          t.isGroup
              ? 'Toca num menu para ver o que inclui. Quem tem a app pode trocar o seu depois, por outro destes.'
              : 'Toca num menu para ver o que inclui. Quem tem a app pode trocar o seu depois.',
          style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted, height: 1.4),
        ),
      ),
    ];
  }

  /// «Continuar» do 16b: os extras de cada menu, o «Para dividir» e o
  /// resumo (17, 17e, 20).
  Future<void> _openTableChoose(TableDraft t, List<ServicePackage> menus) async {
    await context.push('/reservar-mesa', extra: TableChooseArgs(draft: t, menus: menus));
    if (!mounted) return;
    // Saiu pelo «×» (17i): sem a caixa da reserva.
    if (t.cancelled) {
      t.removeListener(_tableChanged);
      setState(() => _table = null);
      return;
    }
    // Reservada: a página volta ao normal (o estado vai na barra de baixo).
    if (t.result != null) {
      t.removeListener(_tableChanged);
      setState(() => _table = null);
      ref.invalidate(partnerRelationshipStatusProvider(widget.partner.id));
      ref.invalidate(_partnerBookableEventsProvider(widget.partner.id));
    }
  }

  /// Popup do menu (opção 1, pedido 2026-12-19): o que inclui e
  /// «Reservar com este menu» — fica escolhido para mim quando for escolher.
  Future<void> _openMenu(ServicePackage pkg, {required bool canReserve, required bool pub}) async {
    final go = await showIslandSheet<bool>(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => _MenuSheet(package: pkg, canReserve: canReserve || pub),
    );
    if (go != true || !mounted) return;
    // Guarda-se antes de pedir a conta: no link público, depois de entrar,
    // o menu já vem escolhido.
    await saveMenuPrepick(widget.partner.id, pkg.id);
    if (!mounted) return;
    if (pub) {
      _needAccount();
      return;
    }
    await _openTableSheet();
  }

  Future<void> _share(Partner partner) async {
    final link = publicLink('/parceiro/${partner.id}');
    try {
      await SharePlus.instance.share(ShareParams(text: '${partner.name} na À Nossa!: $link', subject: partner.name));
    } catch (_) {
      await Clipboard.setData(ClipboardData(text: link));
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Link copiado.')));
    }
  }
}

/// Avaliações publicadas do parceiro (`reviews`, 045_reviews.sql) —
/// mostra o nome e foto do casal autor (`get_review_authors()`,
/// `069_public_review_authors.sql`) a QUALQUER visitante do
/// Marketplace, pedido explícito do utilizador (2026-09-13), confirmado
/// mesmo sabendo que expõe isso além de a quem tem uma relação real com
/// o casal (o próprio parceiro avaliado).
class _ReviewsSection extends ConsumerStatefulWidget {
  final String partnerId;
  final String partnerName;
  final String? partnerAvatarUrl;

  /// Título "Avaliações" com "Ver todas (N)" (mockup).
  final Widget Function(int count, String? action, VoidCallback? onAction) title;

  const _ReviewsSection({required this.partnerId, required this.partnerName, this.partnerAvatarUrl, required this.title});

  @override
  ConsumerState<_ReviewsSection> createState() => _ReviewsSectionState();
}

class _ReviewsSectionState extends ConsumerState<_ReviewsSection> {
  bool _all = false;

  @override
  Widget build(BuildContext context) {
    final reviews = ref.watch(publicReviewsForPartnerProvider(widget.partnerId)).value ?? const <Review>[];
    final shown = _all ? reviews : reviews.take(1).toList();
    final count = reviews.length;
    final avg = count == 0 ? 0.0 : reviews.fold<int>(0, (t, r) => t + r.rating) / count;
    // Mockup (2026-11-20): «Experiência geral» com a nota grande e quantas
    // avaliações há de cada número de estrelas, em barras verdes.
    return SmoothSize(child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      // 16g: a minha avaliação em cima, com «Editar» (só para quem já foi).
      _MyReviewBlock(partnerId: widget.partnerId),
      widget.title(
        count,
        count > 1 && !_all ? 'Ver todas ($count)' : null,
        () => setState(() => _all = true),
      ),
      if (reviews.isEmpty)
        const Padding(
          padding: EdgeInsets.symmetric(horizontal: 20),
          child: Text('Ainda sem avaliações.',
              style: TextStyle(fontSize: 14, color: Color(0xFF57534E))),
        )
      else ...[
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20),
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Row(children: [
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  const Text('Experiência geral', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                  Text('Com base em $count ${count == 1 ? 'avaliação' : 'avaliações'}',
                      style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                ]),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: AppTheme.ink, width: 1.5),
                ),
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  const Icon(Hi.star, size: 22, color: AppTheme.ink),
                  const SizedBox(width: 8),
                  Text(avg.toStringAsFixed(1).replaceAll('.', ','),
                      style: const TextStyle(fontSize: 40, height: 1, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                ]),
              ),
            ]),
            const SizedBox(height: 16),
            for (var star = 5; star >= 1; star--)
              Padding(
                padding: EdgeInsets.only(bottom: star > 1 ? 10 : 0),
                child: Builder(builder: (context) {
                  final n = reviews.where((r) => r.rating == star).length;
                  return Row(children: [
                    SizedBox(
                      width: 72,
                      child: Text('$star ${star == 1 ? 'estrela' : 'estrelas'}',
                          style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                    ),
                    Expanded(
                      child: Container(
                        height: 10,
                        decoration: BoxDecoration(color: const Color(0xFFD9D9D9), borderRadius: BorderRadius.circular(5)),
                        alignment: Alignment.centerLeft,
                        child: FractionallySizedBox(
                          widthFactor: n / count,
                          child: Container(
                            decoration: BoxDecoration(color: AppTheme.accentOliveDark, borderRadius: BorderRadius.circular(5)),
                          ),
                        ),
                      ),
                    ),
                    SizedBox(
                      width: 28,
                      child: Text('$n',
                          textAlign: TextAlign.right,
                          style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                    ),
                  ]);
                }),
              ),
            // Os comentários no mesmo cartão, por baixo de uma linha
            // (mockup «Perfil do parceiro», 2026-11-20).
            for (final r in shown) ...[
              const SizedBox(height: 16),
              ReviewTile(review: r, partnerName: widget.partnerName, partnerAvatarUrl: widget.partnerAvatarUrl, embedded: true),
            ],
          ]),
        ),
      ],
    ]));
  }
}

/// Seguidores, amigos que seguem e o botão Seguir / A seguir.
class _PartnerFollow extends ConsumerStatefulWidget {
  final String partnerId;

  /// Página pública sem sessão: o botão pede para entrar.
  final VoidCallback? onNeedAccount;

  /// Segundo botão ao lado de "Seguir" (mockup: "Mensagem").
  final Widget? second;

  /// «Seguir» com contorno (o botão principal é o da barra de baixo).
  final bool outlined;
  const _PartnerFollow({required this.partnerId, this.onNeedAccount, this.second, this.outlined = false});

  @override
  ConsumerState<_PartnerFollow> createState() => _PartnerFollowState();
}

class _PartnerFollowState extends ConsumerState<_PartnerFollow> {
  bool _busy = false;
  // Otimista (2026-11-25): o botão muda logo; volta atrás se falhar.
  bool? _following;

  @override
  Widget build(BuildContext context) {
    if (widget.onNeedAccount != null) {
      final followers = ref.watch(partnerPublicStatsProvider(widget.partnerId)).value?.followers ?? 0;
      return Padding(
        padding: EdgeInsets.zero,
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          if (followers > 0) ...[
            Text('Seguido por $followers ${followers == 1 ? 'pessoa' : 'pessoas'} na À Nossa!',
                style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
            const SizedBox(height: 12),
          ],
          Row(children: [
            Expanded(child: ProfileButton('Seguir', dark: !widget.outlined, onTap: widget.onNeedAccount)),
            if (widget.second != null) ...[const SizedBox(width: 8), Expanded(child: widget.second!)],
          ]),
        ]),
      );
    }
    final info = ref.watch(partnerFollowInfoProvider(widget.partnerId)).value;
    if (info == null) {
      return widget.second == null
          ? const SizedBox.shrink()
          : widget.second!;
    }
    return Padding(
      padding: EdgeInsets.zero,
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        if (info.friends.isNotEmpty) ...[
          FollowedByRow(people: info.friends, text: followedByLine(info.friends, info.friendsCount, female: false)),
          const SizedBox(height: 14),
        ],
        Row(children: [
          Expanded(
            child: ProfileButton(
              (_following ?? info.iFollow) ? 'A seguir' : 'Seguir',
              dark: !(_following ?? info.iFollow) && !widget.outlined,
              onTap: _busy
                  ? null
                  : () async {
                      final next = !(_following ?? info.iFollow);
                      setState(() {
                        _busy = true;
                        _following = next;
                      });
                      try {
                        await followPartner(widget.partnerId, next);
                        ref.invalidate(partnerFollowInfoProvider(widget.partnerId));
                      } catch (_) {
                        if (mounted) setState(() => _following = !next);
                        if (mounted) {
                          ScaffoldMessenger.of(context)
                              .showSnackBar(const SnackBar(content: Text('Não foi possível. Tenta outra vez.')));
                        }
                      } finally {
                        if (mounted) setState(() => _busy = false);
                      }
                    },
            ),
          ),
          if (widget.second != null) ...[const SizedBox(width: 8), Expanded(child: widget.second!)],
        ]),
      ]),
    );
  }
}


/// Página pública do parceiro (`/parceiro/:id`, link "Partilhar perfil",
/// 2026-11-12). Abre sem sessão; com sessão é o perfil de sempre.
class PublicPartnerScreen extends ConsumerWidget {
  final String id;
  const PublicPartnerScreen({super.key, required this.id});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final signedIn = ref.watch(authControllerProvider.select((s) => s.status == AuthStatus.active));
    final async = ref.watch(partnerByIdProvider(id));
    return async.when(
      loading: () => const SkeletonProfilePage(),
      error: (e, st) => const _PartnerUnavailable(),
      data: (p) => p == null ? const _PartnerUnavailable() : PartnerDetailScreen(partner: p, publicView: !signedIn),
    );
  }
}

class _PartnerUnavailable extends StatelessWidget {
  const _PartnerUnavailable();

  @override
  Widget build(BuildContext context) => Scaffold(
        backgroundColor: AppTheme.background,
        body: Center(
          child: Padding(
            padding: const EdgeInsets.all(32),
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              const Text('Este parceiro não está disponível.',
                  textAlign: TextAlign.center,
                  style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              const SizedBox(height: 16),
              ProfileButton('Ir para a À Nossa!', dark: true, onTap: () => context.go('/welcome')),
            ]),
          ),
        ),
      );
}

/// Cartão de um pacote no perfil (mockup «Perfis dos parceiros»,
/// 2026-11-15): branco com o círculo por escolher; verde quando escolhido.
class PackageChoiceCard extends StatelessWidget {
  final ServicePackage package;
  final bool selected;
  final VoidCallback? onTap;
  const PackageChoiceCard({required this.package, required this.selected, this.onTap});

  @override
  Widget build(BuildContext context) {
    final fg = selected ? Colors.white : AppTheme.ink;
    final mu = selected ? Colors.white.withValues(alpha: 0.85) : AppTheme.inkMuted;
    final price = '${package.isStartingPrice ? 'desde ' : ''}${euros(package.price)}${priceUnitSuffix(package.priceUnit)}';
    return Semantics(
      button: true,
      selected: selected,
      child: SnappyTap(
        onTap: onTap,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 160),
          padding: const EdgeInsets.all(16),
          decoration: selected
              ? BoxDecoration(color: AppTheme.accentOliveDark, borderRadius: BorderRadius.circular(22))
              : softCard(radius: 22),
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Container(
              width: 24,
              height: 24,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: selected ? Colors.white : null,
                border: selected ? null : Border.all(color: const Color(0xFFCFC8B8), width: 1.5),
              ),
              child: selected ? Icon(Hi.check, size: 16, color: AppTheme.accentOliveDark) : null,
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Expanded(child: Text(package.name, style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: fg))),
                  const SizedBox(width: 10),
                  Text(price, style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: fg)),
                ]),
                if (package.description.trim().isNotEmpty) ...[
                  const SizedBox(height: 4),
                  Text(package.description.trim(), style: TextStyle(fontSize: 13, height: 1.4, color: mu)),
                ],
                // «Inclui / Não inclui» do parceiro, no pacote escolhido (188).
                if (selected && package.includes.isNotEmpty) ...[
                  Container(height: 1, margin: const EdgeInsets.symmetric(vertical: 10), color: Colors.white.withValues(alpha: 0.3)),
                  const Text('INCLUI', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, letterSpacing: 2, color: Colors.white)),
                  const SizedBox(height: 4),
                  for (final l in package.includes)
                    Padding(
                      padding: const EdgeInsets.only(top: 3),
                      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        const Padding(padding: EdgeInsets.only(top: 7, right: 8), child: CircleAvatar(radius: 2.5, backgroundColor: Colors.white)),
                        Expanded(child: Text(l, style: const TextStyle(fontSize: 13, height: 1.4, color: Colors.white))),
                      ]),
                    ),
                  if (package.excludes != null) ...[
                    const SizedBox(height: 6),
                    Text('NÃO INCLUI: ${package.excludes}', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: mu)),
                  ],
                ],
              ]),
            ),
          ]),
        ),
      ),
    );
  }
}

/// Linha de um extra: nome, o que é, preço e o botão + / ✓ (188).
class ExtraChoiceRow extends StatelessWidget {
  final ServiceExtra extra;
  final bool on;
  final bool last;
  final VoidCallback onTap;
  const ExtraChoiceRow({required this.extra, required this.on, required this.last, required this.onTap});

  @override
  Widget build(BuildContext context) => Semantics(
        button: true,
        selected: on,
        child: SnappyTap(
          onTap: onTap,
          child: Container(
            padding: const EdgeInsets.symmetric(vertical: 12),
            decoration: BoxDecoration(border: last ? null : const Border(bottom: BorderSide(color: Color(0xFFD9D9D9)))),
            child: Row(children: [
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(extra.name, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                  if (extra.details.isNotEmpty)
                    Text(extra.details.join(', '), style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                ]),
              ),
              const SizedBox(width: 10),
              Text('+${euros(extra.price)}${priceUnitSuffix(extra.priceUnit)}',
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              const SizedBox(width: 10),
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: on ? AppTheme.accentOliveDark : Colors.white,
                  border: on ? null : Border.all(color: AppTheme.ink, width: 1.5),
                ),
                child: Icon(on ? Hi.check : Hi.plus, size: 18, color: on ? Colors.white : AppTheme.ink),
              ),
            ]),
          ),
        ),
      );
}

// ---------------------------------------------------------------------------
// Peças do perfil do parceiro (mockups «Parceiros e perfis», 2026-11-20).
// ---------------------------------------------------------------------------

/// Botão redondo 44 sobre a foto: preto com o ícone branco sólido 20, como
/// em todo o lado (DESIGN.md §2, pedido 2026-11-21).
class _GlassButton extends StatelessWidget {
  final Widget icon;
  final String label;
  final VoidCallback onTap;
  const _GlassButton({required this.icon, required this.label, required this.onTap});

  @override
  Widget build(BuildContext context) => Tooltip(
        message: label,
        excludeFromSemantics: true,
        child: SnappyTap(
          onTap: onTap,
          semanticLabel: label,
          child: Container(
            width: 44,
            height: 44,
            alignment: Alignment.center,
            // Sem círculo (2026-11-30): ícone branco com sombra sobre a foto.
            child: icon,
          ),
        ),
      );
}

/// Foto do topo que encolhe com o scroll (pedido do Rafael, 2026-11-20):
/// aberta tem 300, com «Em destaque», o logótipo e o nome a branco; ao
/// descer encolhe até à faixa dos botões e fica, com o nome e a meta ao
/// lado da seta. Voltar, partilhar e favorito estão sempre no mesmo sítio
/// e a seta é sempre «voltar». Reduzida, os cantos de baixo ficam iguais
/// aos de cima (40).
class _PartnerHero extends StatelessWidget {
  final ScrollController scroll;
  final Partner partner;
  final String? photo;
  final double topPad;
  final String metaLine;
  final bool favorited;
  final bool publicView;
  final bool overMap;
  final GlobalKey? lockLogoKey;
  final GlobalKey? lockNameKey;
  /// Restaurantes: a subida toda (0 → 1 até as abas prenderem).
  final double Function()? morph;
  final Listenable? anim;
  final bool achievementsOnCover;
  /// O coração vai na barra de baixo (mapa e restaurantes, como nos mockups).
  final bool heartBelow;

  /// Modo dono: estes botões no lugar de voltar, partilhar e favorito.
  final List<Widget>? ownerActions;
  final VoidCallback onBack;
  final VoidCallback onShare;
  final VoidCallback onFavorite;

  const _PartnerHero({
    required this.scroll,
    required this.partner,
    required this.photo,
    required this.topPad,
    required this.metaLine,
    required this.favorited,
    required this.publicView,
    this.overMap = false,
    this.lockLogoKey,
    this.lockNameKey,
    this.morph,
    this.anim,
    this.achievementsOnCover = false,
    this.heartBelow = false,
    this.ownerActions,
    required this.onBack,
    required this.onShare,
    required this.onFavorite,
  });

  // Reta ao prender-se (pedido 2026-12-27; antes cantos 40).
  static const double _bottomRadius = 0;

  @override
  Widget build(BuildContext context) => AnimatedBuilder(
        animation: anim ?? scroll,
        builder: (context, _) {
          final y = scroll.hasClients ? math.max(0.0, scroll.offset) : 0.0;
          final minH = topPad + 68;
          final range = math.max(1.0, _kHeroHeight - minH);
          final mm = morph?.call();
          // Lock-in: a capa encolhe sozinha até à barra (não ao ritmo do dedo).
          final free = math.max(minH, _kHeroHeight - y);
          final h = mm == null ? free : free + (minH - free) * mm;
          double unit(double v) => v.clamp(0.0, 1.0).toDouble();
          final m = morph?.call();
          // Restaurantes (mockup da animação): o branco entra ao longo da
          // subida, a meta do topo no fim e a caixa a seguir à nota.
          final mini = m ?? unit((y - range + 50) / 50);
          final radius = _bottomRadius * unit((y - range + 60) / 60);
          final collapsed = h <= minH + 0.5;
          // Reduzida (mockup «Topo reduzido», D, 2026-11-22): a barra com o
          // logótipo, o nome e o visto — sobre a foto escurecida (2026-11-23).
          final white = mini;
          final metaIn = m == null ? mini : unit((m - 0.7) / 0.3);
          final boxIn = m == null ? white : unit((m - 0.35) / 0.65);
          final corners = BorderRadius.vertical(bottom: Radius.circular(radius));
          final fallback = AppTheme.ink;

          return Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          SizedBox(
            height: h,
            child: Stack(children: [
              // A foto não apanha toques: arrastar nela faz scroll à página.
              Positioned.fill(
                child: IgnorePointer(
                  child: DecoratedBox(
                    decoration: BoxDecoration(
                      border: collapsed ? const Border(bottom: BorderSide(color: AppTheme.line)) : null,
                    ),
                    child: ClipRRect(
                      borderRadius: corners,
                      child: Stack(children: [
                        Positioned(
                          left: 0,
                          right: 0,
                          top: (h - _kHeroHeight) / 2,
                          height: _kHeroHeight,
                          child: photo == null
                              ? Container(
                                  // Sem foto: preto com as iniciais a branco (2026-11-23).
                                  color: AppTheme.ink,
                                  alignment: Alignment.center,
                                  child: Text(V2Avatar.initials(partner.name),
                                      style: const TextStyle(fontSize: 44, fontWeight: FontWeight.w700, letterSpacing: 2, color: Colors.white)),
                                )
                              : SizedNetworkImage(
                                  photo!,
                                  fit: BoxFit.cover,
                                  errorBuilder: (context, error, stackTrace) => Container(color: fallback),
                                ),
                        ),
                        // Reduzida: a foto fica por trás, escurecida, com o
                        // texto a branco (pedido 2026-11-23).
                        // Presa (regra 2026-12-26/27): o topo fica branco, sem foto por trás.
                        if (white > 0) Positioned.fill(child: ColoredBox(color: Colors.white.withValues(alpha: white))),
                      ]),
                    ),
                  ),
                ),
              ),
              // Restaurantes: as conquistas na capa, em baixo à esquerda
              // (20 da esquerda, 12 de baixo); somem com a capa ao descer.
              // Sempre no mesmo lugar da lista (senão os outros filhos
              // mudam de sítio e o topo preso perde as medidas).
              if (m != null && achievementsOnCover)
                Positioned(
                  left: AppTheme.screenMargin,
                  bottom: 12,
                  child: Opacity(
                    opacity: m >= 1 ? 0 : 1 - m,
                    child: AchievementsCorner(partnerId: partner.id, partnerName: capFirst(partner.name), background: Colors.white),
                  ),
                ),
              // Os botões ficam sempre no mesmo sítio.
              Positioned(
                left: AppTheme.screenMargin,
                right: AppTheme.screenMargin,
                top: topPad + 8,
                child: Row(children: [
                  if (ownerActions != null)
                    const SizedBox.shrink()
                  else if (publicView)
                    Container(
                      height: 44,
                      padding: const EdgeInsets.symmetric(horizontal: 16),
                      alignment: Alignment.center,
                      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(22), border: Border.all(color: AppTheme.line)),
                      child: const Text('À Nossa!', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                    )
                  else if (overMap)
                    const SizedBox(width: 44, height: 44)
                  else
                    _GlassButton(
                      icon: const Icon(Hi.chevronLeft, size: 24, color: AppTheme.ink),
                      label: 'Voltar',
                      onTap: onBack,
                    ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: IgnorePointer(
                      child: Opacity(
                        opacity: mini,
                        child: Transform.translate(
                          offset: Offset(0, (1 - mini) * 6),
                          child: Row(children: [
                            // O logótipo quadrado 52 com cantos 6 (topo preso, 2026-12-27).
                            // Desenhado pela subida (por cima); aqui só guarda o sítio.
                            Opacity(
                              opacity: lockLogoKey == null ? 1 : 0,
                              child: KeyedSubtree(key: lockLogoKey, child: _partnerLogo(partner, 52)),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                                Opacity(
                                  opacity: lockNameKey == null ? 1 : 0,
                                  child: Row(key: lockNameKey, children: [
                                  Flexible(
                                    child: Text(capFirst(partner.name),
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                                  ),
                                  const SizedBox(width: 4),
                                  VerifiedBadge(partner),
                                ]),
                                ),
                                Opacity(
                                  opacity: mini <= 0 ? 0 : (metaIn / mini).clamp(0.0, 1.0),
                                  child: Text(metaLine,
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                                ),
                              ]),
                            ),
                          ]),
                        ),
                      ),
                    ),
                  ),
                  if (ownerActions != null) ...[
                    for (final a in ownerActions!) ...[const SizedBox(width: 8), a],
                  ] else if (publicView) ...[
                    if (kIsWeb)
                      SnappyTap(
                        onTap: () {
                          PendingDeepLink.save(GoRouterState.of(context).uri.toString());
                          showInstallAppSheet(context);
                        },
                        child: Container(
                          height: 44,
                          padding: const EdgeInsets.symmetric(horizontal: 16),
                          alignment: Alignment.center,
                          decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(22)),
                          child: const Text('Abrir na app',
                              style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Colors.white)),
                        ),
                      ),
                  ] else ...[
                    // Reduzida, ficam os mesmos botões do topo (pedido
                    // 2026-11-23): partilhar e favorito.
                    const SizedBox(width: 10),
                    _GlassButton(
                      icon: white > 0.5 ? const Icon(Hi.share, size: 24, color: AppTheme.ink) : const PhotoIconBox(Hi.share),
                      label: 'Partilhar',
                      onTap: onShare,
                    ),
                    if (!heartBelow) const SizedBox(width: 10),
                    if (!heartBelow) _GlassButton(
                      icon: white > 0.5 ? Icon(favorited ? Hi.heart : Hi.heartOutline, size: 24, color: AppTheme.ink) : PhotoIconBox(favorited ? Hi.heart : Hi.heartOutline),
                      label: favorited ? 'Remover dos favoritos' : 'Guardar nos favoritos',
                      onTap: onFavorite,
                    ),
                  ],
                ]),
              ),
            ]),
          ),
            // Presa (regra 2026-12-27): por baixo, a caixa montada a partir da
            // cabeça (nota, horário, avaliações e «Seguir»), sem sombra.
            if (boxIn > 0)
              IgnorePointer(
                ignoring: boxIn < 1,
                child: Opacity(
                  opacity: boxIn,
                  child: ColoredBox(
                    color: Colors.white,
                    child: Padding(
                      padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 0, AppTheme.screenMargin, 12),
                      child: _LockedBox(partner: partner, canFollow: ownerActions == null && !publicView),
                    ),
                  ),
                ),
              ),
            // Presa: o esbatido por cima do que passa por baixo (2026-12-27).
            // Nos restaurantes o esbatido vai por baixo das abas presas.
            if (collapsed && !achievementsOnCover) const TopFade(),
          ]);
        },
      );
}

/// Cartão do parceiro por baixo da foto (pedido do Rafael, 2026-11-22: o
/// design do mockup «Perfil do parceiro · conquistas»): as conquistas por
/// cima (pílulas `#F2F2F2`), o logótipo 76 e os três números em colunas,
/// o nome 20 com o visto e o preço à direita, categoria · zona 13,
/// experiência e «Responde em ~1 h», descrição com «Ler mais», etiquetas e
/// Seguir + Mensagem.
class _PartnerHeadCard extends ConsumerStatefulWidget {
  final Partner partner;
  final Widget priceBox;
  final String? ratingText;
  final int reviewCount;
  final String? responds;
  final String? figureText;
  final List<(String, String)> stats;
  final Widget? buttons;

  /// Por baixo da nota, antes dos botões: o horário e a fila de fotos
  /// (pedido 2026-12-19).
  final List<Widget> beforeButtons;

  /// Logo por baixo da linha da nota: «Aberto agora, fecha às …».
  final List<Widget> afterRating;

  /// A subida do logótipo e do nome até ao topo preso.
  final ScrollController? morphScroll;
  final Listenable? morphAnim;
  final double Function()? morph;
  /// Restaurantes: a nota, o horário, as fotos e os botões desvanecem no
  /// início da subida (mockup da animação).
  final bool fadeGroup;
  /// Nos restaurantes as conquistas vão na capa (em baixo à esquerda).
  final bool showAchievements;
  final GlobalKey? logoKey;
  final GlobalKey? nameKey;

  const _PartnerHeadCard({
    required this.partner,
    this.morphScroll,
    this.morphAnim,
    this.morph,
    this.fadeGroup = false,
    this.showAchievements = true,
    this.logoKey,
    this.nameKey,
    required this.priceBox,
    required this.ratingText,
    required this.reviewCount,
    required this.responds,
    required this.figureText,
    required this.stats,
    required this.buttons,
    this.beforeButtons = const [],
    this.afterRating = const [],
  });

  @override
  ConsumerState<_PartnerHeadCard> createState() => _PartnerHeadCardState();
}

class _PartnerHeadCardState extends ConsumerState<_PartnerHeadCard> {
  // A meta da cabeça desvanece enquanto o nome sobe.
  Widget _fadeWhileMorph(Widget child) {
    final sc = widget.morphScroll;
    if (sc == null) return child;
    final topPad = MediaQuery.paddingOf(context).top;
    return AnimatedBuilder(
      animation: widget.morphAnim ?? sc,
      child: child,
      builder: (context, c) {
        final off = sc.hasClients ? math.max(0.0, sc.offset) : 0.0;
        final t = widget.morph != null ? widget.morph!() : _heroMorph(off, topPad);
        // Restaurantes: a meta sai cedo (m1 do mockup).
        return Opacity(opacity: widget.fadeGroup ? 1 - _unit(t / 0.3) : 1 - t, child: c);
      },
    );
  }

  Widget _hideWhileMorph(Widget child) {
    final sc = widget.morphScroll;
    if (sc == null) return child;
    final topPad = MediaQuery.paddingOf(context).top;
    return AnimatedBuilder(
      animation: widget.morphAnim ?? sc,
      child: child,
      builder: (context, c) {
        final off = sc.hasClients ? math.max(0.0, sc.offset) : 0.0;
        final t = widget.morph != null ? widget.morph!() : _heroMorph(off, topPad);
        return Opacity(opacity: t > 0 ? 0 : 1, child: c);
      },
    );
  }

  Widget _groupFade(Widget child) {
    final sc = widget.morphScroll;
    if (sc == null || !widget.fadeGroup || widget.morph == null) return child;
    return AnimatedBuilder(
      animation: widget.morphAnim ?? sc,
      child: child,
      builder: (context, c) {
        final o = 1 - _unit(widget.morph!() / 0.25);
        return IgnorePointer(ignoring: o < 0.05, child: Opacity(opacity: o, child: c));
      },
    );
  }

  bool _more = false;

  @override
  Widget build(BuildContext context) {
    final p = widget.partner;
    final travel = p.maxTravelDistanceKm;
    // O @ do parceiro, como nos perfis dos organizadores (2026-11-22).
    final handle = ref.watch(usernameOfProvider(p.id)).value;
    final meta = [
      if (handle != null && handle.isNotEmpty) '@$handle',
      p.primaryCategoryLabel,
      if (p.location.isNotEmpty) p.location,
      if (travel != null && travel > 0) 'até $travel km',
    ].join(', ');
    final bio = p.description.trim();
    final long = bio.length > 200;
    final hasAchievements = ref.watch(partnerAchievementsProvider(p.id)).isNotEmpty;
    final tags = [
      for (final c in p.categoryLabels.skip(1)) InfoTag(c),
      if (widget.figureText != null) InfoTag(widget.figureText!),
    ];
    // Sem fundo branco e sem o preço ao lado do nome (já está na barra de
    // baixo) — mockup «Perfil do parceiro · a página toda», B (2026-11-22).
    // À maneira da página do organizador do Shotgun (pedido 2026-11-30):
    // logótipo quadrado 76 ao lado do nome, a frase, as etiquetas, a nota,
    // os links (site e Instagram, abrem fora da app) e Seguir + Mensagem.
    final site = (p.websiteUrl ?? '').trim();
    final insta = (p.instagramUrl ?? '').trim().replaceAll('@', '');
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        if (hasAchievements && widget.showAchievements) ...[
          Align(
            alignment: Alignment.centerLeft,
            child: AchievementsCorner(partnerId: p.id, partnerName: capFirst(p.name), background: Colors.white),
          ),
          const SizedBox(height: 14),
        ],
        Row(children: [
          // O logótipo quadrado 76 (cantos 6 e a sombra das fotos); ao
          // descer sobe até ao topo preso (a subida desenha-o por cima).
          _hideWhileMorph(KeyedSubtree(key: widget.logoKey, child: _partnerLogo(p, 76))),
          const SizedBox(width: 14),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              _hideWhileMorph(Row(key: widget.nameKey, children: [
                Flexible(
                  child: Text(capFirst(p.name),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                ),
                const SizedBox(width: 4),
                VerifiedBadge(p),
              ])),
              if (meta.isNotEmpty)
                _fadeWhileMorph(Text(meta, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted))),
            ]),
          ),
        ]),
        _groupFade(Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        const SizedBox(height: 12),
        // Nota, seguidores e eventos numa linha (no lugar das colunas).
        Text.rich(
          TextSpan(children: [
            if (widget.ratingText != null) ...[
              const WidgetSpan(alignment: PlaceholderAlignment.middle, child: Icon(Hi.star, size: 16, color: AppTheme.ink)),
              TextSpan(text: ' ${widget.ratingText}', style: const TextStyle(fontWeight: FontWeight.w700, color: AppTheme.ink)),
              TextSpan(text: ' (${widget.reviewCount} ${widget.reviewCount == 1 ? 'avaliação' : 'avaliações'}), '),
            ],
            for (final (i, st) in widget.stats.skip(1).indexed) TextSpan(text: '${i > 0 ? ', ' : ''}${st.$1} ${st.$2.toLowerCase()}'),
          ]),
          style: const TextStyle(fontSize: 14, color: AppTheme.inkMuted),
        ),
        ...widget.afterRating,
        ...[
          const SizedBox(height: 6),
          Row(children: [
            Expanded(
              child: p.yearsExperience != null
                  ? Text('${p.yearsExperience} ${p.yearsExperience == 1 ? 'ano' : 'anos'} de experiência',
                      style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted))
                  : const SizedBox.shrink(),
            ),
            const SizedBox(width: 8),
            Flexible(child: Align(alignment: Alignment.centerRight, child: PartnerHighlight(p))),
          ]),
        ],
        if (bio.isNotEmpty) ...[
          const SizedBox(height: 8),
          SmoothSize(child: Text(bio,
              maxLines: _more || !long ? null : 4,
              overflow: _more || !long ? null : TextOverflow.ellipsis,
              textAlign: TextAlign.justify,
              style: const TextStyle(fontSize: 14, height: 1.4, color: AppTheme.ink))),
          if (long && !_more)
            Align(
              alignment: Alignment.centerLeft,
              child: SnappyTap(
                onTap: () => setState(() => _more = true),
                child: const Padding(
                  padding: EdgeInsets.only(top: 4),
                  child: Text('Ler mais', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                ),
              ),
            ),
        ],
        if (tags.isNotEmpty) ...[
          const SizedBox(height: 12),
          Wrap(spacing: 6, runSpacing: 6, children: tags),
        ],
        if (site.isNotEmpty || insta.isNotEmpty) ...[
          const SizedBox(height: 12),
          Wrap(spacing: 8, runSpacing: 8, children: [
            if (site.isNotEmpty)
              _LinkPill(
                label: site.replaceFirst(RegExp(r'^https?://(www\.)?'), '').replaceFirst(RegExp(r'/$'), ''),
                url: site.startsWith('http') ? site : 'https://$site',
              ),
            if (insta.isNotEmpty)
              _LinkPill(
                label: 'Instagram',
                url: insta.startsWith('http') ? insta : 'https://instagram.com/$insta',
              ),
          ]),
        ],
        ...widget.beforeButtons,
        if (widget.buttons != null) ...[const SizedBox(height: 14), widget.buttons!],
        ])),
      ]);
  }
}

/// Link do parceiro (site, Instagram): pílula 36 com contorno e a seta ↗;
/// abre sempre fora da app, no navegador ou na app do Instagram — nunca uma
/// página web dentro da app (pedido 2026-11-30).
class _LinkPill extends StatelessWidget {
  final String label;
  final String url;
  const _LinkPill({required this.label, required this.url});

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: () {
          final uri = Uri.tryParse(url);
          if (uri != null) launchUrl(uri, mode: LaunchMode.externalApplication);
        },
        child: Container(
          height: 36,
          padding: const EdgeInsets.symmetric(horizontal: 14),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(18),
            border: Border.all(color: AppTheme.ink, width: 1.5),
          ),
          child: Row(mainAxisSize: MainAxisSize.min, children: [
            Flexible(
              child: Text(label,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            ),
            const SizedBox(width: 6),
            const Icon(Hi.arrowTopRightOnSquare, size: 14, color: AppTheme.ink),
          ]),
        ),
      );
}

/// Linha de pacote para escolher (mockup): círculo que fica verde com o
/// visto, nome 16, meta 13 e o preço à direita.
class _PackageRow extends StatelessWidget {
  final ServicePackage package;
  final bool first;
  final bool selected;
  final VoidCallback? onTap;

  /// Menus de restaurante: só para ver (sem círculo de escolher).
  final bool viewOnly;
  const _PackageRow({required this.package, required this.first, required this.selected, required this.onTap, this.viewOnly = false});

  @override
  Widget build(BuildContext context) {
    final p = package;
    final desc = p.description.trim().split('\n').first;
    final meta = desc.isNotEmpty ? desc : p.includes.take(2).join(', ');
    final price = '${p.isStartingPrice ? 'desde ' : ''}${euros(p.price)}${priceUnitSuffix(p.priceUnit)}';
    return Semantics(
      button: onTap != null,
      selected: selected,
      child: SnappyTap(
        onTap: onTap,
        child: Container(
          constraints: const BoxConstraints(minHeight: 72),
          padding: const EdgeInsets.symmetric(vertical: 10),
          decoration: BoxDecoration(border: first ? null : const Border(top: BorderSide(color: AppTheme.line))),
          child: Row(children: [
            if (!viewOnly) ...[
            AnimatedContainer(
              duration: const Duration(milliseconds: 160),
              width: 22,
              height: 22,
              decoration: BoxDecoration(
                color: selected ? AppTheme.accentOliveDark : Colors.white,
                shape: BoxShape.circle,
                border: selected ? null : Border.all(color: AppTheme.inkMuted, width: 1.5),
              ),
              child: selected ? const Icon(Hi.check, size: 13, color: Colors.white) : null,
            ),
            const SizedBox(width: 12),
            ],
            Expanded(
              // Foto do menu (259): quadrado 52 ao lado do nome, ao topo da
              // primeira linha (regra 2027-01-02).
              child: p.imageUrl == null
                  ? _pkgBody(p, meta)
                  : TopPhotoRow(
                      photo: ClipRRect(
                        borderRadius: BorderRadius.circular(6),
                        child: SizedBox(width: 52, height: 52, child: SizedNetworkImage(p.imageUrl!, fit: BoxFit.cover)),
                      ),
                      body: _pkgBody(p, meta),
                    ),
            ),
            const SizedBox(width: 12),
            Text(price, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          ]),
        ),
      ),
    );
  }
}

Widget _pkgBody(ServicePackage p, String meta) => Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
      Text(p.name, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
      if (meta.isNotEmpty) ...[
        const SizedBox(height: 2),
        Text(meta, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
      ],
    ]);

/// «Quanto pode custar» de quem só trabalha por orçamento: o valor de
/// referência que o parceiro indica (40), para que é (migração 203) e a
/// explicação.
class _ReferenceCard extends StatelessWidget {
  final double price;
  final String? note;
  const _ReferenceCard({required this.price, this.note});

  @override
  // Sem caixa branca (B, 2026-11-22).
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          const Text('VALOR DE REFERÊNCIA',
              style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, letterSpacing: 2, color: AppTheme.inkMuted)),
          const SizedBox(height: 6),
          Text('≈ ${euros(price)}', style: const TextStyle(fontSize: 40, fontWeight: FontWeight.w700, color: AppTheme.ink, height: 1.1)),
          if (note != null && note!.isNotEmpty) ...[
            const SizedBox(height: 4),
            Text(note!, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          ],
          const SizedBox(height: 12),
          const Divider(height: 1, thickness: 1, color: Color(0xFFD9D9D9)),
          const SizedBox(height: 12),
          const Text(
            'Indicado pelo parceiro. O valor final depende do teu evento: pedes orçamento e recebes uma proposta.',
            style: TextStyle(fontSize: 13, color: AppTheme.inkMuted, height: 1.4),
          ),
        ]),
      );
}

/// Barra fixa em baixo (mockup): branca, cantos 35, com a caixa de preço
/// e o botão preto 52.
class _BottomBar extends StatelessWidget {
  final (String, String) box;
  final String label;
  final VoidCallback? onTap;

  /// Por cima do mapa, o coração vai para a barra (entre o preço e o botão).
  final bool? favorited;
  final VoidCallback? onFavorite;
  const _BottomBar({required this.box, required this.label, required this.onTap, this.favorited, this.onFavorite});

  @override
  Widget build(BuildContext context) => Container(
        height: 76,
        padding: const EdgeInsets.fromLTRB(16, 0, 12, 0),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(35),
          boxShadow: AppTheme.navBarShadow,
        ),
        child: Row(children: [
          Container(
            constraints: const BoxConstraints(maxWidth: 150),
            // Preço sem caixa nem linha (DESIGN.md §6, Preço).
            padding: const EdgeInsets.symmetric(horizontal: 8),
            child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(box.$1,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 9, height: 1.2, letterSpacing: 1, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
              Text(box.$2,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 16, height: 1.1, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            ]),
          ),
          const SizedBox(width: 12),
          if (favorited != null) ...[
            SnappyTap(
              onTap: onFavorite,
              semanticLabel: favorited! ? 'Remover dos favoritos' : 'Guardar nos favoritos',
              child: Container(
                width: 52,
                height: 52,
                decoration: ShapeDecoration(
                  shape: RoundedSuperellipseBorder(
                    borderRadius: BorderRadius.circular(23),
                    side: const BorderSide(color: AppTheme.ink, width: 1.5),
                  ),
                ),
                child: Icon(favorited! ? Hi.heart : Hi.heartOutline, size: 22, color: favorited! ? const Color(0xFFC8553D) : AppTheme.ink),
              ),
            ),
            const SizedBox(width: 12),
          ],
          Expanded(
            child: SizedBox(
              height: 52,
              child: PressScale(child: FilledButton(
                onPressed: onTap,
                style: FilledButton.styleFrom(
                  backgroundColor: AppTheme.action,
                  foregroundColor: Colors.white,
                  // Dentro da barra fixa, cantos 23 (a curva da barra; DESIGN.md §0).
                  shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(23))),
                  textStyle: const TextStyle(
                      fontFamily: AppTheme.fontFamily,
                      fontFamilyFallback: AppTheme.fontFamilyFallback,
                      fontSize: 15,
                      fontWeight: FontWeight.w700),
                ),
                child: Text(label, maxLines: 1, overflow: TextOverflow.ellipsis),
              )),
            ),
          ),
        ]),
      );
}


/// Extra do restaurante no separador Menus (entradas, bebidas, sobremesas):
/// nome 16, o que é 13 e o preço à direita. Só para ver.
class _ExtraInfoRow extends StatelessWidget {
  final ServiceExtra extra;
  final bool first;
  const _ExtraInfoRow({required this.extra, required this.first});

  @override
  Widget build(BuildContext context) => Container(
        constraints: const BoxConstraints(minHeight: 56),
        padding: const EdgeInsets.symmetric(vertical: 10),
        decoration: BoxDecoration(border: first ? null : const Border(top: BorderSide(color: AppTheme.line))),
        child: Row(children: [
          Expanded(
            // A foto ao topo da primeira linha (regra 2027-01-02).
            child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              if (extra.imageUrl != null) ...[
                Padding(
                  padding: const EdgeInsets.only(top: 2),
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(6),
                    child: SizedBox(width: 40, height: 40, child: SizedNetworkImage(extra.imageUrl!, fit: BoxFit.cover)),
                  ),
                ),
                const SizedBox(width: 12),
              ],
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                  Text(extra.name, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                  if (extra.details.isNotEmpty) ...[
                    const SizedBox(height: 2),
                    Text(extra.details.join(', '), maxLines: 2, overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                  ],
                ]),
              ),
            ]),
          ),
          const SizedBox(width: 12),
          Text('${euros(extra.price)}${priceUnitSuffix(extra.priceUnit)}',
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        ]),
      );
}

/// Botão com contorno 32 (cantos 6), como o «Mudar» do 16b.
class _SmallOutline extends StatelessWidget {
  final String label;
  final VoidCallback onTap;
  const _SmallOutline(this.label, {required this.onTap});

  @override
  Widget build(BuildContext context) => Semantics(
        button: true,
        child: SnappyTap(
          onTap: onTap,
          child: Container(
            height: 32,
            padding: const EdgeInsets.symmetric(horizontal: 14),
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(6),
              border: Border.all(color: AppTheme.ink, width: 1.5),
            ),
            child: Text(label, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          ),
        ),
      );
}

/// 16b: um menu com a foto 52, o que inclui, o preço por pessoa e o «−»
/// / «+» (círculos `#F2F2F2` 36). Nos grupos, o preço de grupo e o que vem
/// a mais «só nos grupos» (16b′).
class _QtyMenuRow extends StatelessWidget {
  final ServicePackage package;
  final bool first;
  final bool group;
  final List<String> groupExtras;
  final int qty;
  final bool canAdd;
  final VoidCallback onTap;
  final ValueChanged<int> onChanged;
  const _QtyMenuRow({
    required this.package,
    required this.first,
    required this.group,
    required this.groupExtras,
    required this.qty,
    required this.canAdd,
    required this.onTap,
    required this.onChanged,
  });

  Widget _round(IconData icon, String label, VoidCallback? on) => Semantics(
        button: true,
        label: label,
        child: SnappyTap(
          onTap: on,
          child: Opacity(
            opacity: on == null ? 0.35 : 1,
            child: Container(
              width: 36,
              height: 36,
              decoration: const BoxDecoration(color: AppTheme.inset, shape: BoxShape.circle),
              child: Icon(icon, size: 18, color: AppTheme.ink),
            ),
          ),
        ),
      );

  @override
  Widget build(BuildContext context) {
    final p = package;
    final desc = p.description.trim().split('\n').first;
    final meta = desc.isNotEmpty ? desc : p.includes.take(3).join(', ');
    final groupPrice = group && p.isGroup && p.groupPrice != null;
    final price = TableDraft.menuPrice(p, group);
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 12),
      decoration: BoxDecoration(border: first ? null : const Border(top: BorderSide(color: AppTheme.line))),
      child: Row(children: [
        Expanded(
          child: Semantics(
            button: true,
            child: SnappyTap(
              onTap: onTap,
              // A foto ao topo da primeira linha (regra 2027-01-02).
              child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Container(
                  width: 52,
                  height: 52,
                  margin: const EdgeInsets.only(top: 2),
                  clipBehavior: Clip.antiAlias,
                  decoration: BoxDecoration(
                      color: AppTheme.inset, borderRadius: BorderRadius.circular(6), boxShadow: AppTheme.photoShadow),
                  child: p.imageUrl == null ? null : SizedNetworkImage(p.imageUrl!, fit: BoxFit.cover),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text(p.name, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                    if (meta.isNotEmpty) ...[
                      const SizedBox(height: 2),
                      Text(meta, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                    ],
                    if (groupExtras.isNotEmpty) ...[
                      const SizedBox(height: 2),
                      Text('+ ${groupExtras.join(' e ')}, só nos grupos',
                          style: const TextStyle(fontSize: 13, color: Color(0xFF263B2D))),
                    ],
                    const SizedBox(height: 2),
                    Text('${price == price.roundToDouble() ? euros(price) : euros(price, cents: true)} por pessoa${groupPrice ? ', preço de grupo' : ''}',
                        style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                  ]),
                ),
              ]),
            ),
          ),
        ),
        const SizedBox(width: 8),
        _round(Hi.minus, 'Menos ${p.name}', qty > 0 ? () => onChanged(qty - 1) : null),
        SizedBox(
          width: 36,
          child: Text('$qty',
              textAlign: TextAlign.center,
              style: const TextStyle(
                  fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink, fontFeatures: [FontFeature.tabularFigures()])),
        ),
        _round(Hi.plus, 'Mais ${p.name}', canAdd ? () => onChanged(qty + 1) : null),
      ]),
    );
  }
}

/// Popup do menu: nome 22, preço por pessoa, o que inclui, o que não
/// inclui e «Reservar com este menu» (verde 52).
class _MenuSheet extends StatelessWidget {
  final ServicePackage package;
  final bool canReserve;
  const _MenuSheet({required this.package, required this.canReserve});

  @override
  Widget build(BuildContext context) {
    final p = package;
    return SafeArea(
      top: false,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(20, 26, 20, 16),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Text(p.name, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          const SizedBox(height: 4),
          Text('${p.isStartingPrice ? 'Desde ' : ''}${euros(p.price)}${priceUnitSuffix(p.priceUnit)}',
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          if (p.description.trim().isNotEmpty) ...[
            const SizedBox(height: 8),
            Text(p.description.trim(), style: const TextStyle(fontSize: 14, color: AppTheme.ink, height: 1.4)),
          ],
          if (p.includes.isNotEmpty) ...[
            const SizedBox(height: 18),
            const Text('INCLUI', style: TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
            const SizedBox(height: 4),
            for (final (i, l) in p.includes.indexed)
              Container(
                padding: const EdgeInsets.symmetric(vertical: 10),
                decoration: BoxDecoration(border: i == 0 ? null : const Border(top: BorderSide(color: AppTheme.line))),
                child: Row(children: [
                  const Icon(Hi.check, size: 16, color: AppTheme.action),
                  const SizedBox(width: 10),
                  Expanded(child: Text(l, style: const TextStyle(fontSize: 15, color: AppTheme.ink))),
                ]),
              ),
          ],
          if ((p.excludes ?? '').trim().isNotEmpty) ...[
            const SizedBox(height: 12),
            Text('Não inclui: ${p.excludes!.trim()}', style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          ],
          const SizedBox(height: 20),
          if (canReserve)
            PrimaryButton(label: 'Reservar com este menu', onPressed: () => Navigator.of(context).pop(true))
          else
            const Text('Depois de reservares, escolhes aqui o teu menu.',
                textAlign: TextAlign.center, style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
        ]),
      ),
    );
  }
}

/// Fila de fotos do parceiro por baixo da cabeça (pedido 2026-12-19):
/// quadrados retos 112, 4 entre eles, a deslizar até à borda direita do
/// ecrã; tocar abre as fotos a toda a largura.
class _PhotoStrip extends StatelessWidget {
  final List<String> photos;
  final ValueChanged<int> onTap;
  const _PhotoStrip({required this.photos, required this.onTap});

  static const double _side = 112;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
        builder: (context, c) => SizedBox(
          height: _side,
          child: OverflowBox(
            alignment: Alignment.centerLeft,
            minWidth: c.maxWidth + AppTheme.screenMargin,
            maxWidth: c.maxWidth + AppTheme.screenMargin,
            child: ListView.separated(
              physics: const BouncingScrollPhysics(),
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.only(right: AppTheme.screenMargin),
              itemCount: photos.length,
              separatorBuilder: (context, i) => const SizedBox(width: 4),
              itemBuilder: (context, i) => SnappyTap(
                onTap: () => onTap(i),
                child: SizedBox(
                  width: _side,
                  height: _side,
                  child: SizedNetworkImage(
                    photos[i],
                    fit: BoxFit.cover,
                    errorBuilder: (context, error, stackTrace) => Container(color: AppTheme.inset),
                  ),
                ),
              ),
            ),
          ),
        ),
      );
}


/// A caixa do topo preso do perfil (mockups 16d e 16e, 2026-12-27): branca,
/// cantos 6, linha fina, sem sombra, 56 — a nota num quadrado verde 40, o
/// horário 16, «N avaliações, zona» 13 e «Seguir» com contorno 32.
class _LockedBox extends ConsumerStatefulWidget {
  final Partner partner;

  /// Sem «Seguir» no meu próprio perfil e no link público sem conta.
  final bool canFollow;
  const _LockedBox({required this.partner, this.canFollow = true});

  @override
  ConsumerState<_LockedBox> createState() => _LockedBoxState();
}

class _LockedBoxState extends ConsumerState<_LockedBox> {
  bool? _following;

  @override
  Widget build(BuildContext context) {
    final p = widget.partner;
    final hours = ref.watch(partnerOpeningHoursProvider(p.id)).value;
    final info = ref.watch(partnerFollowInfoProvider(p.id)).value;
    final following = _following ?? info?.iFollow ?? false;
    final area = p.location.split(', ').first;
    // A nota e as avaliações publicadas, como no resto da página.
    final summary = ref.watch(publicReviewSummaryForPartnerProvider(p.id));
    final rating = summary.count == 0 ? null : summary.average;
    final reviews = summary.count;
    final line = [if (reviews > 0) '$reviews ${reviews == 1 ? 'avaliação' : 'avaliações'}', if (area.isNotEmpty) area].join(', ');
    return Container(
      constraints: const BoxConstraints(minHeight: 56),
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 8),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(6), border: Border.all(color: AppTheme.line)),
      child: Row(children: [
        Container(
          width: 40,
          height: 40,
          decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(6)),
          child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
            const Icon(Hi.star, size: 12, color: Colors.white),
            Text(rating == null ? '—' : rating.toStringAsFixed(1).replaceAll('.', ','),
                style: const TextStyle(fontSize: 12, height: 1.1, fontWeight: FontWeight.w700, color: Colors.white)),
          ]),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
            Text(hours?.nowLabel() ?? capFirst(p.primaryCategoryLabel),
                maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            if (line.isNotEmpty)
              Text(line, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          ]),
        ),
        if (widget.canFollow) ...[
        const SizedBox(width: 8),
        SnappyTap(
          onTap: () async {
            final next = !following;
            setState(() => _following = next);
            try {
              await followPartner(p.id, next);
              ref.invalidate(partnerFollowInfoProvider(p.id));
            } catch (_) {
              if (mounted) setState(() => _following = !next);
            }
          },
          child: Container(
            height: 32,
            padding: const EdgeInsets.symmetric(horizontal: 12),
            alignment: Alignment.center,
            decoration: BoxDecoration(borderRadius: BorderRadius.circular(6), border: Border.all(color: AppTheme.ink, width: 1.5)),
            child: Text(following ? 'A seguir' : 'Seguir', style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          ),
        ),
        ],
      ]),
    );
  }
}


/// «A TUA AVALIAÇÃO» no perfil do parceiro (mockup 16g, 2026-12-27): a minha
/// foto e o nome, o evento e o mês, «Editar» com contorno 32, a nota, os 4
/// critérios, o texto e as fotos. Só aparece a quem já avaliou.
class _MyReviewBlock extends ConsumerWidget {
  final String partnerId;
  const _MyReviewBlock({required this.partnerId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final r = ref.watch(myReviewForPartnerProvider(partnerId)).value;
    if (r == null) return const SizedBox.shrink();
    final me = ref.watch(authControllerProvider.select((s) => s.profile));
    const mo = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    final d = r.createdAt.toLocal();
    final avg = r.average ?? r.rating.toDouble();
    return Padding(
      padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 24, AppTheme.screenMargin, 0),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        const Text('A TUA AVALIAÇÃO', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        const SizedBox(height: 12),
        Row(children: [
          V2Avatar(me?.fullName ?? '?', size: 40, imageUrl: me?.avatarUrl),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text((me?.fullName ?? '').split(' ').first, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              Text('${mo[d.month - 1]} ${d.year}', style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
            ]),
          ),
          SnappyTap(
            onTap: () => context.push('/avaliar/${r.bookingId}?parceiro=$partnerId'),
            child: Container(
              height: 32,
              padding: const EdgeInsets.symmetric(horizontal: 12),
              alignment: Alignment.center,
              decoration: BoxDecoration(borderRadius: BorderRadius.circular(6), border: Border.all(color: AppTheme.ink, width: 1.5)),
              child: const Text('Editar', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            ),
          ),
        ]),
        const SizedBox(height: 8),
        Row(children: [
          const Icon(Hi.star, size: 14, color: AppTheme.ink),
          const SizedBox(width: 3),
          Text(avg.toStringAsFixed(1).replaceAll('.', ','), style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        ]),
        if (r.hasCriteria)
          Text('Comida ${r.food}, atendimento ${r.service}, ambiente ${r.ambience}, qualidade e preço ${r.value}',
              style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
        if ((r.comment ?? '').isNotEmpty) ...[
          const SizedBox(height: 6),
          Text(r.comment!, textAlign: TextAlign.justify, style: const TextStyle(fontSize: 14, height: 1.45, color: AppTheme.ink)),
        ],
        if (r.photos.isNotEmpty) ...[
          const SizedBox(height: 8),
          Wrap(spacing: 8, runSpacing: 8, children: [
            for (final p in r.photos)
              Container(
                width: 76,
                height: 76,
                decoration: BoxDecoration(borderRadius: BorderRadius.circular(6), boxShadow: AppTheme.photoShadow),
                child: ClipRRect(borderRadius: BorderRadius.circular(6), child: Image.network(reviewPhotoUrl(p), fit: BoxFit.cover)),
              ),
          ]),
        ],
        const SizedBox(height: 12),
        const Divider(height: 1, thickness: 1, color: AppTheme.line),
      ]),
    );
  }
}
