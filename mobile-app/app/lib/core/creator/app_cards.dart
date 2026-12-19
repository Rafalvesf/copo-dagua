import 'dart:math';

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../auth/auth_controller.dart';
import '../models/models.dart';
import '../supabase/supabase_config.dart';
import 'creator_bridge.dart';

/// Cartão do Modo criador (migração 257), feito no admin, página Publicidade:
/// A, a caixa verde do topo (sugestão da app, sem «Patrocinado»); C, o cartão
/// «Patrocinado» no 3.º lugar de um carrossel; e B, a foto a toda a largura
/// entre a 1.ª e a 2.ª secção.
class AppCard {
  final String id;
  final String anchor;
  final String design;
  final String? kicker;
  final String title;
  final String? body;
  final String? ctaLabel;
  final String? ctaRoute;
  final String? imageUrl;
  final String? partnerId;
  final String? eventId;
  final String? mascot;
  final String? bigText;
  final bool sponsored;
  final List<String> zones;
  final List<String> audience;
  final int priority;

  /// Só na pré-visualização (`?anuncios=demo`): nunca se regista.
  final bool demo;

  const AppCard({
    required this.id,
    required this.anchor,
    required this.design,
    required this.title,
    this.kicker,
    this.body,
    this.ctaLabel,
    this.ctaRoute,
    this.imageUrl,
    this.partnerId,
    this.eventId,
    this.mascot,
    this.bigText,
    this.sponsored = true,
    this.zones = const [],
    this.audience = const ['couple', 'guest', 'partner'],
    this.priority = 0,
    this.demo = false,
  });

  factory AppCard.fromRow(Map<String, dynamic> r, {bool demo = false}) => AppCard(
        id: r['id'] as String,
        anchor: r['anchor'] as String,
        design: r['design'] as String,
        kicker: r['kicker'] as String?,
        title: r['title'] as String? ?? '',
        body: r['body'] as String?,
        ctaLabel: r['cta_label'] as String?,
        ctaRoute: r['cta_route'] as String?,
        imageUrl: r['image_url'] as String?,
        partnerId: r['partner_id'] as String?,
        eventId: r['event_id'] as String?,
        mascot: r['mascot'] as String?,
        bigText: r['big_text'] as String?,
        sponsored: r['sponsored'] as bool? ?? false,
        zones: [for (final z in (r['zones'] as List?) ?? const []) '$z'],
        audience: [for (final a in (r['audience'] as List?) ?? const []) '$a'],
        priority: (r['priority'] as num?)?.toInt() ?? 0,
        demo: demo,
      );

  /// Para onde vai o toque: o link do cartão, ou a página do parceiro / do
  /// evento.
  String? get route =>
      ctaRoute ?? (partnerId != null ? '/parceiro/$partnerId' : (eventId != null ? '/evento/$eventId' : null));

  /// Zonas vazias = todas; senão, a zona escolhida tem de estar na lista.
  bool fitsZone(String? zone) {
    if (zones.isEmpty) return true;
    final z = (zone ?? '').trim().toLowerCase();
    if (z.isEmpty) return false;
    return zones.any((x) {
      final y = x.trim().toLowerCase();
      return y == z || z.contains(y) || y.contains(z);
    });
  }
}

/// `?anuncios=demo` no link: mostra publicidade de exemplo para ver os
/// lugares e o desenho, sem nada na base de dados.
bool get adsDemo {
  final u = Uri.base;
  return u.queryParameters['anuncios'] == 'demo' || u.fragment.contains('anuncios=demo');
}

List<AppCard> _demoCards(String page) => switch (page) {
      'explorar' => const [
          AppCard(
            id: 'demo-c-explorar',
            anchor: 'explorar.para_ti',
            design: 'event',
            title: 'Menu de Natal',
            body: 'Taberna do Freixo, desde 28 €',
            demo: true,
          ),
          AppCard(
            id: 'demo-b-explorar',
            anchor: 'explorar.meio',
            design: 'photo_banner',
            title: 'Taberna do Freixo',
            body: 'Menu de Natal desde 28 €, Porto',
            ctaLabel: 'Ver',
            demo: true,
          ),
        ],
      'parceiros' => const [
          // Na demonstração o parceiro é um dos que já aparecem na lista.
          AppCard(
            id: 'demo-c-parceiros',
            anchor: 'parceiros.destaque',
            design: 'partner',
            title: 'Parceiro patrocinado',
            demo: true,
          ),
          AppCard(
            id: 'demo-b-parceiros',
            anchor: 'parceiros.meio',
            design: 'photo_banner',
            title: 'Quinta do Freixo',
            body: 'Casamentos com vista para o rio',
            ctaLabel: 'Ver',
            demo: true,
          ),
        ],
      _ => const [],
    };

