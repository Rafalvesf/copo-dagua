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

void _reportSlots() {
  final out = <Map<String, Object?>>[];
  _slots.forEach((anchor, key) {
    final box = key.currentContext?.findRenderObject();
    if (box is! RenderBox || !box.attached || !box.hasSize) return;
    final o = box.localToGlobal(Offset.zero);
    out.add({'anchor': anchor, 'x': o.dx.round(), 'y': o.dy.round(), 'w': box.size.width.round(), 'h': box.size.height.round()});
  });
  final s = jsonEncode(out);
  if (s == _lastReport) return;
  _lastReport = s;
  creatorPost({'type': 'slots', 'slots': out});
}

/// Um lugar do Modo criador. Fora do admin mostra só o [child] (ou nada).
/// No admin, sem cartão mostra o lugar vazio a tracejado; com cartão, tocar
/// escolhe-o para editar em vez de o abrir.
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
          ? Container(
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
            )
          : GestureDetector(
              behavior: HitTestBehavior.opaque,
              onTap: () => creatorPost({'type': 'select', 'anchor': widget.anchor, 'id': widget.cardId}),
              child: AbsorbPointer(child: child),
            ),
    );
  }
}
