import 'dart:ui' show lerpDouble;

import 'package:flutter/material.dart';
import 'top_fade.dart';

import '../../core/event/date_format_pt.dart';
import '../../core/theme/app_theme.dart';
import '../hero_icons.dart';
import 'dart:math' as math;

import 'count_badge.dart';
import 'v2_kit.dart' show V2Avatar, PhotoIconBox;
import 'line_tabs.dart';
import 'scroll_aware_back_button.dart' show SafeScrollOffset;
import 'snappy_tap.dart';

/// O que o topo preso mostra (organizador e convidado).
class DashLockedData {
  /// Foto quadrada 52 (a capa do evento) ou as iniciais.
  final Widget thumb;
  final String title;
  final String meta;
  final DateTime? date;

  /// «Sexta, 20:30».
  final String when;

  /// «Faltam 14 dias, 6 vão».
  final String line2;
  final String? button;
  final VoidCallback? onButton;

  // --- Para a animação (mockup «Animação a descer e a subir»): as peças da
  // capa e do cartão do topo, desenhadas por cima enquanto sobem. ---
  /// O fundo da capa (a foto com o véu, ou a capa cinzenta).
  final Widget? cover;
  final String eyebrow;
  final bool titleShadow;

  /// A segunda linha do cartão aberto («Tasca do Bairro, Lisboa»).
  final String? place;
  final String? bigLabel;
  final String? big;
  final List<String> whoNames;
  final String? who;
  final String? whoSub;
  const DashLockedData({
    required this.thumb,
    required this.title,
    required this.meta,
    required this.date,
    required this.when,
    required this.line2,
    this.button,
    this.onButton,
    this.cover,
    this.eyebrow = '',
    this.titleShadow = false,
    this.place,
    this.bigLabel,
    this.big,
    this.whoNames = const [],
    this.who,
    this.whoSub,
  });
}

/// Onde estão as peças da capa e do cartão do topo (medidas com a página no
/// topo); a animação parte daí.
class DashMorphKeys {
  final eyebrow = GlobalKey();
  final title = GlobalKey();
  final day = GlobalKey();
  final when = GlobalKey();
  final faltam = GlobalKey();
  final divider = GlobalKey();
  final faces = GlobalKey();
  final who = GlobalKey();
  final button = GlobalKey();
}