/// A publicidade publicada de uma página (`explorar`, `parceiros`), a
/// maior prioridade primeiro. Vazia sem a 257 ou sem nada publicado.
final pageAdsProvider = FutureProvider.autoDispose.family<List<AppCard>, String>((ref, page) async {
  final role = ref.watch(authControllerProvider.select((s) => s.profile?.role));
  final who = switch (role) {
    UserRole.partner => 'partner',
    UserRole.guest => 'guest',
    _ => 'couple',
  };
  if (adsDemo) return _demoCards(page);
  // Dentro do Modo criador do admin: os cartões que o admin mandou.
  if (creatorMode) {
    final sent = ref.watch(creatorCardsProvider) ?? const <AppCard>[];
    return [for (final c in sent) if (c.anchor.startsWith('$page.')) c];
  }
  try {
    final rows = await supabase
        .from('app_cards')
        .select()
        .like('anchor', '$page.%')
        .order('priority', ascending: false) as List;
    return [
      for (final r in rows)
        if (AppCard.fromRow(r as Map<String, dynamic>) case final c when c.audience.isEmpty || c.audience.contains(who)) c,
    ];
  } catch (_) {
    return const <AppCard>[];
  }
});

final _rng = Random();

/// C: um dos cartões do carrossel, à sorte (os anunciantes vão rodando).
AppCard? pickCarouselAd(List<AppCard> ads, String anchor, String? zone) {
  final list = [for (final c in ads) if (c.anchor == anchor && c.fitsZone(zone)) c];
  if (list.isEmpty) return null;
  return list[_rng.nextInt(list.length)];
}

/// B: o de maior prioridade para a zona.
AppCard? pickBannerAd(List<AppCard> ads, String anchor, String? zone) {
  for (final c in ads) {
    if (c.anchor == anchor && c.design == 'photo_banner' && c.fitsZone(zone)) return c;
  }
  return null;
}

const _topDesigns = {'hero_green', 'hero_line', 'hero_info'};

/// A caixa do topo feita no admin (a de maior prioridade para a zona): a
/// verde, a branca com a seta ou a verde clara com o número. Quando existe,
/// fica no lugar da caixa automática da app.
AppCard? pickTopCard(List<AppCard> cards, String anchor, String? zone) {
  for (final c in cards) {
    if (c.anchor == anchor && _topDesigns.contains(c.design) && c.fitsZone(zone)) return c;
  }
  return null;
}

/// A ordem do «Em destaque» escolhida no admin (migração 261); no Modo
/// criador, a que o admin está a escolher.
final featuredOrderProvider = FutureProvider.autoDispose<List<String>>((ref) async {
  if (creatorMode) return ref.watch(creatorFeaturedProvider) ?? const <String>[];
  try {
    final rows = await supabase.from('app_featured_order').select('partner_id').order('position') as List;
    return [for (final r in rows) '${(r as Map)['partner_id']}'];
  } catch (_) {
    return const <String>[];
  }
});

/// Quantas vezes por dia, no máximo, a mesma pessoa vê a publicidade grande
/// (B) neste aparelho. Depois disso, o lugar desaparece.
const kBannerDailyCap = 3;

final _seenThisSession = <String>{};

/// Regista uma vista (uma vez por cartão e por sessão) e conta-a no limite
/// do dia. Devolve se ainda se pode mostrar.
Future<bool> registerAdView(AppCard c, {bool capped = false}) async {
  if (c.demo) return true;
  if (_seenThisSession.contains(c.id)) return true;
  if (capped) {
    try {
      final prefs = await SharedPreferences.getInstance();
      final now = DateTime.now();
      final key = 'ad_views_${c.id}_${now.year}${now.month}${now.day}';
      final n = prefs.getInt(key) ?? 0;
      if (n >= kBannerDailyCap) return false;
      await prefs.setInt(key, n + 1);
    } catch (_) {}
  }
  _seenThisSession.add(c.id);
  await _log(c, 'view');
  return true;
}

Future<void> registerAdTap(AppCard c) => _log(c, 'tap');

Future<void> _log(AppCard c, String kind) async {
  if (c.demo || supabase.auth.currentUser == null) return;
  try {
    await supabase.from('app_card_events').insert({'card_id': c.id, 'kind': kind});
  } catch (_) {}
}
