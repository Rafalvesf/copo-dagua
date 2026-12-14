import 'package:flutter/material.dart';

import '../../core/theme/app_theme.dart';
import 'snappy_tap.dart';

/// Número de uma aba ou filtro (DESIGN.md §6, 2026-11-30): círculo 20 com o
/// número 12 negrito — preto com o número branco na aba escolhida, cinzento
/// com o número preto nas outras.
class TabCount extends StatelessWidget {
  final int count;
  final bool active;
  const TabCount(this.count, {super.key, this.active = false});

  @override
  Widget build(BuildContext context) => Container(
        constraints: const BoxConstraints(minWidth: 20),
        height: 20,
        padding: const EdgeInsets.symmetric(horizontal: 6),
        alignment: Alignment.center,
        decoration: BoxDecoration(
          color: active ? AppTheme.action : AppTheme.green100,
          borderRadius: BorderRadius.circular(10),
        ),
        child: Text(count > 99 ? '99+' : '$count',
            style: TextStyle(
                fontSize: 12,
                height: 1,
                fontWeight: FontWeight.w700,
                color: active ? Colors.white : AppTheme.green900,
                fontFeatures: const [FontFeature.tabularFigures()])),
      );
}

/// Uma aba de [LineTabs]: o nome e, se houver, o número.
class LineTab {
  final String label;
  final int count;
  const LineTab(this.label, {this.count = 0});
}

/// Abas com traço (DESIGN.md §6, pedido 2026-11-30, como no Shotgun): os
/// nomes 14 negrito, a escolhida preta com o traço 2,5 por baixo e as outras
/// cinzentas; uma linha fina `#E3E3E3` a toda a largura. Escolher entre
/// vistas de uma página (Reservas, Mensagens, Notificações).
///
/// Pedido 2026-12-13: cada aba fica **ao centro do seu lugar**, os lugares
/// dividem a largura por igual e **no máximo 3 estão à vista**; com mais, a
/// fila desliza na horizontal (a escolhida entra sempre à vista).
class LineTabs extends StatefulWidget {
  final List<LineTab> tabs;
  final int selected;
  final ValueChanged<int> onSelect;
  final double margin;

  /// A escolhida um pouco maior (16) e a verde, com o traço verde (pedido
  /// 2026-12-14: categorias e Empresas / Lojas dos Parceiros).
  final bool accent;
  const LineTabs({super.key, required this.tabs, required this.selected, required this.onSelect, this.margin = AppTheme.screenMargin, this.accent = false});

  /// Quantas abas se veem de uma vez.
  static const maxVisible = 3;

  @override
  State<LineTabs> createState() => _LineTabsState();
}

class _LineTabsState extends State<LineTabs> {
  final _ctrl = ScrollController();
  double _slot = 0;

  @override
  void didUpdateWidget(LineTabs old) {
    super.didUpdateWidget(old);
    if (old.selected != widget.selected) {
      WidgetsBinding.instance.addPostFrameCallback((_) => _reveal(animate: true));
    }
  }

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) => _reveal(animate: false));
  }

  void _reveal({required bool animate}) {
    if (!mounted || !_ctrl.hasClients || _slot <= 0) return;
    final pos = _ctrl.position;
    final start = widget.selected * _slot;
    final end = start + _slot;
    final viewStart = pos.pixels;
    final viewEnd = viewStart + LineTabs.maxVisible * _slot;
    double? target;
    if (start < viewStart) target = start;
    if (end > viewEnd + 0.5) target = end - LineTabs.maxVisible * _slot;
    if (target == null) return;
    target = target.clamp(0.0, pos.maxScrollExtent);
    if (animate && !MediaQuery.disableAnimationsOf(context)) {
      _ctrl.animateTo(target, duration: const Duration(milliseconds: 260), curve: Curves.easeOutCubic);
    } else {
      _ctrl.jumpTo(target);
    }
  }

  @override
  void dispose() {
    _ctrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Container(
        decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
        child: LayoutBuilder(builder: (context, c) {
          final n = widget.tabs.length;
          final inner = c.maxWidth - widget.margin * 2;
          _slot = inner / (n < LineTabs.maxVisible ? (n == 0 ? 1 : n) : LineTabs.maxVisible);
          final row = Row(children: [
            for (final (i, t) in widget.tabs.indexed)
              SizedBox(
                width: _slot,
                child: Center(
                  child: FittedBox(
                    fit: BoxFit.scaleDown,
                    child: _Tab(tab: t, on: i == widget.selected, accent: widget.accent, onTap: () => widget.onSelect(i)),
                  ),
                ),
              ),
          ]);
          if (n <= LineTabs.maxVisible) {
            return Padding(padding: EdgeInsets.symmetric(horizontal: widget.margin), child: row);
          }
          return SingleChildScrollView(
            controller: _ctrl,
            scrollDirection: Axis.horizontal,
            physics: const BouncingScrollPhysics(),
            padding: EdgeInsets.symmetric(horizontal: widget.margin),
            child: row,
          );
        }),
      );
}

class _Tab extends StatelessWidget {
  final LineTab tab;
  final bool on;
  final bool accent;
  final VoidCallback onTap;
  const _Tab({required this.tab, required this.on, required this.onTap, this.accent = false});

  @override
  Widget build(BuildContext context) => Semantics(
        selected: on,
        button: true,
        child: SnappyTap(
          onTap: onTap,
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 180),
            padding: const EdgeInsets.symmetric(vertical: 11),
            decoration: BoxDecoration(
              border: Border(bottom: BorderSide(color: on ? (accent ? AppTheme.action : AppTheme.ink) : Colors.transparent, width: 2.5)),
            ),
            child: Row(mainAxisSize: MainAxisSize.min, children: [
              AnimatedDefaultTextStyle(
                duration: const Duration(milliseconds: 180),
                style: TextStyle(
                  fontFamily: DefaultTextStyle.of(context).style.fontFamily,
                  fontSize: on && accent ? 16 : 14,
                  fontWeight: FontWeight.w700,
                  color: on ? (accent ? AppTheme.action : AppTheme.ink) : AppTheme.inkMuted,
                ),
                child: Text(tab.label),
              ),
              if (tab.count > 0) ...[const SizedBox(width: 6), TabCount(tab.count, active: on)],
            ]),
          ),
        ),
      );
}

/// Título de secção grosso em maiúsculas (DESIGN.md §3, pedido 2026-11-30,
/// à maneira do Shotgun): Louis George Café negrito engrossado, letras
/// juntas. 30 no Explorar («PARA TI», «HOJE»), 22 nas outras abas
/// («ORGANIZAS», «POR LER», «HOJE» das notificações). Sem número.
class BigTitle extends StatelessWidget {
  final String text;
  final double size;
  const BigTitle(this.text, {super.key, this.size = 22});

  @override
  Widget build(BuildContext context) {
    final style = TextStyle(
      fontSize: size,
      height: 1,
      fontWeight: FontWeight.w700,
      letterSpacing: size >= 30 ? -0.5 : -0.3,
    );
    final up = text.toUpperCase();
    // A letra não tem peso acima do negrito: o traço da mesma cor engrossa-a.
    return Stack(children: [
      Text(up,
          style: style.copyWith(
              foreground: Paint()
                ..style = PaintingStyle.stroke
                ..strokeWidth = size >= 30 ? 1.2 : 0.9
                ..strokeJoin = StrokeJoin.round
                ..color = AppTheme.ink)),
      Text(up, style: style.copyWith(color: AppTheme.ink)),
    ]);
  }
}