/// As peças do cartão do topo, iguais no cartão e na animação.
class DashPieces {
  DashPieces._();
  static const title16 = TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink);
  static const meta13 = TextStyle(fontSize: 13, color: AppTheme.inkMuted);

  /// O dia no quadrado verde 56 (mês 11 + dia 22).
  static Widget day(DateTime? d) => Container(
        width: 56,
        height: 56,
        decoration: ShapeDecoration(color: AppTheme.action, shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.circular(6))),
        child: d == null
            ? const Icon(Hi.calendar, size: 24, color: Colors.white)
            : Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                Text(monthNamesPt[d.month - 1].substring(0, 3).toUpperCase(),
                    style: const TextStyle(fontSize: 11, letterSpacing: 1, fontWeight: FontWeight.w700, color: Colors.white)),
                Text('${d.day}',
                    style: const TextStyle(
                        fontSize: 22, height: 1, fontWeight: FontWeight.w700, color: Colors.white, fontFeatures: [FontFeature.tabularFigures()])),
              ]),
      );

  /// «FALTAM» 11 + «14 dias» 24.
  static Widget faltam(String label, String big) => Column(crossAxisAlignment: CrossAxisAlignment.end, mainAxisSize: MainAxisSize.min, children: [
        Text(label.toUpperCase(), style: const TextStyle(fontSize: 11, letterSpacing: 1.5, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
        Text(big,
            style: const TextStyle(fontSize: 24, height: 1.1, fontWeight: FontWeight.w700, color: AppTheme.ink, fontFeatures: [FontFeature.tabularFigures()])),
      ]);

  /// As fotos 32 sobrepostas de quem vai.
  static Widget faces(List<String> names) => SizedBox(
        width: 32.0 + 22 * (math.min(names.length, 3) - 1).clamp(0, 2).toDouble(),
        height: 32,
        child: Stack(children: [
          for (final (i, n) in names.take(3).indexed) Positioned(left: 22.0 * i, child: V2Avatar(n, size: 32)),
        ]),
      );
}

/// Um ícone à direita do topo preso (preto 24, sem círculo).
class DashLockedAction {
  final IconData icon;
  final String label;
  final VoidCallback onTap;
  final int count;
  const DashLockedAction(this.icon, this.label, this.onTap, {this.count = 0});
}

/// O que o painel do organizador partilha com o topo preso (as abas e o
/// resumo vivem dentro do corpo do painel).
class DashLockedBridge {
  final data = ValueNotifier<DashLockedData?>(null);
  final tabs = ValueNotifier<List<LineTab>>(const []);
  final selected = ValueNotifier<int>(0);

  /// Pedido de troca de aba vindo das abas presas.
  final select = ValueNotifier<int?>(null);

  /// As abas verdadeiras (para saber quando chegam ao topo).
  final tabsKey = GlobalKey();

  /// O cartão do topo verdadeiro (a caixa do dia monta-se a partir dele).
  final cardKey = GlobalKey();

  /// As peças da capa e do cartão (a animação parte delas).
  final morphKeys = DashMorphKeys();

  void dispose() {
    data.dispose();
    tabs.dispose();
    selected.dispose();
    select.dispose();
  }
}

/// Topo preso dos painéis (pedido do Rafael, 2026-12-26, mockup «Animação a
/// descer e a subir»; DESIGN.md §0 «Descer e barra presa no topo»): ao
/// descer, a capa passa e o topo fica branco e preso — à direita da seta, a
/// capa quadrada 52 (cantos 6), o título 16 (com reticências antes dos
/// ícones) e a meta 13, os ícones pretos 24; por baixo, a caixa do dia
/// (quadrado verde 40, «Sexta, 20:30» 16 e «Faltam N dias, N vão» 13, e o
/// botão); depois as abas presas e o esbatido por cima da lista. Acompanha o
/// dedo: aparece a subir e a crescer até ao sítio, e volta ao subir. Com
/// «reduzir movimento» troca sem animação.
class DashLockedTop extends StatelessWidget {
  final ScrollController scroll;

  /// O scroll (px) em que a capa acabou de passar por baixo da barra.
  final double collapseAt;
  final DashLockedData data;
  final List<DashLockedAction> actions;

  /// Seta de voltar dentro da barra (quando a página não tem a seta fixa).
  final VoidCallback? onBack;

  /// Abas presas por baixo (só o organizador as tem).
  final List<LineTab> tabs;
  final int selected;
  final ValueChanged<int>? onSelect;
  final GlobalKey? tabsKey;

  /// O cartão do topo verdadeiro (DashTopCard). Com ele, a caixa do dia
  /// monta-se a partir do cartão: o topo do cartão prende-se por baixo da
  /// barra e o fundo acompanha o dedo até ficar com 56 (mockup «Animação a
  /// descer e a subir»), sem aparecer por cima dele a fazer sombra dupla.
  final GlobalKey? cardKey;

  /// Com elas, a animação é a do mockup: cada peça sobe do seu sítio.
  final DashMorphKeys? morphKeys;

  const DashLockedTop({
    super.key,
    required this.scroll,
    required this.collapseAt,
    required this.data,
    this.actions = const [],
    this.onBack,
    this.tabs = const [],
    this.selected = 0,
    this.onSelect,
    this.tabsKey,
    this.cardKey,
    this.morphKeys,
  });

  static const _range = 110.0;
  static const _weekdays = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

  /// «Sexta, 20:30» a partir do dia e da hora.
  static String whenLine(DateTime? d, String? time) =>
      d == null ? 'Data por anunciar' : [_weekdays[d.weekday - 1], if (time?.isNotEmpty == true) time!].join(', ');

  static Rect? _rect(GlobalKey? key) {
    final box = key?.currentContext?.findRenderObject() as RenderBox?;
    if (box == null || !box.attached || !box.hasSize) return null;
    try {
      return box.localToGlobal(Offset.zero) & box.size;
    } catch (_) {
      return null;
    }
  }

  double? _tabsTop() {
    final box = tabsKey?.currentContext?.findRenderObject() as RenderBox?;
    if (box == null || !box.attached || !box.hasSize) return null;
    try {
      return box.localToGlobal(Offset.zero).dy;
    } catch (_) {
      return null;
    }
  }

  @override
  Widget build(BuildContext context) => morphKeys != null && cardKey != null ? _DashMorph(top: this) : _legacy(context);

  Widget _legacy(BuildContext context) {
    final topPad = MediaQuery.paddingOf(context).top;
    final reduce = MediaQuery.of(context).disableAnimations;
    return AnimatedBuilder(
      animation: scroll,
      builder: (context, _) {
        final card = _rect(cardKey);
        if (card != null) return _morph(context, card, topPad, reduce);
        final y = scroll.safeOffset;
        var t = ((y - (collapseAt - _range)) / _range).clamp(0.0, 1.0).toDouble();
        if (reduce) t = t > 0.5 ? 1 : 0;
        if (t <= 0) return const SizedBox.shrink();
        final e = Curves.easeOutCubic.transform(t);
        final barH = topPad + 8 + 52 + 12 + 56 + 12;
        final realTabs = _tabsTop();
        final pinTabs = tabs.isNotEmpty && t >= 1 && realTabs != null && realTabs <= barH;
        return IgnorePointer(
          ignoring: t < 1,
          child: Opacity(
            opacity: e,
            child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              ColoredBox(
                color: Colors.white,
                child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                  Padding(
                    padding: EdgeInsets.fromLTRB(onBack != null ? 8 : 16 + 44 + 4, topPad + 8, 8, 0),
                    child: SizedBox(
                      height: 52,
                      child: Row(children: [
                        if (onBack != null) ...[
                          SnappyTap(
                            onTap: onBack,
                            semanticLabel: 'Voltar',
                            child: const SizedBox(width: 44, height: 44, child: Icon(Hi.chevronLeft, size: 24, color: AppTheme.ink)),
                          ),
                          const SizedBox(width: 4),
                        ],
                        // A capa sobe e encolhe até ao lado da seta.
                        Transform.scale(
                          scale: lerpDouble(1.4, 1, e),
                          alignment: Alignment.centerLeft,
                          child: ClipRRect(
                            borderRadius: BorderRadius.circular(6),
                            child: SizedBox(width: 52, height: 52, child: data.thumb),
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Transform.translate(
                            offset: Offset(0, lerpDouble(20, 0, e)!),
                            child: Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.start, children: [
                              Text(data.title,
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                              if (data.meta.isNotEmpty)
                                Text(data.meta,
                                    maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                            ]),
                          ),
                        ),
                        for (final a in actions)
                          WithCount(
                            count: a.count,
                            child: SnappyTap(
                              onTap: a.onTap,
                              semanticLabel: a.label,
                              child: SizedBox(width: 44, height: 44, child: Icon(a.icon, size: 24, color: AppTheme.ink)),
                            ),
                          ),
                      ]),
                    ),
                  ),
                  // A caixa do dia monta-se a partir do cartão do topo.
                  Padding(
                    padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 12, AppTheme.screenMargin, 12),
                    child: Transform.translate(
                      offset: Offset(0, lerpDouble(40, 0, e)!),
                      child: _DayBox(data: data),
                    ),
                  ),
                ]),
              ),
              if (pinTabs) ...[
                ColoredBox(
                  color: Colors.white,
                  child: Padding(
                    padding: const EdgeInsets.only(top: 12),
                    child: LineTabs(tabs: tabs, selected: selected, onSelect: (i) => onSelect?.call(i)),
                  ),
                ),
                // O esbatido por cima da lista que passa por baixo das abas.
                const IgnorePointer(
                  child: SizedBox(
                    height: 40,
                    child: DecoratedBox(
                      decoration: BoxDecoration(
                        gradient: LinearGradient(
                          begin: Alignment.topCenter,
                          end: Alignment.bottomCenter,
                          colors: [Colors.white, Color(0xE6FFFFFF), Color(0x00FFFFFF)],
                          stops: [0, 0.35, 1],
                        ),
                      ),
                    ),
                  ),
                ),
              ] else ...[
                const Divider(height: 1, thickness: 1, color: AppTheme.line),
                // Também sem abas, o esbatido por baixo (2026-12-27).
                const TopFade(),
              ],
            ]),
          ),
        );
      },
    );
  }
}

