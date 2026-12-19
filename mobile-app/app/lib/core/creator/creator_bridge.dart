import 'dart:async';
import 'dart:convert';

import 'package:flutter/widgets.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import 'app_cards.dart';
import 'creator_bridge_stub.dart' if (dart.library.js_interop) 'creator_bridge_web.dart' as impl;

/// Modo criador ao vivo (pedido do Rafael, 2026-12-19): o admin mostra a app
/// verdadeira num iframe (`?criador=1`). O admin manda os cartões que quer
/// ver (rascunhos incluídos, já filtrados pela zona e pelo dia que escolheu)
/// e para onde ir; a app diz onde estão os lugares (A, B e C) e qual cartão
/// se tocou. Fora do iframe do admin não faz nada.
bool get creatorMode => impl.framed;

/// Os cartões que o admin mandou; `null` enquanto não mandou nenhum.
class CreatorCards extends Notifier<List<AppCard>?> {
  @override
  List<AppCard>? build() => null;
  void set(List<AppCard> cards) => state = cards;
}

final creatorCardsProvider = NotifierProvider<CreatorCards, List<AppCard>?>(CreatorCards.new);

/// A ordem do «Em destaque» que o admin está a escolher (ids dos parceiros).
class CreatorFeatured extends Notifier<List<String>?> {
  @override
  List<String>? build() => null;
  void set(List<String> ids) => state = ids;
}

final creatorFeaturedProvider = NotifierProvider<CreatorFeatured, List<String>?>(CreatorFeatured.new);

bool _started = false;

void startCreatorBridge(WidgetRef ref, GoRouter router) {
  if (_started || !creatorMode) return;
  _started = true;
  impl.listen((json) {
    try {
      final m = jsonDecode(json) as Map<String, dynamic>;
      switch (m['type']) {
        case 'cards':
          ref.read(creatorCardsProvider.notifier).set([
            for (final r in (m['cards'] as List? ?? const []))
              AppCard.fromRow((r as Map).cast<String, dynamic>(), demo: true),
          ]);
        case 'featured':
          ref.read(creatorFeaturedProvider.notifier).set([for (final id in (m['ids'] as List? ?? const [])) '$id']);
        case 'go':
          final path = m['path'] as String?;
          if (path != null && path.startsWith('/')) router.go(path);
      }
    } catch (_) {}
  });
  creatorPost({'type': 'ready'});
  // Onde estão os lugares, sempre que mudam (scroll, cartões novos).
  Timer.periodic(const Duration(milliseconds: 250), (_) => _reportSlots());
}

void creatorPost(Map<String, Object?> m) {
  if (creatorMode) impl.post(jsonEncode(m));
}

final _slots = <String, GlobalKey>{};
String _lastReport = '';

final _areas = <String, GlobalKey>{};

Map<String, Object?>? _rect(String anchor, GlobalKey key, {bool onScreen = false}) {
  final box = key.currentContext?.findRenderObject();
  if (box is! RenderBox || !box.attached || !box.hasSize) return null;
  final o = box.localToGlobal(Offset.zero);
  if (onScreen) {
    final w = WidgetsBinding.instance.platformDispatcher.views.first;
    final width = w.physicalSize.width / w.devicePixelRatio;
    if (o.dx < -1 || o.dx + box.size.width > width + 1) return null;
  }
  return {'anchor': anchor, 'x': o.dx.round(), 'y': o.dy.round(), 'w': box.size.width.round(), 'h': box.size.height.round()};
}

void _reportSlots() {
  final out = <Map<String, Object?>>[];
  for (final anchor in {..._slots.keys, ..._areas.keys}) {
    // O lugar em si, se está construído e à vista; senão a zona à volta
    // (p.ex. o 3.º cartão de um carrossel que ainda não se deslizou).
    final slot = _slots[anchor];
    final area = _areas[anchor];
    final r = (slot == null ? null : _rect(anchor, slot, onScreen: area != null)) ?? (area == null ? null : _rect(anchor, area));
    if (r != null) out.add(r);
  }
  final s = jsonEncode(out);
  if (s == _lastReport) return;
  _lastReport = s;
  creatorPost({'type': 'slots', 'slots': out});
}

/// Um lugar do Modo criador. Fora do admin mostra só o [child] (ou nada).
/// No admin, sem cartão mostra o lugar vazio (tocar abre a escolha dos
/// estilos); com cartão, tocar escolhe-o para editar em vez de o abrir.
class CreatorSlot extends StatefulWidget {
  final String anchor;
  final String? cardId;
  final Widget? child;
  final double emptyHeight;
  final double? emptyWidth;
  final String label;
  const CreatorSlot({
    super.key,
    required this.anchor,
    required this.label,
    this.cardId,
    this.child,
    this.emptyHeight = 64,
    this.emptyWidth,
  });

  @override
  State<CreatorSlot> createState() => _CreatorSlotState();
}

class _CreatorSlotState extends State<CreatorSlot> {
  final _key = GlobalKey();

  @override
  void initState() {
    super.initState();
    if (creatorMode) _slots[widget.anchor] = _key;
  }

  @override
  void dispose() {
    if (_slots[widget.anchor] == _key) _slots.remove(widget.anchor);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (!creatorMode) return widget.child ?? const SizedBox.shrink();
    final child = widget.child;
    return KeyedSubtree(
      key: _key,
      child: child == null
          ? GestureDetector(
              behavior: HitTestBehavior.opaque,
              // Tocar no lugar vazio: o admin abre a escolha dos estilos.
              onTap: () => creatorPost({'type': 'pick', 'anchor': widget.anchor}),
              child: Container(
              height: widget.emptyHeight,
              width: widget.emptyWidth,
              alignment: Alignment.center,
              padding: const EdgeInsets.all(8),
              decoration: BoxDecoration(
                border: Border.all(color: const Color(0xFFA7C6B0), width: 1.5),
                borderRadius: BorderRadius.circular(6),
                color: const Color(0xFFF1F6F2),
              ),
              child: Text(widget.label,
                  textAlign: TextAlign.center,
                  style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Color(0xFF263B2D))),
              ),
            )
          : GestureDetector(
              behavior: HitTestBehavior.opaque,
              onTap: () => creatorPost({'type': 'select', 'anchor': widget.anchor, 'id': widget.cardId}),
              child: AbsorbPointer(child: child),
            ),
    );
  }
}

/// A zona à volta de um lugar que pode não estar construído (o 3.º cartão
/// de um carrossel): é onde se larga a peça no admin.
class CreatorArea extends StatefulWidget {
  final String anchor;
  final Widget child;
  const CreatorArea({super.key, required this.anchor, required this.child});

  @override
  State<CreatorArea> createState() => _CreatorAreaState();
}

class _CreatorAreaState extends State<CreatorArea> {
  final _key = GlobalKey();

  @override
  void initState() {
    super.initState();
    if (creatorMode) _areas[widget.anchor] = _key;
  }

  @override
  void dispose() {
    if (_areas[widget.anchor] == _key) _areas.remove(widget.anchor);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => creatorMode ? KeyedSubtree(key: _key, child: widget.child) : widget.child;
}
