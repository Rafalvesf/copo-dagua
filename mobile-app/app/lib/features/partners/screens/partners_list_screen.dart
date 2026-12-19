import '../../../shared/widgets/pay_alert_card.dart' show SoftPill, SoftTone;
import '../../../shared/widgets/see_more.dart';
import '../../../shared/widgets/sponsored_ads.dart';
import '../../../core/creator/app_cards.dart';
import '../../../core/creator/creator_bridge.dart';
import '../../../shared/widgets/search_pill.dart';
import '../../../shared/widgets/page_hero_card.dart';
import '../../../shared/widgets/estrela.dart' show Estrela;
import '../../../shared/text_case.dart' show capFirst;
import '../../../core/home/home_providers.dart' show coupleBookingsProvider, pendingProposalsProvider;
import '../../event/widgets/organizer_suggestions.dart' show orgMissingCategories;
import 'package:copo_dagua_app/shared/hero_icons.dart';

import 'package:flutter/material.dart';
import 'package:copo_dagua_app/shared/widgets/scrolling_header.dart';
import 'package:flutter/rendering.dart' show ScrollDirection;
import 'package:copo_dagua_app/core/partners/promotions.dart';
import '../../../shared/widgets/permissions_step.dart' show ensurePermission, AppPermission;
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/partners/partner_pro.dart' show proPartnerIdsProvider;
import '../../gifts/screens/gift_list_screens.dart' show GiftShopView;
import '../../../shared/widgets/partner_badges.dart';

import '../../../core/models/models.dart';
import '../../../core/partner_profile/partner_profile_controller.dart';
import '../../../core/partners/favorite_partners_controller.dart';
import '../../../core/partners/partner_providers.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/event/event_controller.dart';
import '../../../shared/widgets/fading_scroll.dart';
import '../../../shared/widgets/floating_bottom_nav.dart';
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/page_header.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/line_tabs.dart' show BigTitle, LineTab, LineTabs;
import '../../../shared/widgets/v2_kit.dart';
import 'partner_detail_screen.dart';
import '../widgets/partner_cards.dart' show FavoriteHeart, PartnerBigCard, PartnerCarousel, PartnerCategoryFocus, PartnerListRow;
import '../../../shared/widgets/feedback.dart';
import '../../../shared/money.dart';
import '../../../core/partner_profile/partner_location.dart';
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/photo_card.dart' show CardsDivider;
import '../../../shared/widgets/address_picker.dart' show showAddressPicker;
import 'package:copo_dagua_app/shared/widgets/skeleton.dart';
import 'package:copo_dagua_app/shared/widgets/press_scale.dart';

class PartnersListScreen extends ConsumerStatefulWidget {
  final String? categorySlug;
  final bool selectionMode;

  const PartnersListScreen({
    super.key,
    this.categorySlug,
    this.selectionMode = false,
  });

  @override
  ConsumerState<PartnersListScreen> createState() => _PartnersListScreenState();
}

class _PartnersListScreenState extends ConsumerState<PartnersListScreen> {
  late String? _filter = widget.categorySlug;

  /// Quantos da lista toda se mostram (15 de cada vez, pedido 2026-12-19).
  int _listShown = kVerticalPage;

  /// Separador por cima da navbar: 0 = Empresas, 1 = Lojas (2026-11-07).
  int _tab = 0;

  /// A navbar (com Empresas | Lojas) esconde-se ao descer a lista e volta
  /// ao subir (pedido 2026-11-07).
  bool _navHidden = false;

  bool _onScroll(UserScrollNotification n) {
    if (n.metrics.axis != Axis.vertical) return false;
    final hide = n.direction == ScrollDirection.reverse && n.metrics.pixels > 0;
    final show = n.direction == ScrollDirection.forward;
    if (hide && !_navHidden) setState(() => _navHidden = true);
    if (show && _navHidden) setState(() => _navHidden = false);
    return false;
  }
  final _search = TextEditingController();

  /// Localização escolhida pelo cliente para filtrar parceiros — `null`
  /// = ainda não escolheu nada, usa a localização do casamento como
  /// sugestão inicial; `''` = escolheu explicitamente "Todas as
  /// localizações" (sem filtro); qualquer outro valor filtra a lista.
  String? _selectedLocation;

  /// Filtros avançados (folha do botão de filtros) — tudo do lado do
  /// cliente, sobre os parceiros já carregados.
  double? _maxPrice;
  double? _minRating;
  _PartnerSort _sort = _PartnerSort.relevance;

  bool get _hasAdvancedFilters =>
      _maxPrice != null || _minRating != null || _sort != _PartnerSort.relevance;

  @override
  void initState() {
    super.initState();
    _search.addListener(() {
      setState(() {});
      _trackSearch();
    });
    // Veio de uma tarefa ("Pedir orçamento a fotógrafos"): conta como interesse.
    if (widget.categorySlug != null) trackInterest(widget.categorySlug, 'task');
  }

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  /// Pesquisa que bate com uma categoria ("dj", "flores"…) conta como interesse.
  void _trackSearch() {
    final q = _search.text.trim().toLowerCase();
    if (q.length < 3) return;
    final options = ref.read(partnerCategoryOptionsProvider).value ?? const <PartnerCategoryOption>[];
    for (final o in options) {
      if (o.label.toLowerCase().contains(q) || o.slug.contains(q)) {
        trackInterest(o.slug, 'search');
        return;
      }
    }
  }

