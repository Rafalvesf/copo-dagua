import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/creator/app_cards.dart';
import '../../core/theme/app_theme.dart';
import '../hero_icons.dart';
import 'estrela.dart' show Estrela;
import 'page_hero_card.dart';
import 'sized_network_image.dart';
import 'snappy_tap.dart';

/// «Patrocinado» (pedido 2026-12-19): etiqueta reta branca com o texto
/// preto 12 negrito, sempre à vista em toda a publicidade (na UE a
/// publicidade tem de estar identificada). Branca para não se confundir com
/// as etiquetas verdes da app.
class SponsoredTag extends StatelessWidget {
  const SponsoredTag({super.key});

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
        color: Colors.white,
        child: const Text('Patrocinado',
            style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.ink)),
      );
}

/// Regista a vista da publicidade uma vez por sessão e, com [capped],
/// esconde-a depois de [kBannerDailyCap] vistas no dia.
class AdViewGate extends StatefulWidget {
  final AppCard card;
  final bool capped;
  final Widget child;
  const AdViewGate({super.key, required this.card, required this.child, this.capped = false});

  @override
  State<AdViewGate> createState() => _AdViewGateState();
}

class _AdViewGateState extends State<AdViewGate> {
  late Future<bool> _show = registerAdView(widget.card, capped: widget.capped);

  @override
  void didUpdateWidget(AdViewGate old) {
    super.didUpdateWidget(old);
    if (old.card.id != widget.card.id) _show = registerAdView(widget.card, capped: widget.capped);
  }

  @override
  Widget build(BuildContext context) => FutureBuilder<bool>(
        future: _show,
        builder: (context, s) => s.data == true ? widget.child : const SizedBox.shrink(),
      );
}

void _openAd(BuildContext context, AppCard c) {
  registerAdTap(c);
  final r = c.route;
  if (r != null) context.push(r);
}

Widget _adPhoto(AppCard c) => c.imageUrl?.isNotEmpty == true
    ? SizedNetworkImage(c.imageUrl!, fit: BoxFit.cover,
        errorBuilder: (_, _, _) => const ColoredBox(color: Color(0xFF3A3733)))
    : const ColoredBox(
        color: Color(0xFF3A3733),
        child: Center(child: Icon(Hi.sparkles, size: 32, color: Colors.white)),
      );

/// B, a publicidade grande (pedido 2026-12-19, mockup «banners», B): foto
/// reta 180 a toda a largura das caixas, véu escuro em baixo, «Patrocinado»
/// em cima à esquerda, o nome 20 e a frase 13 a branco e o botão branco 36
/// à direita. No máximo [kBannerDailyCap] vezes por dia neste aparelho.
class SponsoredBanner extends StatelessWidget {
  final AppCard card;
  final EdgeInsets padding;
  const SponsoredBanner({super.key, required this.card, this.padding = EdgeInsets.zero});

  @override
  Widget build(BuildContext context) => AdViewGate(
        card: card,
        capped: true,
        child: Padding(
          padding: padding,
          child: Semantics(
            button: true,
            label: 'Patrocinado: ${card.title}',
            child: SnappyTap(
              onTap: () => _openAd(context, card),
              child: SizedBox(
                height: 180,
                child: Stack(fit: StackFit.expand, children: [
                  _adPhoto(card),
                  const DecoratedBox(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [Color(0x00171713), Color(0x00171713), Color(0xB3171713)],
                        stops: [0, 0.35, 1],
                      ),
                    ),
                  ),
                  const Positioned(left: 10, top: 10, child: SponsoredTag()),
                  Positioned(
                    left: 14,
                    right: 12,
                    bottom: 12,
                    child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
                      Expanded(
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                          Text(card.title,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: Colors.white)),
                          if (card.body?.isNotEmpty == true)
                            Text(card.body!,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(fontSize: 13, color: Colors.white)),
                        ]),
                      ),
                      const SizedBox(width: 10),
                      Container(
                        height: 36,
                        padding: const EdgeInsets.symmetric(horizontal: 14),
                        alignment: Alignment.center,
                        decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(6)),
                        child: Text(card.ctaLabel?.isNotEmpty == true ? card.ctaLabel! : 'Ver',
                            style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                      ),
                    ]),
                  ),
                ]),
              ),
            ),
          ),
        ),
      );
}

/// C no Explorar (pedido 2026-12-19, mockup «banners», C): do tamanho dos
/// cartões de «Para ti» (foto quadrada reta 150, nome 16, frase 13), com
/// «Patrocinado» na foto.
class SponsoredSquareCard extends StatelessWidget {
  final AppCard card;
  const SponsoredSquareCard({super.key, required this.card});

  @override
  Widget build(BuildContext context) => AdViewGate(
        card: card,
        child: Semantics(
          button: true,
          label: 'Patrocinado: ${card.title}',
          child: SnappyTap(
            onTap: () => _openAd(context, card),
            child: SizedBox(
              width: 150,
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                SizedBox(
                  width: 150,
                  height: 150,
                  child: Stack(fit: StackFit.expand, children: [
                    _adPhoto(card),
                    const Positioned(left: 8, top: 8, child: SponsoredTag()),
                  ]),
                ),
                const SizedBox(height: 8),
                Text(card.title,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                if (card.body?.isNotEmpty == true)
                  Text(card.body!,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              ]),
            ),
          ),
        ),
      );
}


/// A caixa do topo feita no admin (Modo criador), com os desenhos que a app
/// já tem: a verde (`HeroGreenCard`), a branca com a seta (`HeroLineCard`) e
/// a verde clara com o número (`HeroInfoCard`).
class CreatorHeroCard extends StatelessWidget {
  final AppCard card;
  const CreatorHeroCard({super.key, required this.card});

  @override
  Widget build(BuildContext context) {
    final reaction = Estrela.values.where((e) => e.name == card.mascot).firstOrNull ?? Estrela.feliz;
    void tap() => _openAd(context, card);
    final Widget box = switch (card.design) {
      'hero_line' => HeroLineCard(title: card.title, text: card.body ?? '', reaction: reaction, onTap: tap),
      'hero_info' => () {
          final parts = (card.bigText ?? '').trim().split(RegExp(r'\s+'));
          return HeroInfoCard(
            big: parts.isEmpty ? '' : parts.first,
            small: parts.length > 1 ? parts.sublist(1).join(' ') : '',
            title: card.title,
            cta: card.ctaLabel ?? 'Ver',
            reaction: reaction,
            onTap: tap,
          );
        }(),
      _ => HeroGreenCard(kicker: card.kicker ?? '', title: card.title, cta: card.ctaLabel ?? 'Ver', reaction: reaction, onTap: tap),
    };
    return AdViewGate(card: card, child: box);
  }
}
