import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/events/interests.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/hero_icons.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/v2_kit.dart';

const _red = Color(0xFFC8553D);

/// Linha «Interessado» da página do evento (mockup «Página do evento»,
/// 2026-11-30; migração 249): o coração na coluna dos ícones, «Interessado»
/// 15 negrito e, à direita, as fotos 24 dos amigos com interesse e «Ana e
/// mais 2 têm interesse». Tocar marca ou tira logo (volta atrás se falhar).
class InterestRow extends ConsumerStatefulWidget {
  final InterestTarget target;
  const InterestRow({super.key, required this.target});

  @override
  ConsumerState<InterestRow> createState() => _InterestRowState();
}

class _InterestRowState extends ConsumerState<InterestRow> {
  bool? _mine;
  bool _busy = false;

  Future<void> _toggle(bool current) async {
    if (_busy) return;
    final on = !current;
    setState(() {
      _mine = on;
      _busy = true;
    });
    try {
      await setInterest(widget.target, on);
      ref.invalidate(myInterestsProvider);
      ref.invalidate(interestSummaryProvider(widget.target));
    } catch (_) {
      if (mounted) {
        setState(() => _mine = !on);
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não deu para guardar. Tenta outra vez.')));
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final s = ref.watch(interestSummaryProvider(widget.target)).value ?? const InterestSummary();
    final mine = _mine ?? s.mine;
    // O total conta a minha marca de agora, antes de o servidor responder.
    final line = InterestSummary(
      total: s.total + (mine == s.mine ? 0 : (mine ? 1 : -1)),
      mine: mine,
      friendsCount: s.friendsCount,
      friends: s.friends,
    ).line;
    final faces = s.friends.take(3).toList();
    return Semantics(
      button: true,
      toggled: mine,
      label: 'Interessado',
      child: SnappyTap(
        onTap: () => _toggle(mine),
        child: Row(children: [
          AnimatedScale(
            scale: mine ? 1 : 0.96,
            duration: const Duration(milliseconds: 220),
            curve: Curves.easeOutBack,
            child: Icon(mine ? Hi.heart : Hi.heartOutline, size: 20, color: mine ? _red : AppTheme.ink),
          ),
          const SizedBox(width: 14),
          Text(mine ? 'Interessado' : 'Tenho interesse',
              style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          const SizedBox(width: 10),
          const Spacer(),
          if (faces.isNotEmpty) ...[
            SizedBox(
              width: 24.0 + (faces.length - 1) * 16,
              height: 24,
              child: Stack(children: [
                for (final (i, f) in faces.indexed)
                  Positioned(
                    left: i * 16.0,
                    child: Container(
                      decoration: BoxDecoration(shape: BoxShape.circle, border: Border.all(color: Colors.white, width: 2)),
                      child: V2Avatar(f.name, size: 24, imageUrl: f.avatarUrl, flat: true),
                    ),
                  ),
              ]),
            ),
            const SizedBox(width: 8),
          ],
          if (line != null)
            Flexible(
              flex: 3,
              child: Text(line,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  textAlign: TextAlign.right,
                  style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
            ),
        ]),
      ),
    );
  }
}

/// «♥ Interessado» por baixo dos cartões do Explorar quando marquei o
/// evento (mockup 2026-11-30): coração vermelho 20 e o texto 15 negrito.
/// Nos cartões do Explorar (mockup «tri», 2026-12-14): «Tenho interesse»
/// com o coração de traço, ou «Interessado» com o coração vermelho; tocar
/// marca ou desmarca logo.
class InterestedTag extends ConsumerStatefulWidget {
  final String eventId;
  final bool external;
  const InterestedTag({super.key, required this.eventId, this.external = false});

  @override
  ConsumerState<InterestedTag> createState() => _InterestedTagState();
}

class _InterestedTagState extends ConsumerState<InterestedTag> {
  bool? _mine;
  bool _busy = false;

  Future<void> _toggle(bool current) async {
    if (_busy) return;
    final on = !current;
    setState(() {
      _mine = on;
      _busy = true;
    });
    try {
      await setInterest((id: widget.eventId, external: widget.external), on);
      ref.invalidate(myInterestsProvider);
    } catch (_) {
      if (mounted) setState(() => _mine = !on);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final mine = _mine ?? (ref.watch(myInterestsProvider).value?.contains(widget.eventId) ?? false);
    return SnappyTap(
      onTap: () => _toggle(mine),
      semanticLabel: mine ? 'Interessado' : 'Tenho interesse',
      child: Padding(
        padding: const EdgeInsets.only(top: 8),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          Icon(mine ? Hi.heart : Hi.heartOutline, size: 20, color: mine ? _red : AppTheme.ink),
          const SizedBox(width: 6),
          Text(mine ? 'Interessado' : 'Tenho interesse',
              style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        ]),
      ),
    );
  }
}
