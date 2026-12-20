import 'package:flutter/material.dart';

import '../../core/theme/app_theme.dart';
import '../hero_icons.dart';
import 'estrela.dart';
import 'snappy_tap.dart';

// Caixas de destaque das páginas da navbar (pedido do Rafael, 2026-12-14,
// mockups «boxes» e «boxes2»): três desenhos, um por página —
// Explorar e Parceiros: [HeroGreenCard] (F); Meus eventos e Perfil:
// [HeroInfoCard] (D); Mensagens: [HeroLineCard] (A). Só aparecem quando há
// alguma coisa para dizer. Toca-se na caixa toda.

class _Arrow extends StatelessWidget {
  final Color color;
  final double size;
  const _Arrow(this.color, [this.size = 16]);
  @override
  Widget build(BuildContext context) => Icon(Hi.arrowRight, size: size, color: color);
}

/// Botão 40 com a seta (cantos 14).
class _Btn40 extends StatelessWidget {
  final String label;
  final Color bg;
  final Color fg;
  const _Btn40(this.label, {this.bg = AppTheme.action, this.fg = Colors.white});
  @override
  Widget build(BuildContext context) => Container(
        height: 40,
        padding: const EdgeInsets.symmetric(horizontal: 14),
        decoration: ShapeDecoration(
          color: bg,
          shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
        ),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          Flexible(
            child: Text(label,
                maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: fg)),
          ),
          const SizedBox(width: 8),
          _Arrow(fg),
        ]),
      );
}

/// F · Verde com a mascote: fundo verde 700, o rótulo 12 em maiúsculas a
/// verde 100, o título 20 a branco e o botão branco 40; à direita a mascote
/// 86 numa meia-lua branca (118 de largura).
class HeroGreenCard extends StatelessWidget {
  final String kicker;
  final String title;
  final String cta;
  final VoidCallback onTap;
  final Estrela reaction;

  /// Frase 13 a verde 100 por baixo do título (o Premium no Início do
  /// parceiro, pedido 2026-12-20).
  final String? text;
  const HeroGreenCard({super.key, required this.kicker, required this.title, required this.cta, required this.onTap, this.reaction = Estrela.feliz, this.text});

  @override
  Widget build(BuildContext context) {
    return SnappyTap(
      onTap: onTap,
      child: ClipRSuperellipse(
        borderRadius: const BorderRadius.all(Radius.circular(6)),
        child: ColoredBox(
          color: AppTheme.action,
          child: IntrinsicHeight(
            child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                    Text(kicker.toUpperCase(),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, letterSpacing: 1, color: AppTheme.green100)),
                    const SizedBox(height: 6),
                    Text(title,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 20, height: 1.15, fontWeight: FontWeight.w700, color: Colors.white)),
                    if (text != null) ...[
                      const SizedBox(height: 4),
                      Text(text!, style: const TextStyle(fontSize: 13, height: 1.3, color: AppTheme.green100)),
                    ],
                    const SizedBox(height: 12),
                    _Btn40(cta, bg: Colors.white, fg: AppTheme.green900),
                  ]),
                ),
              ),
              Container(
                width: 118,
                decoration: const BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.horizontal(left: Radius.circular(60)),
                ),
                alignment: Alignment.center,
                child: ExcludeSemantics(child: EstrelaMascot(reaction, size: 86)),
              ),
            ]),
          ),
        ),
      ),
    );
  }
}

/// D · Quadrado da informação: fundo verde 50 com a linha verde 100, o dado
/// principal num quadrado verde 72 ([big] 28 + [small] 11), o título 19, o
/// botão verde 40 e a mascote 72 à direita.
class HeroInfoCard extends StatelessWidget {
  final String big;
  final String small;
  final String title;
  final String cta;
  final VoidCallback onTap;
  final Estrela reaction;
  final Widget? extra;
  const HeroInfoCard({
    super.key,
    required this.big,
    required this.small,
    required this.title,
    required this.cta,
    required this.onTap,
    this.reaction = Estrela.piscar,
    this.extra,
  });

  @override
  Widget build(BuildContext context) {
    return SnappyTap(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(14),
        decoration: const ShapeDecoration(
          color: AppTheme.green50,
          shape: RoundedSuperellipseBorder(
            borderRadius: BorderRadius.all(Radius.circular(6)),
            side: BorderSide(color: AppTheme.green100),
          ),
        ),
        child: Row(children: [
          Container(
            width: 72,
            height: 72,
            decoration: const ShapeDecoration(
              color: AppTheme.action,
              shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(6))),
            ),
            padding: const EdgeInsets.symmetric(horizontal: 4),
            child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
              FittedBox(
                fit: BoxFit.scaleDown,
                child: Text(big,
                    style: const TextStyle(fontSize: 28, height: 1, fontWeight: FontWeight.w700, color: Colors.white, fontFeatures: [FontFeature.tabularFigures()])),
              ),
              const SizedBox(height: 2),
              FittedBox(
                fit: BoxFit.scaleDown,
                child: Text(small.toUpperCase(),
                    style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 1, color: Colors.white)),
              ),
            ]),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
              Text(title,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 19, height: 1.15, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              if (extra != null) ...[const SizedBox(height: 8), extra!],
              const SizedBox(height: 10),
              _Btn40(cta),
            ]),
          ),
          const SizedBox(width: 8),
          ExcludeSemantics(child: EstrelaMascot(reaction, size: 72)),
        ]),
      ),
    );
  }
}

/// A · Linha simples: branca com a linha fina, a mascote 48 à esquerda, o
/// título 16 e a frase 13, e a seta num quadrado verde 32 (cantos 6).
class HeroLineCard extends StatelessWidget {
  final String title;
  final String text;
  final VoidCallback onTap;
  final Estrela reaction;
  const HeroLineCard({super.key, required this.title, required this.text, required this.onTap, this.reaction = Estrela.surpresa});

  @override
  Widget build(BuildContext context) {
    return SnappyTap(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(12),
        decoration: const ShapeDecoration(
          color: Colors.white,
          shape: RoundedSuperellipseBorder(
            borderRadius: BorderRadius.all(Radius.circular(6)),
            side: BorderSide(color: AppTheme.line),
          ),
        ),
        child: Row(children: [
          ExcludeSemantics(child: EstrelaMascot(reaction, size: 48)),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
              Text(title,
                  maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              Text(text, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
            ]),
          ),
          const SizedBox(width: 8),
          Container(
            width: 32,
            height: 32,
            alignment: Alignment.center,
            decoration: const ShapeDecoration(
              color: AppTheme.action,
              shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(6))),
            ),
            child: const _Arrow(Colors.white),
          ),
        ]),
      ),
    );
  }
}