  void _showFavoritesSheet() {
    showIslandSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (context) => const _FavoritesSheet(),
    );
  }

  Future<void> _showFilters() async {
    final result = await showIslandSheet<_AdvancedFilters>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(AppRadius.xl)),
      ),
      builder: (_) => _FiltersSheet(
        initial: _AdvancedFilters(_maxPrice, _minRating, _sort),
      ),
    );
    if (result == null) return;
    setState(() {
      _maxPrice = result.maxPrice;
      _minRating = result.minRating;
      _sort = result.sort;
    });
  }

  List<Partner> _applyAdvanced(List<Partner> list) {
    double? price(Partner p) => p.startingPrice ?? p.averageQuotePrice;
    var out = list.where((p) {
      if (_maxPrice != null) {
        final v = price(p);
        if (v == null || v > _maxPrice!) return false;
      }
      if (_minRating != null && (p.rating ?? 0) < _minRating!) return false;
      return true;
    }).toList();
    switch (_sort) {
      case _PartnerSort.relevance:
        // Pro sobe na lista (migração 161); a ordem entre eles mantém-se.
        final pros = ref.read(proPartnerIdsProvider).value ?? const <String>{};
        if (pros.isNotEmpty) {
          out = [...out.where((p) => pros.contains(p.id)), ...out.where((p) => !pros.contains(p.id))];
        }
      case _PartnerSort.priceAsc:
        out.sort((a, b) => (price(a) ?? double.infinity).compareTo(price(b) ?? double.infinity));
      case _PartnerSort.rating:
        out.sort((a, b) => (b.rating ?? 0).compareTo(a.rating ?? 0));
    }
    return out;
  }

  /// Localizações disponíveis para o cliente escolher — derivadas dos
  /// parceiros já carregados (`service_areas`, via `Partner.location`)
  /// em vez de uma lista fixa, para refletir sempre onde os parceiros
  /// reais estão, e nunca oferecer uma área sem nenhum parceiro.
  /// Pedido do utilizador (2026-10-17): "aplica a localização atual e
  /// outras opções quando vais escolher o parceiro" — localização do
  /// telemóvel, local do evento, pesquisa de localidade ou as zonas onde
  /// já há parceiros.
  Future<void> _showLocationPicker(List<String> options) async {
    final eventLocation = ref.read(eventControllerProvider).event?.location;
    final result = await showIslandSheet<String>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(AppRadius.xxl))),
      builder: (context) => LocationPickerSheet(options: options, eventLocation: eventLocation),
    );
    if (result != null && mounted) setState(() => _selectedLocation = result);
  }

  @override
  Widget build(BuildContext context) {
    // Pro sobe na lista (migração 161): reconstrói quando a lista chega.
    ref.watch(proPartnerIdsProvider);
    // Lojas desligadas no admin: volta sempre às Empresas.
    if (!(ref.watch(shopsEnabledProvider).value ?? true)) _tab = 0;
    final categoryOptionsAsync = ref.watch(partnerCategoryOptionsProvider);
    final partnersAsync = ref.watch(
      partnersProvider(widget.selectionMode ? widget.categorySlug : _filter),
    );
    final selectedLabel = categoryOptionsAsync.maybeWhen(
      data: (options) => options.where((o) => o.slug == _filter).firstOrNull?.label,
      orElse: () => null,
    );
    final eventLocation = ref.watch(eventControllerProvider).event?.location;
    // Localização efetiva: o que o cliente escolheu explicitamente
    // (incluindo "Todas as localizações", `''`), ou a localização do
    // casamento como sugestão inicial antes de escolher alguma.
    final effectiveLocation = _selectedLocation ?? eventLocation ?? '';
    // Sem parceiros na zona (pedido 2026-12-19, proposta B): diz-se numa
    // pílula suave ao lado da zona, em vez da caixa amarela por baixo.
    final noneNearTop = !widget.selectionMode &&
        effectiveLocation.isNotEmpty &&
        partnersAsync.maybeWhen(
          data: (list) =>
              list.isNotEmpty &&
              !list.any((s) => s.location == 'Âmbito nacional' || _near(s.location, effectiveLocation)),
          orElse: () => false,
        );
    final locationOptions = partnersAsync
        .maybeWhen(
          data: (list) => list
              .where((p) => p.location != 'Âmbito nacional')
              .expand((p) => p.location.split(', '))
              .where((l) => l.isNotEmpty),
          orElse: () => const Iterable<String>.empty(),
        )
        .toSet()
        .toList()
      ..sort();

    // Com uma categoria escolhida, os cartões dizem essa categoria (pedido
    // 2026-12-19: a quinta com 5 categorias aparecia em «Bandas e Músicos»
    // a dizer «Espaço / Quinta»).
    return PartnerCategoryFocus(
      slug: _filter,
      child: GradientScaffold(
      background: AppBackground.subtle,
      body: Stack(
        children: [
          NotificationListener<UserScrollNotification>(
            onNotification: _onScroll,
            child: SafeArea(top: false, 
            bottom: false,
            child: ScrollingHeader(
              header: [SizedBox(height: MediaQuery.paddingOf(context).top),
                // Sem título (pedido 2026-11-30): a localidade à esquerda e
                // os favoritos (preto 44) à direita.
                if (widget.selectionMode)
                  const PageHeader(topPadding: 8, showBack: true)
                else
                  Padding(
                    // A zona à mesma altura do Explorar (12 + 14, pedido
                    // 2026-12-19).
                    padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 26, AppTheme.screenMargin, 0),
                    child: Row(crossAxisAlignment: CrossAxisAlignment.center, children: [
                      // `Expanded` + à esquerda (pedido 2026-12-19): com o
                      // `Flexible` e o `Spacer` o coração ficava a meio.
                      // A zona e, sem parceiros lá, a pílula suave ao lado;
                      // num ecrã estreito a pílula passa para baixo.
                      Expanded(child: Align(alignment: Alignment.centerLeft, child: Wrap(
                        crossAxisAlignment: WrapCrossAlignment.center,
                        spacing: 8,
                        runSpacing: 0,
                        children: [
                      SnappyTap(
                    onTap: () => _showLocationPicker(locationOptions),
                    semanticLabel: 'Escolher a zona',
                    // O mesmo desenho do Explorar (pedido 2026-12-14): o
                    // pino 18 e a zona 16 negrito, sem caixa.
                    child: SizedBox(
                      height: 44,
                      child: Row(mainAxisSize: MainAxisSize.min, children: [
                        const Icon(Hi.mapPin, size: 18, color: AppTheme.ink),
                        const SizedBox(width: 6),
                        Flexible(
                          child: Text(
                            effectiveLocation.isEmpty ? 'Todas as zonas' : effectiveLocation,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink),
                          ),
                        ),
                      ]),
                    ),
                  ),
                      if (noneNearTop)
                        SnappyTap(
                          onTap: () => _showLocationPicker(locationOptions),
                          semanticLabel: 'Sem parceiros nesta zona, a ver todo o país. Mudar a zona',
                          child: const SoftPill('Sem parceiros, a ver todo o país', SoftTone.pending),
                        ),
                      ]))),
                      // O coração encostado à margem (pedido 2026-12-19:
                      // «olha a margem»): a área de toque 44 passa 10 para fora.
                      Transform.translate(
                        offset: const Offset(10, 0),
                        child: V2RoundButton(icon: Hi.heart, tooltip: 'Favoritos', onTap: _showFavoritesSheet),
                      ),
                    ]),
                  ),
                // Empresas (contratar, reservar) vs Lojas (presentes e
                // produtos), por cima das categorias (2026-11-11).
                // Sem as Lojas (desligadas no admin, piloto 2026-12-14), não
                // há escolha: só Empresas.
                if (!widget.selectionMode && (ref.watch(shopsEnabledProvider).value ?? true))
                  // Como as abas do painel (pedido 2026-12-14): a escolhida
                  // um pouco maior e a verde.
                  Padding(
                    padding: const EdgeInsets.only(top: 6),
                    child: LineTabs(
                      accent: true,
                      tabs: const [LineTab('Empresas'), LineTab('Lojas')],
                      selected: _tab,
                      onSelect: (i) => setState(() => _tab = i),
                    ),
                  ),
                if (!(_tab == 1 && !widget.selectionMode)) ...[
                Padding(
                  padding: const EdgeInsets.fromLTRB(
                    AppTheme.screenMargin,
                    14,
                    AppTheme.screenMargin,
                    0,
                  ),
                  child: Row(
                    children: [
                      // A mesma pesquisa do Explorar (pedido 2026-12-19):
                      // cinzenta, sem linha, cantos 6, 48.
                      Expanded(
                        child: SearchPill(controller: _search, hint: 'Espaços, fotografia, flores…'),
                      ),
                      const SizedBox(width: 10),
                      SnappyTap(
                        onTap: _showFilters,
                        child: Container(
                          width: 48,
                          height: 48,
                          alignment: Alignment.center,
                          // Ao lado da pesquisa, no mesmo cinzento.
                          decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
                          child: const Icon(
                            Hi.adjustmentsHorizontal,
                            size: 20,
                            color: AppTheme.ink,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                // Categorias em pílulas por baixo da pesquisa (mockup,
                // 2026-10-19) — antes estavam na barra de baixo.
                if (!widget.selectionMode)
                  categoryOptionsAsync.maybeWhen(
                    data: (options) {
                      // Desenho fixo das categorias (2026-11-25).
                      // "Todos" fica preso à esquerda (pedido 2026-11) e as
                      // categorias deslizam e desaparecem por baixo dele.
                      // Pedido 2026-12-13: no máximo 3 à vista (o «Todos» e
                      // duas), todas da mesma largura e com o texto ao
                      // centro; as outras chegam-se a deslizar.
                      // Como as abas do painel (pedido 2026-12-14): «Todos» e
                      // as categorias, 3 à vista, a escolhida maior e verde.
                      final sel = _filter == null ? 0 : options.indexWhere((o) => o.slug == _filter) + 1;
                      return Padding(
                        padding: const EdgeInsets.only(top: 6),
                        child: LineTabs(
                          accent: true,
                          tabs: [const LineTab('Todos'), for (final o in options) LineTab(o.label)],
                          selected: sel < 0 ? 0 : sel,
                          onSelect: (i) {
                            final o = i == 0 ? null : options[i - 1];
                            setState(() => _filter = o?.slug);
                            trackInterest(o?.slug, 'filter');
                          },
                        ),
                      );
                    },
                    orElse: () => const SkeletonPills(),
                  ),
                // A feita no admin (Modo criador) fica no lugar da caixa automática.
                if (!widget.selectionMode && _tab == 0 && _filter == null)
                  if (pickTopCard(ref.watch(pageAdsProvider('parceiros')).value ?? const <AppCard>[], 'parceiros.topo', effectiveLocation)
                      case final top?)
                    Padding(
                      padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
                      child: CreatorSlot(anchor: 'parceiros.topo', label: 'Caixa verde (A)', cardId: top.id, child: CreatorHeroCard(card: top)),
                    )
                  else if (creatorMode)
                    const Padding(
                      padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
                      child: CreatorSlot(anchor: 'parceiros.topo', label: 'Caixa verde (A)'),
                    )
                  else
                    _MissingHero(onPick: (slug) => setState(() => _filter = slug)),
                if (widget.selectionMode)
                  Padding(
                    padding: const EdgeInsets.fromLTRB(
                      AppTheme.screenMargin,
                      12,
                      AppTheme.screenMargin,
                      0,
                    ),
                    child: Align(
                      alignment: Alignment.centerLeft,
                      child: Text(
                        selectedLabel == null
                            ? 'Escolhe um parceiro para esta tarefa.'
                            : 'Escolhe um parceiro de ${selectedLabel.toLowerCase()} para esta tarefa.',
                        style: Theme.of(context).textTheme.bodyMedium,
                      ),
                    ),
                  )
                ],
              ],
              body: _tab == 1 && !widget.selectionMode
                  ? const GiftShopView(bottomPadding: 190, showListLink: true)
                  : partnersAsync.when(
                    // Esqueleto com o desenho da página real (2026-11-24).
                    loading: () => const SkeletonPartnersPage(),
                    error: (err, st) => AsyncErrorView(message: 'Não foi possível carregar parceiros.', onRetry: () => ref.invalidate(
                      partnersProvider(widget.selectionMode ? widget.categorySlug : _filter),
                    )),
                    data: (allPartners) {
                      // Filtra pela localização escolhida pelo cliente
                      // — "Âmbito nacional" nunca é excluído (esse
                      // parceiro serve qualquer área).
                      final byLocation = effectiveLocation.isEmpty
                          ? allPartners
                          : allPartners
                                .where(
                                  (s) =>
                                      s.location == 'Âmbito nacional' ||
                                      _near(s.location, effectiveLocation),
                                )
                                .toList();
                      final query = _search.text.trim().toLowerCase();
                      // Sem ninguém na zona escolhida: mostra todos, com
                      // um aviso, em vez de uma página vazia.
                      final noneNear = effectiveLocation.isNotEmpty && byLocation.isEmpty && allPartners.isNotEmpty;
                      final pool = noneNear ? allPartners : byLocation;
                      final partners = _applyAdvanced(query.isEmpty
                          ? pool
                          : pool
                                .where(
                                  (s) => s.name.toLowerCase().contains(query),
                                )
                                .toList());
                      // Destaques para esta pessoa (migração 155): pagos e
                      // grátis, das categorias que anda a procurar, a rodar.
                      // Sem a migração: o carrossel antigo.
                      final picks = widget.selectionMode
                          ? null
                          : ref.watch(featuredForMeProvider((location: effectiveLocation, category: _filter, limit: 6))).value;
                      final byId = {for (final p in allPartners) p.id: p};
                      final picked = picks == null
                          ? const <Partner>[]
                          : [for (final k in picks) if (byId[k.partnerId] != null) byId[k.partnerId]!];
                      final auto = picked.isNotEmpty ? picked : featured(partners);
                      // A ordem escolhida no admin (Modo criador, 261) vem
                      // primeiro; os outros a seguir, pela regra de sempre.
                      final pinned = [
                        for (final id in ref.watch(featuredOrderProvider).value ?? const <String>[])
                          if (byId[id] != null) byId[id]!,
                      ];
                      final featuredList = [
                        ...pinned,
                        for (final p in auto)
                          if (!pinned.any((x) => x.id == p.id)) p,
                      ];
                      final paidIds = {for (final k in picks ?? const <FeaturedPick>[]) if (k.paid) k.partnerId};
                      // Publicidade (pedido 2026-12-19, 260): C no 3.º cartão
                      // de «Em destaque» e B entre a 1.ª e a 2.ª secção.
                      final ads = widget.selectionMode
                          ? const <AppCard>[]
                          : (ref.watch(pageAdsProvider('parceiros')).value ?? const <AppCard>[]);
                      final adCRaw = pickCarouselAd(ads, 'parceiros.destaque', effectiveLocation);
                      final adCPartner = adCRaw == null
                          ? null
                          : adCRaw.partnerId != null
                              ? byId[adCRaw.partnerId]
                              : (adCRaw.demo ? partners.where((p) => !featuredList.any((f) => f.id == p.id)).firstOrNull : null);
                      final adB = pickBannerAd(ads, 'parceiros.meio', effectiveLocation);
                      if (partners.isEmpty) {
                        return Center(
                          child: Text(
                            _hasAdvancedFilters
                                ? 'Sem parceiros com estes filtros.'
                                : query.isEmpty
                                ? 'Sem parceiros nesta localização.'
                                : 'Sem parceiros para "${_search.text.trim()}".',
                          ),
                        );
                      }
                      // Mockup «Parceiros · cartões novos» (2026-11-20): secções
                      // em carrossel e, por baixo, todos com o mesmo cartão a
                      // toda a largura. Só as linhas à vista são construídas.
                      final browsing = !widget.selectionMode && query.isEmpty && !_hasAdvancedFilters;
                      final sections = <(String, List<Partner>, Set<String>, String?)>[];
                      if (browsing) {
                        if (featuredList.isNotEmpty) {
                          final withAd = [...featuredList];
                          if (adCPartner != null) {
                            withAd.removeWhere((p) => p.id == adCPartner.id);
                            withAd.insert(withAd.length < 2 ? withAd.length : 2, adCPartner);
                          }
                          sections.add((
                            effectiveLocation.isEmpty || noneNear ? 'Em destaque' : 'Em destaque perto de ti',
                            withAd,
                            {for (final p in featuredList) p.id},
                            null,
                          ));
                        }
                        final top = partners.where((p) => (p.rating ?? 0) > 0).toList()
                          ..sort((a, b) => (b.rating ?? 0).compareTo(a.rating ?? 0));
                        if (top.length >= 2) sections.add(('Mais bem avaliados', top.take(8).toList(), const {}, null));
                        final fresh = partners.where(PartnerBigCard.isNew).toList();
                        if (fresh.length >= 2) sections.add(('Novos na À Nossa!', fresh.take(8).toList(), const {}, null));
                        // Sem carrosséis por categoria em «Todos» (pedido do
                        // Rafael, 2026-11-22): as categorias já estão nas
                        // pílulas de cima.
                      }
                      final head = <Widget>[
                        for (final (i, sec) in sections.indexed) ...[
                          // Títulos grossos 22 em maiúsculas (mockup «tri»).
                          Padding(
                            padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, i == 0 ? 20 : 26, AppTheme.screenMargin, 14),
                            child: Row(children: [
                              Expanded(child: BigTitle(sec.$1)),
                              if (sec.$4 != null)
                                SnappyTap(
                                  onTap: () => setState(() => _filter = sec.$4),
                                  child: const Text('Ver todos',
                                      style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.action)),
                                ),
                            ]),
                          ),
                          CreatorArea(
                            anchor: i == 0 ? 'parceiros.destaque' : 'parceiros.secao$i',
                            child: PartnerCarousel(
                            partners: sec.$2,
                            highlighted: sec.$3,
                            // Os pagos levam «Patrocinado» (só em «Em destaque»).
                            sponsored: i == 0 ? paidIds : const {},
                            ads: i == 0 && adCPartner != null && adCRaw != null ? {adCPartner.id: adCRaw} : const {},
                            creatorAnchor: i == 0 ? 'parceiros.destaque' : null,
                            // No máximo 5; o «Ver mais» abre a secção toda.
                            onSeeAll: () => openSeeAll(
                              context,
                              title: sec.$1,
                              count: sec.$2.length,
                              itemBuilder: (ctx, k) => PartnerBigCard(
                                partner: sec.$2[k],
                                width: null,
                                sponsored: (i == 0 && paidIds.contains(sec.$2[k].id)) || sec.$2[k].id == adCPartner?.id,
                                onTap: () => _openDetails(ctx, sec.$2[k]),
                              ),
                            ),
                            onTap: (p) {
                              // Destaque pago: a reserva que vier daqui paga +6%.
                              if (sec.$3.contains(p.id) && paidIds.contains(p.id)) trackPromotionClick(p.id);
                              _openDetails(context, p);
                            },
                          ),
                          ),
                          // B entre a 1.ª e a 2.ª secção (ou depois da única).
                          if (i == 0 && adB != null)
                            CreatorSlot(
                              anchor: 'parceiros.meio',
                              label: 'Foto grande (B)',
                              cardId: adB.id,
                              child: SponsoredBanner(
                                card: adB,
                                padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 24, AppTheme.screenMargin, 0),
                              ),
                            )
                          else if (i == 0 && creatorMode)
                            const Padding(
                              padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, 24, AppTheme.screenMargin, 0),
                              child: CreatorSlot(anchor: 'parceiros.meio', label: 'Foto grande (B)', emptyHeight: 120),
                            ),
                        ],
                        if (!widget.selectionMode)
                          Padding(
                            padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, sections.isEmpty ? 12 : 4, AppTheme.screenMargin, 12),
                            child: Row(
                              children: [
                                Expanded(
                                  child: Text(
                                    '${partners.length} ${partners.length == 1 ? 'parceiro' : 'parceiros'}',
                                    style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink),
                                  ),
                                ),
                                SnappyTap(
                                  onTap: _showFilters,
                                  child: Text(
                                    _hasAdvancedFilters ? 'Filtros ativos' : 'Filtrar',
                                    style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.accentOliveDark),
                                  ),
                                ),
                              ],
                            ),
                          ),
                      ];
                      return EdgeFade(
                        topFadeHeight: 0, // sem o desvanecer branco no topo (2026-11-23)
                        bottomFadeHeight: 140,
                        child: ListView.builder(
                          padding: EdgeInsets.fromLTRB(
                            0,
                            0,
                            0,
                            widget.selectionMode ? 40 : 200,
                          ),
                          // 15 de cada vez, com «Ver mais» (pedido 2026-12-19).
                          itemCount: head.length + (partners.length < _listShown ? partners.length : _listShown) + (partners.length > _listShown ? 1 : 0),
                          itemBuilder: (context, i) {
                            if (i < head.length) return head[i];
                            final shownCount = partners.length < _listShown ? partners.length : _listShown;
                            if (i - head.length == shownCount) {
                              return Padding(
                                padding: const EdgeInsets.only(bottom: 10),
                                child: SeeMoreButton(onTap: () => setState(() => _listShown += kVerticalPage)),
                              );
                            }
                            final partner = partners[i - head.length];
                            final last = i - head.length == shownCount - 1;
                            // Linha grossa entre cartões empilhados (2026-11-22).
                            return Padding(
                              padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
                              child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                                PartnerBigCard(
                                  partner: partner,
                                  width: null,
                                  onTap: () => _openDetails(context, partner),
                                ),
                                if (!last) const CardsDivider() else const SizedBox(height: 10),
                              ]),
                            );
                          },
                        ),
                      );
                    },
                  ),
            ),
          ),
          ),
          if (!widget.selectionMode)
            Positioned(
              left: 0,
              right: 0,
              bottom: 0,
              child: IgnorePointer(
                ignoring: _navHidden,
                child: AnimatedSlide(
                  offset: _navHidden ? const Offset(0, 1.3) : Offset.zero,
                  duration: const Duration(milliseconds: 220),
                  curve: Curves.easeOutCubic,
                  // Empresas / Lojas só no topo da página (2026-11-11).
                  child: const FloatingBottomNav(current: AppTab.partners),
                ),
              ),
            ),
        ],
      ),
    ),
    );
  }

  Future<void> _openDetails(BuildContext context, Partner partner) async {
    final chosen = await PartnerDetailScreen.show(
      context,
      partner,
      selectionMode: widget.selectionMode,
    );
    if (chosen != null && context.mounted) {
      Navigator.of(context).pop(chosen);
    }
  }
}

