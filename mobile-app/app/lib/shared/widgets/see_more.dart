import 'package:flutter/material.dart';

import '../../core/page_transitions.dart';
import '../../core/theme/app_theme.dart';
import '../hero_icons.dart';
import 'gradient_scaffold.dart';
import 'page_kit.dart';
import 'section_frame.dart' show FrameButton44;
import 'snappy_tap.dart';

/// Quantos se mostram de cada vez (pedido 2026-12-19): nas listas verticais
/// 15 (e «Ver mais» mostra mais 15), nos carrosséis 5 (e o cartão «Ver
/// mais» no fim abre a lista toda).
const kVerticalPage = 15;
const kCarouselMax = 5;

/// «Ver mais» por baixo de uma lista vertical: contorno 44 a toda a
/// largura.
class SeeMoreButton extends StatelessWidget {
  final VoidCallback onTap;
  final String label;
  final EdgeInsets padding;
  const SeeMoreButton({
    super.key,
    required this.onTap,
    this.label = 'Ver mais',
    this.padding = const EdgeInsets.fromLTRB(AppTheme.screenMargin, 14, AppTheme.screenMargin, 0),
  });

  @override
  Widget build(BuildContext context) => Padding(
        padding: padding,
        child: FrameButton44(label, onTap: onTap, outlined: true),
      );
}

/// O último cartão de um carrossel: caixa cinzenta `#F2F2F2` reta com a
/// seta num quadrado verde 36 (cantos 6) e «Ver mais» 14 negrito ao centro.
class SeeMoreTile extends StatelessWidget {
  final double width;
  final double height;
  final VoidCallback onTap;
  const SeeMoreTile({super.key, required this.width, required this.height, required this.onTap});

  @override
  Widget build(BuildContext context) => Semantics(
        button: true,
        label: 'Ver mais',
        child: SnappyTap(
          onTap: onTap,
          child: Container(
            width: width,
            height: height,
            color: AppTheme.inset,
            alignment: Alignment.center,
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(6)),
                child: const Icon(Hi.arrowRight, size: 18, color: Colors.white),
              ),
              const SizedBox(height: 10),
              const Text('Ver mais', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            ]),
          ),
        ),
      );
}

/// A lista toda de uma secção (o «Ver mais» de um carrossel): voltar,
/// título 28 e os cartões uns por baixo dos outros, 15 de cada vez.
Future<void> openSeeAll(
  BuildContext context, {
  required String title,
  String? subtitle,
  required int count,
  required Widget Function(BuildContext context, int i) itemBuilder,
}) =>
    Navigator.of(context).push(PageRouteBuilder<void>(
      transitionDuration: const Duration(milliseconds: 300),
      reverseTransitionDuration: const Duration(milliseconds: 180),
      pageBuilder: (_, _, _) => _SeeAllPage(title: title, subtitle: subtitle, count: count, itemBuilder: itemBuilder),
      transitionsBuilder: (_, animation, _, child) => PushTransition(animation: animation, child: child),
    ));

class _SeeAllPage extends StatefulWidget {
  final String title;
  final String? subtitle;
  final int count;
  final Widget Function(BuildContext context, int i) itemBuilder;
  const _SeeAllPage({required this.title, required this.subtitle, required this.count, required this.itemBuilder});

  @override
  State<_SeeAllPage> createState() => _SeeAllPageState();
}

class _SeeAllPageState extends State<_SeeAllPage> {
  int _shown = kVerticalPage;

  @override
  Widget build(BuildContext context) {
    final n = widget.count < _shown ? widget.count : _shown;
    return GradientScaffold(
      body: KitPage(
        children: [
          const KitHeader(),
          KitTitle(widget.title, subtitle: widget.subtitle),
          const SizedBox(height: 16),
          for (var i = 0; i < n; i++)
            Padding(
              padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, i == 0 ? 0 : 24, AppTheme.screenMargin, 0),
              child: widget.itemBuilder(context, i),
            ),
          if (widget.count > n) SeeMoreButton(onTap: () => setState(() => _shown += kVerticalPage)),
        ],
      ),
    );
  }
}