extension _Morph on DashLockedTop {
  Widget _header(double e) => Padding(
        padding: EdgeInsets.fromLTRB(onBack != null ? 8 : 16 + 44 + 4, 8, 8, 0),
        child: SizedBox(
          height: 52,
          child: Row(children: [
            if (onBack != null) ...[
              SnappyTap(
                onTap: onBack,
                semanticLabel: 'Voltar',
                child: const SizedBox(width: 44, height: 44, child: Icon(Hi.chevronLeft, size: 24, color: AppTheme.ink)),
              ),
              const SizedBox(width: 4),
            ],
            Expanded(
              child: Opacity(
                opacity: e,
                child: Transform.translate(
                  offset: Offset(0, lerpDouble(16, 0, e)!),
                  child: Row(children: [
                    ClipRRect(
                      borderRadius: BorderRadius.circular(6),
                      child: SizedBox(width: 52, height: 52, child: data.thumb),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text(data.title,
                            maxLines: 1, overflow: TextOverflow.ellipsis,
                            style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                        if (data.meta.isNotEmpty)
                          Text(data.meta, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                      ]),
                    ),
                  ]),
                ),
              ),
            ),
            for (final a in actions)
              Opacity(
                opacity: e,
                child: WithCount(
                  count: a.count,
                  child: SnappyTap(
                    onTap: a.onTap,
                    semanticLabel: a.label,
                    child: SizedBox(width: 44, height: 44, child: Icon(a.icon, size: 24, color: AppTheme.ink)),
                  ),
                ),
              ),
          ]),
        ),
      );