/// "Perto de ti": a zona do parceiro bate com a localização escolhida
/// nos dois sentidos — "Grande Lisboa" encontra quem serve "Lisboa" e
/// vice-versa (antes só um sentido, e o evento em "Grande Lisboa" não
/// via os parceiros de Lisboa).
bool _near(String partnerAreas, String wanted) {
  final w = wanted.toLowerCase().trim();
  if (w.isEmpty) return true;
  for (final area in partnerAreas.toLowerCase().split(', ')) {
    final a = area.trim();
    if (a.isEmpty) continue;
    if (a.contains(w) || w.contains(a)) return true;
  }
  return false;
}

extension _FirstOrNull<T> on Iterable<T> {
  T? get firstOrNull => isEmpty ? null : first;
}

/// Carrossel de categorias estilo "escolhas populares" (ícone numa
/// bolha + rótulo por baixo, como em apps de entregas). Ao contrário do
/// [CoverFlowPicker] partilhado (que centra a opção), aqui a opção
/// selecionada fica maior e encostada à esquerda — mostra sempre 3 a 4
/// categorias de cada vez, com espaço visível entre elas.

/// Os mais bem avaliados (com avaliações reais), para o carrossel.
/// Carrossel "Em destaque" (2026-10-20): primeiro os escolhidos à mão no
/// admin, depois o automático (melhor avaliação), até 6.
List<Partner> featured(List<Partner> all) {
  final manual = all.where((p) => p.featured).toList();
  final rest = all.where((p) => !p.featured).toList();
  final rated = rest.where((p) => (p.rating ?? 0) > 0).toList()
    ..sort((a, b) => (b.rating ?? 0).compareTo(a.rating ?? 0));
  final auto = rated.length >= 3 ? rated : [...rated, ...rest.where((p) => (p.rating ?? 0) <= 0)];
  return [...manual, ...auto].take(6).toList();
}

