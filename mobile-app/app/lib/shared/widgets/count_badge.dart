import 'package:flutter/material.dart';

import '../../core/theme/app_theme.dart';

/// Contador por cima de um ícone (DESIGN.md §2, 2026-11-30): pílula preta 20
/// com o número 12 negrito branco e aro branco 2. «99+» acima de 99.
class CountBadge extends StatelessWidget {
  final int count;
  const CountBadge(this.count, {super.key});

  @override
  Widget build(BuildContext context) => IgnorePointer(
        child: Container(
          constraints: const BoxConstraints(minWidth: 20),
          height: 20,
          padding: const EdgeInsets.symmetric(horizontal: 4),
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: AppTheme.action,
            borderRadius: BorderRadius.circular(10),
            border: Border.all(color: Colors.white, width: 2),
          ),
          child: Text(count > 99 ? '99+' : '$count',
              style: const TextStyle(fontSize: 12, height: 1, fontWeight: FontWeight.w700, color: Colors.white, fontFeatures: [FontFeature.tabularFigures()])),
        ),
      );
}

/// Põe o [CountBadge] no canto de cima à direita de [child] (só com
/// [count] > 0).
class WithCount extends StatelessWidget {
  final Widget child;
  final int count;
  const WithCount({super.key, required this.child, required this.count});

  @override
  Widget build(BuildContext context) {
    if (count <= 0) return child;
    return Stack(clipBehavior: Clip.none, children: [
      child,
      Positioned(top: 0, right: -2, child: CountBadge(count)),
    ]);
  }
}