  /// A caixa monta-se a partir do cartão verdadeiro: até o cartão chegar à
  /// barra, só a barra branca aparece (a capa passa por baixo dela); depois
  /// o topo do cartão fica preso e o fundo sobe com o dedo até aos 56 — o
  /// cartão verdadeiro vê-se por dentro e a caixa do dia aparece por cima
  /// dele, sem duas caixas ao mesmo tempo. Ao subir, desfaz-se igual.
  Widget _morph(BuildContext context, Rect card, double topPad, bool reduce) {
    const boxH = 56.0;
    final target = topPad + 8 + 52 + 12;
    // A barra aparece enquanto o cartão sobe até lá: 0 com a página no topo
    // (sem nada por cima da capa), 1 quando o cartão chega à barra.
    final y = scroll.safeOffset;
    final startDist = (card.top - target + y).clamp(1.0, double.infinity).toDouble();
    var e = y <= 0 ? 0.0 : (y / startDist).clamp(0.0, 1.0).toDouble();
    // A primeira metade do caminho fica só a capa.
    e = ((e - 0.4) / 0.6).clamp(0.0, 1.0).toDouble();
    final d = (target - card.top).clamp(0.0, double.infinity).toDouble();
    final span = (card.height - boxH).clamp(1.0, double.infinity).toDouble();
    var p = (d / span).clamp(0.0, 1.0).toDouble();
    if (reduce) {
      e = e > 0.5 ? 1 : 0;
      p = p > 0.5 ? 1 : 0;
    }
    if (e <= 0) return const SizedBox.shrink();
    final h = card.top >= target ? null : (reduce ? (p >= 1 ? boxH : card.height) : (card.height - d).clamp(boxH, card.height).toDouble());
    final locked = h != null && p >= 1;
    final realTabs = _tabsTop();
    final barBottom = target + boxH + 12;
    final pinTabs = tabs.isNotEmpty && locked && realTabs != null && realTabs <= barBottom;
    final band = ColoredBox(
      color: Colors.white.withValues(alpha: Curves.easeOut.transform(e)),
      child: Padding(padding: EdgeInsets.only(top: topPad), child: SizedBox(height: 8 + 52 + 12, child: Align(alignment: Alignment.topCenter, child: _header(Curves.easeOutCubic.transform(e))))),
    );
    return IgnorePointer(
      ignoring: e < 1,
      child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        band,
        if (h != null) ...[
          // A caixa: prende-se no sítio do cartão, já com a caixa do dia em
          // cima, e encolhe com o dedo até aos 56 (sem imagens por cima umas
          // das outras).
          ColoredBox(
            color: Colors.white,
            child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
            child: SizedBox(
              height: h,
              child: Stack(clipBehavior: Clip.none, children: [
                // Por cima do cartão, o branco da barra continua por fora dele
                // (sem ele a lista passava entre a barra e a caixa).
                Positioned.fill(
                  child: DecoratedBox(
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(6),
                      border: Border.all(color: AppTheme.line),
                    ),
                  ),
                ),
                Positioned(
                  left: 0,
                  right: 0,
                  top: 0,
                  height: boxH,
                  child: _DayBox(data: data, bare: true),
                ),
              ]),
            ),
          ),
          ),
          const ColoredBox(color: Colors.white, child: SizedBox(height: 12)),
          if (pinTabs) ...[
            ColoredBox(
              color: Colors.white,
              child: LineTabs(tabs: tabs, selected: selected, onSelect: (i) => onSelect?.call(i)),
            ),
            const IgnorePointer(child: TopFade()),
          ] else if (locked) ...[
            const Divider(height: 1, thickness: 1, color: AppTheme.line),
            const TopFade(),
          ],
        ],
      ]),
    );
  }
}

/// A caixa do dia: quadrado verde 40 (mês + dia), «Sexta, 20:30» 16 e
/// «Faltam N dias, N vão» 13, e o botão com contorno.
class _DayBox extends StatelessWidget {
  final DashLockedData data;

  /// Sem o fundo e a linha (quando a caixa à volta já os desenha).
  final bool bare;
  const _DayBox({required this.data, this.bare = false});