/// Sheet de favoritos — pedido explícito do utilizador: "mesmo estilo
/// de janela que a página de notificações" (`_NotificationsSheet` em
/// `home_feed_screen.dart`). Mesma arquitetura: `DraggableScrollableSheet`
/// branco com cantos arredondados a subir do fundo, sobre `favorite_partners`
/// real (não uma lista inventada).
class _FavoritesSheet extends ConsumerWidget {
  const _FavoritesSheet();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final favoriteIds = ref.watch(favoritePartnersControllerProvider.select((s) => s.partnerIds));
    final partnersAsync = ref.watch(partnersProvider(null));

    return DraggableScrollableSheet(
      initialChildSize: 0.75,
      minChildSize: 0.4,
      maxChildSize: 0.92,
      expand: false,
      builder: (context, scrollController) {
        return Container(
          decoration: const BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.vertical(top: Radius.circular(AppRadius.xl)),
          ),
          child: SafeArea(
            child: Column(
              children: [
                const SizedBox(height: 10),
                const SizedBox.shrink(),
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
                  child: Row(
                    children: [
                      Text('Favoritos', style: Theme.of(context).textTheme.titleLarge),
                      const Spacer(),
                      Icon(Hi.heart, size: 18, color: AppTheme.accentOliveDark),
                    ],
                  ),
                ),
                const SizedBox(height: 14),
                Expanded(
                  child: partnersAsync.when(
                    loading: () => const SingleChildScrollView(
                          physics: NeverScrollableScrollPhysics(),
                          child: SkeletonPhotoCardList(count: 2),
                        ),
                    error: (err, st) => AsyncErrorView(message: 'Não foi possível carregar os favoritos.', onRetry: () => ref.invalidate(partnersProvider(null))),
                    data: (allPartners) {
                      final favorites = allPartners.where((p) => favoriteIds.contains(p.id)).toList();
                      if (favorites.isEmpty) {
                        return Center(
                          child: Padding(
                            padding: const EdgeInsets.all(24),
                            child: Text(
                              'Toca no coração de um parceiro para o guardar aqui.',
                              textAlign: TextAlign.center,
                              style: TextStyle(color: AppTheme.inkMuted),
                            ),
                          ),
                        );
                      }
                      return ListView(
                        controller: scrollController,
                        padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
                        children: [
                          for (final (i, partner) in favorites.indexed)
                            PartnerListRow(
                              partner: partner,
                              first: i == 0,
                              trailing: FavoriteHeart(partner),
                              onTap: () async {
                                await PartnerDetailScreen.show(context, partner);
                              },
                            ),
                        ],
                      );
                    },
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}


enum _PartnerSort { relevance, priceAsc, rating }

class _AdvancedFilters {
  final double? maxPrice;
  final double? minRating;
  final _PartnerSort sort;

  const _AdvancedFilters(this.maxPrice, this.minRating, this.sort);
}

/// Filtros avançados de parceiros — preço máximo, avaliação mínima e
/// ordenação. Antes o botão mostrava "Filtros avançados em breve".
class _FiltersSheet extends StatefulWidget {
  final _AdvancedFilters initial;

  const _FiltersSheet({required this.initial});

  @override
  State<_FiltersSheet> createState() => _FiltersSheetState();
}

class _FiltersSheetState extends State<_FiltersSheet> {
  late double? _maxPrice = widget.initial.maxPrice;
  late double? _minRating = widget.initial.minRating;
  late _PartnerSort _sort = widget.initial.sort;

  static const _prices = <double?>[null, 1000, 2500, 5000, 10000];
  static const _ratings = <double?>[null, 4, 4.5];

  Widget _chips<T>(List<T> values, T selected, String Function(T) label, ValueChanged<T> onTap) {
    return Wrap(
      spacing: 8,
      runSpacing: 8,
      children: [
        for (final v in values)
          ChoiceChip(
            label: Text(label(v)),
            selected: v == selected,
            showCheckmark: false,
            // Compactos (2026-11): a folha cortava os botões no fim.
            visualDensity: VisualDensity.compact,
            materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
            selectedColor: AppTheme.accentOliveDark,
            labelStyle: TextStyle(
              fontSize: AppFontSize.sm + 2,
              color: v == selected ? Colors.white : AppTheme.ink,
              fontWeight: FontWeight.w600,
            ),
            onSelected: (_) => setState(() => onTap(v)),
          ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final title = Theme.of(context).textTheme.titleSmall?.copyWith(fontWeight: FontWeight.w700);
    // Opções roláveis e botões sempre visíveis no fundo (antes ficavam
    // cortados quando a folha não cabia).
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 12, 22, 0),
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            const SizedBox.shrink(),
            const SizedBox(height: 14),
            Text('Filtros', style: Theme.of(context).textTheme.titleLarge),
          ]),
        ),
        Flexible(
          child: SingleChildScrollView(
            padding: const EdgeInsets.fromLTRB(22, 14, 22, 8),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text('Preço até', style: title),
                const SizedBox(height: 8),
                _chips<double?>(_prices, _maxPrice, (v) => v == null ? 'Qualquer' : euros(v), (v) => _maxPrice = v),
                const SizedBox(height: 16),
                Text('Avaliação', style: title),
                const SizedBox(height: 8),
                _chips<double?>(
                  _ratings,
                  _minRating,
                  (v) => v == null ? 'Qualquer' : '${v.toString().replaceAll('.', ',')}+',
                  (v) => _minRating = v,
                ),
                const SizedBox(height: 16),
                Text('Ordenar por', style: title),
                const SizedBox(height: 8),
                _chips<_PartnerSort>(
                  _PartnerSort.values,
                  _sort,
                  (v) => switch (v) {
                    _PartnerSort.relevance => 'Relevância',
                    _PartnerSort.priceAsc => 'Preço mais baixo',
                    _PartnerSort.rating => 'Melhor avaliação',
                  },
                  (v) => _sort = v,
                ),
              ],
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(22, 8, 22, 18),
          child: Row(
            children: [
              Expanded(
                child: PressScale(child: OutlinedButton(
                  onPressed: () => Navigator.of(context).pop(
                    const _AdvancedFilters(null, null, _PartnerSort.relevance),
                  ),
                  child: const Text('Limpar'),
                )),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: PressScale(child: ElevatedButton(
                  onPressed: () => Navigator.of(context).pop(
                    _AdvancedFilters(_maxPrice, _minRating, _sort),
                  ),
                  child: const Text('Aplicar'),
                )),
              ),
            ],
          ),
        ),
      ],
    );
  }
}


class LocationPickerSheet extends StatefulWidget {
  final List<String> options;
  final String? eventLocation;

  const LocationPickerSheet({super.key, required this.options, this.eventLocation});

  @override
  State<LocationPickerSheet> createState() => _LocationPickerSheetState();
}

class _LocationPickerSheetState extends State<LocationPickerSheet> {
  bool _locating = false;

  Future<void> _useCurrent() async {
    // Pede a localização outra vez, se for preciso (2026-10-25).
    if (!await ensurePermission(context, AppPermission.location)) return;
    if (!mounted) return;
    setState(() => _locating = true);
    try {
      final pos = await currentPosition();
      final loc = await reverseGeocode(pos.latitude, pos.longitude);
      final place = loc.city.isNotEmpty ? loc.city : loc.region;
      if (!mounted) return;
      if (place.isEmpty) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível perceber a localidade.')));
      } else {
        Navigator.of(context).pop(place);
      }
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(e is LocationException ? e.message : 'Não foi possível obter a localização.')),
      );
    } finally {
      if (mounted) setState(() => _locating = false);
    }
  }

