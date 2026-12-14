import 'package:flutter/material.dart';

import '../../core/theme/app_theme.dart';
import '../hero_icons.dart';
import 'estrela.dart';
import 'snappy_tap.dart';

/// Caixa de destaque das páginas da navbar (pedido do Rafael, 2026-12-14,
/// mockup «principais»): fundo verde 50 com a linha fina verde 100, a faixa
/// verde 4 à esquerda e cantos 6; o rótulo 11 a verde, o título 20, a frase
/// 13 e o botão verde 40 (cantos 14) com a seta; a mascote 92 à direita.
/// Só aparece quando há alguma coisa para dizer.
class PageHeroCard extends StatelessWidget {
  final String kicker;
  final String title;
  final String text;
  final String cta;
  final VoidCallback onTap;
  final Estrela reaction;

  /// Uma peça por baixo da frase (p. ex. a barra do perfil).
  final Widget? extra;

  const PageHeroCard({
    super.key,
    required this.kicker,
    required this.title,
    required this.text,
    required this.cta,
    required this.onTap,
    this.reaction = Estrela.feliz,
    this.extra,
  });

  @override
  Widget build(BuildContext context) {
    return SnappyTap(
      onTap: onTap,
      child: Container(
        decoration: const ShapeDecoration(
          color: AppTheme.green50,
          shape: RoundedSuperellipseBorder(
            borderRadius: BorderRadius.all(Radius.circular(6)),
            side: BorderSide(color: AppTheme.green100),
          ),
        ),
        clipBehavior: Clip.antiAlias,
        child: IntrinsicHeight(
          child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Container(width: 4, color: AppTheme.action),
            Expanded(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(12, 16, 12, 16),
                child: Row(children: [
                  Expanded(
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                      Text(kicker.toUpperCase(),
                          style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 1.5, color: AppTheme.action)),
                      const SizedBox(height: 4),
                      Text(title,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(fontSize: 20, height: 1.15, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                      const SizedBox(height: 4),
                      Text(text, maxLines: 3, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                      if (extra != null) ...[const SizedBox(height: 10), extra!],
                      const SizedBox(height: 12),
                      Container(
                        height: 40,
                        padding: const EdgeInsets.symmetric(horizontal: 14),
                        decoration: const ShapeDecoration(
                          color: AppTheme.action,
                          shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
                        ),
                        child: Row(mainAxisSize: MainAxisSize.min, children: [
                          Text(cta, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Colors.white)),
                          const SizedBox(width: 8),
                          const Icon(Hi.arrowRight, size: 16, color: Colors.white),
                        ]),
                      ),
                    ]),
                  ),
                  const SizedBox(width: 8),
                  ExcludeSemantics(child: EstrelaMascot(reaction, size: 92)),
                ]),
              ),
            ),
          ]),
        ),
      ),
    );
  }
}