  @override
  Widget build(BuildContext context) {
    final d = data.date;
    return Container(
        height: 56,
        padding: const EdgeInsets.symmetric(horizontal: 8),
        decoration: bare
            ? null
            : BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(6),
                border: Border.all(color: AppTheme.line),
              ),
        child: Row(children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(6)),
            alignment: Alignment.center,
            child: d == null
                ? const Icon(Hi.calendar, size: 20, color: Colors.white)
                : Column(mainAxisSize: MainAxisSize.min, children: [
                    Text(monthNamesPt[d.month - 1].substring(0, 3).toUpperCase(),
                        style: const TextStyle(fontSize: 8, letterSpacing: 1, fontWeight: FontWeight.w700, color: Colors.white)),
                    Text('${d.day}',
                        style: const TextStyle(
                            fontSize: 16, height: 1, fontWeight: FontWeight.w700, color: Colors.white, fontFeatures: [FontFeature.tabularFigures()])),
                  ]),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(data.when, maxLines: 1, overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              Text(data.line2, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
            ]),
          ),
          if (data.button != null && data.onButton != null) ...[
            const SizedBox(width: 8),
            SnappyTap(
              onTap: data.onButton,
              child: Container(
                height: 32,
                padding: const EdgeInsets.symmetric(horizontal: 12),
                alignment: Alignment.center,
                decoration: ShapeDecoration(
                  color: Colors.white,
                  shape: RoundedSuperellipseBorder(
                    borderRadius: BorderRadius.circular(6),
                    side: const BorderSide(color: AppTheme.ink, width: 1.5),
                  ),
                ),
                child: Text(data.button!, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              ),
            ),
          ],
        ]),
    );
  }
}


/// A animação do mockup «Animação a descer e a subir» (pedido do Rafael,
/// 2027-01-02): de 0 (página no topo) a 1 (as abas chegam por baixo da
/// caixa), acompanhando o dedo. A capa sobe e some; o tipo desvanece; o
/// nome sai da capa e encolhe (28 → 16) até ao lado da seta, onde a capa
/// quadrada 52 entra a crescer; o cartão encolhe até à caixa 56 e o dia
/// (56 → 40), «Sexta, 20:30» e o botão entram nela; «Faltam», a linha, as
/// fotos e «6 vão» desvanecem; os ícones passam do quadrado verde ao preto;
/// as abas prendem-se por baixo com o esbatido. Ao subir, desfaz-se igual.
class _DashMorph extends StatefulWidget {
  final DashLockedTop top;
  const _DashMorph({required this.top});

  @override
  State<_DashMorph> createState() => _DashMorphState();
}

class _DashMorphState extends State<_DashMorph> with SingleTickerProviderStateMixin {
  final Map<String, Rect> _rest = {};
  double? _tabsRest;

  /// Lock-in (pedido do Rafael, 2027-01-02): passado um ponto, vai sozinho
  /// para o topo preso (320 ms); ao voltar para cima, volta sozinho.
  late final AnimationController _lock = AnimationController(vsync: this, duration: const Duration(milliseconds: 320));
  late final Listenable _anim = Listenable.merge([t.scroll, _lock]);

  DashLockedTop get t => widget.top;

  @override
  void initState() {
    super.initState();
    t.scroll.addListener(_onScroll);
  }

  @override
  void didUpdateWidget(covariant _DashMorph old) {
    super.didUpdateWidget(old);
    if (old.top.scroll != t.scroll) {
      old.top.scroll.removeListener(_onScroll);
      t.scroll.addListener(_onScroll);
    }
  }

  @override
  void dispose() {
    t.scroll.removeListener(_onScroll);
    _pos?.isScrollingNotifier.removeListener(_onIdle);
    _lock.dispose();
    super.dispose();
  }

  /// Onde as abas ficam presas (o scroll em que chegam por baixo da caixa).
  double? _snapEnd;
  ScrollPosition? _pos;

  void _attachPos() {
    if (!t.scroll.hasClients) return;
    final p = t.scroll.positions.last;
    if (identical(p, _pos)) return;
    _pos?.isScrollingNotifier.removeListener(_onIdle);
    _pos = p;
    p.isScrollingNotifier.addListener(_onIdle);
  }

  /// Quando o dedo larga: preso, desliza sozinho até as abas prenderem; aberto
  /// a meio, volta sozinho ao topo (pedido 2027-01-02: «fazer lock quando
  /// acaba a animação e bloquear nas abas»).
  void _onIdle() {
    final pos = _pos;
    if (pos == null || !mounted || pos.isScrollingNotifier.value) return;
    final off = pos.pixels;
    final reduce = MediaQuery.of(context).disableAnimations;
    Future<void> go(double to) => reduce
        ? Future.sync(() => pos.jumpTo(to))
        : pos.animateTo(to, duration: const Duration(milliseconds: 320), curve: Curves.easeInOutCubic);
    if (_lock.value >= 0.5 || _lock.status == AnimationStatus.forward) {
      final end = _snapEnd;
      if (end != null && off < end - 1) go(math.min(end, pos.maxScrollExtent));
    } else if (off > 0.5 && off < 40) {
      go(0);
    }
  }