  Widget _tile(IconData icon, String title, {String? subtitle, required VoidCallback onTap, Widget? leading}) {
    return ListTile(
      contentPadding: EdgeInsets.zero,
      leading: leading ?? Icon(icon, color: AppTheme.accentOliveDark),
      title: Text(title, style: const TextStyle(fontWeight: FontWeight.w700, color: AppTheme.ink)),
      subtitle: subtitle == null ? null : Text(subtitle, style: const TextStyle(color: AppTheme.inkMuted)),
      onTap: onTap,
    );
  }

  @override
  Widget build(BuildContext context) {
    final event = widget.eventLocation?.trim() ?? '';
    return SafeArea(
      child: Padding(
        padding: EdgeInsets.fromLTRB(24, 16, 24, 16 + MediaQuery.of(context).viewInsets.bottom),
        child: ConstrainedBox(
          constraints: BoxConstraints(maxHeight: MediaQuery.of(context).size.height * 0.8),
          child: ListView(
            shrinkWrap: true,
            children: [
              const SizedBox.shrink(),
              const SizedBox(height: 14),
              const Text('Onde procurar parceiros?', style: TextStyle(fontSize: AppFontSize.h3, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              const SizedBox(height: 8),
              _tile(
                Hi.viewfinderCircle,
                'Usar a minha localização atual',
                subtitle: 'Parceiros perto de onde estás',
                leading: _locating
                    ? const SizedBox(width: 24, height: 24, child: CircularProgressIndicator(strokeWidth: 2.5))
                    : null,
                onTap: _locating ? () {} : _useCurrent,
              ),
              if (event.isNotEmpty)
                _tile(Hi.sparkles, 'Local do evento', subtitle: event, onTap: () => Navigator.of(context).pop(event)),
              _tile(Hi.globeEuropeAfrica, 'Todas as localizações', onTap: () => Navigator.of(context).pop('')),
              const SizedBox(height: 8),
              // Procurar com o Google (seletor de moradas, 2026-11-20).
              _tile(Hi.magnifyingGlass, 'Procurar uma localidade', onTap: () async {
                final picked = await showAddressPicker(context, title: 'Onde procurar parceiros?', citiesOnly: true);
                if (picked == null || !context.mounted) return;
                final place = picked.city.isNotEmpty ? picked.city : picked.name;
                Navigator.of(context).pop(place);
              }),
              if (widget.options.isNotEmpty) ...[
                const SizedBox(height: 16),
                const Text('ONDE HÁ PARCEIROS', style: TextStyle(fontSize: AppFontSize.sm, fontWeight: FontWeight.w700, letterSpacing: 1, color: Color(0xFF6E6A63))),
                for (final o in widget.options)
                  _tile(Hi.mapPin, o, onTap: () => Navigator.of(context).pop(o)),
              ],
            ],
          ),
        ),
      ),
    );
  }
}

/// Caixa de destaque dos Parceiros (pedido 2026-12-14, mockup «principais»):
/// o que ainda falta no evento aberto (que ainda vem aí), e o botão que
/// filtra os parceiros dessa categoria. Sem nada a faltar, não aparece.
class _MissingHero extends ConsumerWidget {
  final ValueChanged<String> onPick;
  const _MissingHero({required this.onPick});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final ev = ref.watch(eventControllerProvider).event;
    if (ev == null) return const SizedBox.shrink();
    final now = DateTime.now();
    if (ev.eventDate != null && ev.eventDate!.isBefore(DateTime(now.year, now.month, now.day))) return const SizedBox.shrink();
    final bookings = ref.watch(coupleBookingsProvider).value;
    if (bookings == null) return const SizedBox.shrink();
    final proposals = ref.watch(pendingProposalsProvider).value ?? const [];
    final missing = orgMissingCategories(ev.eventType, [
      for (final b in bookings)
        if (b.eventId == ev.id) b.category,
      for (final p in proposals)
        if (p.eventId == ev.id) p.category,
    ]);
    if (missing.isEmpty) return const SizedBox.shrink();
    final names = [for (final m in missing.take(2)) m.$2.toLowerCase()];
    return Padding(
      padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
      child: HeroGreenCard(
        kicker: 'Para ${capFirst(ev.displayNames)}',
        // Cabe em duas linhas sem «…» (pedido 2026-12-19).
        title: missing.length > 2 ? 'Ainda falta ${names.first} e mais ${missing.length - 1}' : 'Ainda falta ${names.join(' e ')}',
        cta: 'Ver ${names.first}',
        reaction: Estrela.ideia,
        onTap: () => onPick(missing.first.$1),
      ),
    );
  }
}