  void _onScroll() {
    if (!mounted) return;
    final off = t.scroll.safeOffset;
    final reduce = MediaQuery.of(context).disableAnimations;
    if (off >= 40 && _lock.status != AnimationStatus.forward && _lock.value < 1) {
      reduce ? _lock.value = 1 : _lock.forward();
    } else if (off < 16 && _lock.status != AnimationStatus.reverse && _lock.value > 0) {
      reduce ? _lock.value = 0 : _lock.reverse();
    }
  }

  Rect? _r(GlobalKey? k) => DashLockedTop._rect(k);

  /// Mede as peças com a página no topo (ou corrige pelo scroll).
  void _measure(double off) {
    final keys = t.morphKeys!;
    final all = {
      'card': t.cardKey,
      'eyebrow': keys.eyebrow,
      'title': keys.title,
      'day': keys.day,
      'when': keys.when,
      'faltam': keys.faltam,
      'divider': keys.divider,
      'faces': keys.faces,
      'who': keys.who,
      'button': keys.button,
    };
    final fresh = off <= 0.5;
    for (final e in all.entries) {
      if (!fresh && _rest.containsKey(e.key)) continue;
      final r = _r(e.value);
      if (r != null) _rest[e.key] = r.shift(Offset(0, off));
    }
    final tt = t._tabsTop();
    if (tt != null && (fresh || _tabsRest == null)) _tabsRest = tt + off;
  }

  static double _u(double v) => v.clamp(0.0, 1.0).toDouble();
  static double _l(double a, double b, double e) => a + (b - a) * e;

  @override
  Widget build(BuildContext context) => AnimatedBuilder(
        animation: _anim,
        builder: (context, _) {
          final off = t.scroll.safeOffset;
          _measure(off);
          _attachPos();
          // As peças partem de onde estão agora (seguem o dedo) e vão sozinhas
          // até ao topo preso.
          final cur = {for (final e in _rest.entries) e.key: e.value.shift(Offset(0, -off))};
          final card = cur['card'];
          if (card == null) return t._legacy(context);
          final mq = MediaQuery.of(context);
          final b = mq.padding.top;
          final w = mq.size.width;
          const pinGap = 8.0 + 52 + 12 + 56 + 12;
          final tabsRest = _tabsRest ?? (_rest['card']!.bottom + 24);
          _snapEnd = t.tabs.isEmpty ? null : math.max(0.0, tabsRest - (b + pinGap));
          final p = Curves.easeInOutCubic.transform(_lock.value);
          if (p <= 0) return const SizedBox.shrink();
          final d = t.data;
          final locked = p >= 1;
          // Onde fica cada coisa no topo preso.
          final logoX = t.onBack != null ? 8.0 + 44 + 4 : 16.0 + 44 + 4;
          final titleX = logoX + 52 + 12;
          final titleW = math.max(40.0, w - titleX - 8 - 44.0 * t.actions.length - 8);
          final barTop = b + 8;
          final box = Rect.fromLTWH(AppTheme.screenMargin, b + 72, w - 2 * AppTheme.screenMargin, 56);
          final tabsNow = math.max(b + pinGap, tabsRest - off);
          final bottom = tabsNow;
          final kids = <Widget>[];
          void at(Rect? r, Widget child, {double? width}) {
            if (r == null) return;
            kids.add(Positioned(left: r.left, top: r.top, width: width, child: child));
          }

          // Fundo branco até às abas (tapa a capa e o cartão verdadeiros).
          kids.add(Positioned(left: 0, right: 0, top: 0, height: bottom, child: const ColoredBox(color: Colors.white)));
          // A capa sobe 120 e some.
          if (d.cover != null) {
            kids.add(Positioned(
              left: 0,
              right: 0,
              top: card.top + 48 - (_rest['card']!.top + 48) - 120 * p,
              height: _rest['card']!.top + 48,
              child: Opacity(opacity: 1 - p, child: d.cover),
            ));
          }
          // O cartão encolhe até à caixa 56 (a sombra dá lugar à linha).
          final shell = Rect.lerp(card, box, p)!;
          kids.add(Positioned.fromRect(
            rect: shell,
            child: DecoratedBox(
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(6),
                border: Border.all(color: AppTheme.line.withValues(alpha: p)),
                boxShadow: [BoxShadow(color: const Color(0x1F171713).withValues(alpha: 0.12 * (1 - p)), blurRadius: 24, offset: const Offset(0, 8))],
              ),
            ),
          ));
          // O tipo sobe um pouco e desvanece.
          final eyebrow = cur['eyebrow'];
          if (eyebrow != null && d.eyebrow.isNotEmpty && p < 0.43) {
            at(eyebrow.shift(Offset(0, -50 * p)),
                Opacity(
                  opacity: 1 - _u(p / 0.43),
                  child: Text(d.eyebrow, style: const TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: Colors.white)),
                ));
          }
          // O nome sai da capa e vai para o lado da seta.
          final title = cur['title'];
          if (title != null) {
            final fs = _l(28, 16, p);
            final c = _u((p - 0.5) / 0.36);
            final pos = Offset(_l(title.left, titleX, p), _l(title.top, barTop + 8.5, p));
            kids.add(Positioned(
              left: pos.dx,
              top: pos.dy,
              width: _l(title.width, titleW, p),
              child: Text(d.title,
                  maxLines: p < 0.05 ? 2 : 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: fs,
                    height: _l(1.15, 1.2, p),
                    fontWeight: FontWeight.w700,
                    color: Color.lerp(Colors.white, AppTheme.ink, c),
                    shadows: d.titleShadow ? [Shadow(color: const Color(0x40171713).withValues(alpha: 0.25 * (1 - c)), blurRadius: 8)] : null,
                  )),
            ));
          }
          // A capa quadrada 52 entra a crescer; a meta chega por baixo.
          final logoIn = _u((p - 0.36) / 0.35);
          if (logoIn > 0) {
            final sc = _l(0.4, 1, p);
            kids.add(Positioned(
              left: logoX - 32 * (1 - p),
              top: barTop + 70 * (1 - p),
              child: Opacity(
                opacity: logoIn,
                child: Transform.scale(
                  scale: sc,
                  alignment: Alignment.topLeft,
                  child: ClipRRect(borderRadius: BorderRadius.circular(6), child: SizedBox(width: 52, height: 52, child: d.thumb)),
                ),
              ),
            ));
          }
          final metaIn = _u((p - 0.57) / 0.36);
          if (metaIn > 0 && d.meta.isNotEmpty) {
            kids.add(Positioned(
              left: titleX - 92 * (1 - p),
              top: barTop + 8.5 + 20 + 60 * (1 - p),
              width: titleW,
              child: Opacity(opacity: metaIn, child: Text(d.meta, maxLines: 1, overflow: TextOverflow.ellipsis, style: DashPieces.meta13)),
            ));
          }
          // O dia: 56 → 40, para a caixa.
          final day = cur['day'];
          if (day != null) {
            final to = Offset(box.left + 8, box.top + 8);
            kids.add(Positioned(
              left: _l(day.left, to.dx, p),
              top: _l(day.top, to.dy, p),
              child: Transform.scale(scale: _l(1, 40 / 56, p), alignment: Alignment.topLeft, child: DashPieces.day(d.date)),
            ));
          }
          // «Sexta, 20:30» e, por baixo, o local dá lugar a «Faltam…».
          final when = cur['when'];
          if (when != null) {
            final toX = box.left + 8 + 40 + 12;
            final btnW = d.button != null ? 100.0 : 0.0;
            final toW = box.right - 8 - btnW - toX;
            final a = 1 - _u((p - 0.36) / 0.25);
            final bIn = _u((p - 0.54) / 0.25);
            kids.add(Positioned(
              left: _l(when.left, toX, p),
              top: _l(when.top, box.top + 10, p),
              width: _l(when.width, toW, p),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                Text(d.when, maxLines: 1, overflow: TextOverflow.ellipsis, style: DashPieces.title16),
                Stack(children: [
                  Opacity(
                    opacity: a,
                    child: Text(d.place?.isNotEmpty == true ? d.place! : 'Local por definir',
                        maxLines: 1, overflow: TextOverflow.ellipsis, style: DashPieces.meta13),
                  ),
                  Opacity(opacity: bIn, child: Text(d.line2, maxLines: 1, overflow: TextOverflow.ellipsis, style: DashPieces.meta13)),
                ]),
              ]),
            ));
          }
          // «Faltam», a linha, as fotos e «6 vão» desvanecem.
          final faltam = cur['faltam'];
          if (faltam != null && d.bigLabel != null && d.big != null && p < 0.3) {
            kids.add(Positioned(
              right: w - faltam.right + 120 * p,
              top: faltam.top - 40 * p,
              child: Opacity(
                opacity: 1 - _u(p / 0.29),
                child: Transform.scale(scale: _l(1, 0.55, p), alignment: Alignment.topRight, child: DashPieces.faltam(d.bigLabel!, d.big!)),
              ),
            ));
          }
          final divider = cur['divider'];
          if (divider != null && p < 0.21) {
            kids.add(Positioned(
              left: divider.left,
              width: divider.width,
              top: divider.top - 100 * p,
              child: Opacity(opacity: 1 - _u(p / 0.21), child: const SizedBox(height: 1, child: ColoredBox(color: AppTheme.line))),
            ));
          }
          final faces = cur['faces'];
          if (faces != null && d.whoNames.isNotEmpty && p < 0.32) {
            at(faces.shift(Offset(166 * p, -129 * p)),
                Opacity(opacity: 1 - _u((p - 0.11) / 0.21), child: DashPieces.faces(d.whoNames)));
          }
          final who = cur['who'];
          if (who != null && d.who != null && p < 0.57) {
            at(
              who.shift(Offset(43 * p, -115 * p)),
              Opacity(
                opacity: 1 - _u((p - 0.29) / 0.28),
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                  Text(d.who!, maxLines: 1, overflow: TextOverflow.ellipsis, style: DashPieces.title16),
                  if (d.whoSub != null) Text(d.whoSub!, maxLines: 1, overflow: TextOverflow.ellipsis, style: DashPieces.meta13),
                ]),
              ),
              width: who.width,
            );
          }
          // O botão («Lembrar», «Alterar») entra na caixa, à direita.
          final button = cur['button'];
          if (button != null && d.button != null) {
            final h = _l(36, 32, p);
            final padX = _l(16, 12, p);
            kids.add(Positioned(
              right: _l(w - button.right, w - (box.right - 8), p),
              top: _l(button.top, box.top + 12, p),
              child: SnappyTap(
                onTap: locked ? d.onButton : null,
                child: Container(
                  height: h,
                  padding: EdgeInsets.symmetric(horizontal: padX),
                  alignment: Alignment.center,
                  decoration: ShapeDecoration(
                    color: Colors.white,
                    shape: RoundedSuperellipseBorder(
                        borderRadius: BorderRadius.circular(6), side: const BorderSide(color: AppTheme.ink, width: 1.5)),
                  ),
                  child: Text(d.button!, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                ),
              ),
            ));
          }
          // A seta (do convidado, que está na capa) e os ícones: descem um
          // pouco e passam do quadrado verde ao preto.
          final toBlack = _u((p - 0.29) / 0.57);
          Widget icon(IconData ic, {bool back = false}) => SizedBox(
                width: 44,
                height: 44,
                child: Stack(alignment: Alignment.center, children: [
                  if (!back && toBlack < 1) Opacity(opacity: 1 - toBlack, child: PhotoIconBox(ic)),
                  Opacity(opacity: back ? 1 : toBlack, child: Icon(ic, size: 24, color: AppTheme.ink)),
                ]),
              );
          if (t.onBack != null) {
            kids.add(Positioned(
              left: _l(AppTheme.screenMargin, 8, p),
              top: _l(b + 12 - off, barTop + 4, p),
              child: SnappyTap(onTap: locked ? t.onBack : null, semanticLabel: 'Voltar', child: icon(Hi.chevronLeft, back: true)),
            ));
          }
          final n = t.actions.length;
          for (final (i, a) in t.actions.indexed) {
            final restRight = AppTheme.screenMargin + (n - 1 - i) * (44 + 8);
            final toRight = 8.0 + (n - 1 - i) * 44;
            kids.add(Positioned(
              right: _l(restRight, toRight, p),
              top: _l(b + 12 - off, barTop + 4, p),
              child: WithCount(
                count: a.count,
                child: SnappyTap(onTap: locked ? a.onTap : null, semanticLabel: a.label, child: icon(a.icon)),
              ),
            ));
          }
          // As abas prendem-se por baixo da caixa, com o esbatido.
          final pinned = tabsRest - off <= b + pinGap;
          if (pinned && t.tabs.isNotEmpty) {
            kids.add(Positioned(
              left: 0,
              right: 0,
              top: b + pinGap,
              child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                ColoredBox(color: Colors.white, child: LineTabs(accent: true, tabs: t.tabs, selected: t.selected, onSelect: (i) => t.onSelect?.call(i))),
                const IgnorePointer(child: TopFade()),
              ]),
            ));
          } else if (locked && t.tabs.isEmpty) {
            kids.add(Positioned(
              left: 0,
              right: 0,
              top: b + pinGap - 12,
              child: const IgnorePointer(
                child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                  ColoredBox(color: Colors.white, child: SizedBox(height: 12)),
                  Divider(height: 1, thickness: 1, color: AppTheme.line),
                  TopFade(),
                ]),
              ),
            ));
          }
          final height = math.max(bottom, b + pinGap + (pinned && t.tabs.isNotEmpty ? 48 + 40 : 40));
          return IgnorePointer(
            ignoring: !locked,
            child: SizedBox(height: height, child: Stack(clipBehavior: Clip.none, children: kids)),
          );
        },
      );
}
