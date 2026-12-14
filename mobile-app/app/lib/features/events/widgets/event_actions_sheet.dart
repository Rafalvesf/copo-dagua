import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/auth/auth_controller.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/event/event_lifecycle.dart';
import '../../../core/event/event_controller.dart';
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/snappy_tap.dart';
import 'package:copo_dagua_app/shared/widgets/press_scale.dart';
import 'package:copo_dagua_app/shared/hero_icons.dart';

/// Arquivar ou apagar um evento (migração 185): na página do evento (⋯) e
/// com um toque longo no cartão em "Os meus eventos". O apagar pede
/// confirmação dentro da própria folha.
/// Uma opção extra no topo da folha (pedido 2026-12-14: o que estava em
/// «Gerir» passou para o ⋯ da capa — Ver como convidado, Para os
/// convidados, Mudar a capa, Definições do evento).
class EventAction {
  final IconData icon;
  final String title;
  final String sub;
  final VoidCallback onTap;
  const EventAction(this.icon, this.title, this.sub, this.onTap);
}

Future<void> showEventActionsSheet(BuildContext context, WidgetRef ref,
    {required String eventId, required String name, required bool isOwner, String? subtitle, List<EventAction> extra = const []}) async {
  final messenger = ScaffoldMessenger.of(context);
  final done = await showIslandSheet<String>(
    context: context,
    builder: (ctx) => _EventActions(eventId: eventId, name: name, isOwner: isOwner, subtitle: subtitle, extra: extra),
  );
  if (done == null) return;
  if (done.startsWith('extra:')) {
    extra[int.parse(done.substring(6))].onTap();
    return;
  }
  final me = ref.read(authControllerProvider).profile?.id;
  if (me != null) await ref.read(eventControllerProvider.notifier).load(me);
  ref.invalidate(hiddenEventsProvider);
  messenger.showSnackBar(SnackBar(
    content: Text(done == 'archived'
        ? 'Evento arquivado. Está em Definições → Eventos arquivados e apagados.'
        : 'Evento apagado. Podes restaurá-lo em Definições → Eventos arquivados e apagados.'),
  ));
}

class _EventActions extends StatefulWidget {
  final String eventId;
  final String name;
  final bool isOwner;
  final String? subtitle;
  final List<EventAction> extra;
  const _EventActions({required this.eventId, required this.name, required this.isOwner, this.subtitle, this.extra = const []});

  @override
  State<_EventActions> createState() => _EventActionsState();
}

class _EventActionsState extends State<_EventActions> {
  bool _confirmDelete = false;
  bool _busy = false;
  String? _error;

  Future<void> _run(Future<void> Function() action, String result) async {
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      await action();
      if (mounted) Navigator.of(context).pop(result);
    } catch (e) {
      if (mounted) {
        setState(() {
          _busy = false;
          _error = eventActionError(e);
        });
      }
    }
  }

  // Linha do mockup (2026-12-14): ícone num círculo #F2F2F2 44, nome 16,
  // frase 13 e a seta, com a linha fina entre linhas.
  Widget _row(String label, {required IconData icon, String? sub, Color color = AppTheme.ink, required VoidCallback? onTap, bool first = false}) => SnappyTap(
        onTap: onTap,
        child: Container(
          constraints: const BoxConstraints(minHeight: 64),
          decoration: BoxDecoration(border: first ? null : const Border(top: BorderSide(color: AppTheme.line))),
          padding: const EdgeInsets.symmetric(vertical: 10),
          child: Row(children: [
            Container(
              width: 44,
              height: 44,
              decoration: const BoxDecoration(color: AppTheme.inset, shape: BoxShape.circle),
              alignment: Alignment.center,
              child: Icon(icon, size: 20, color: color == AppTheme.ink ? const Color(0xFF3A3733) : color),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                Text(label, style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: color)),
                if (sub != null) Text(sub, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              ]),
            ),
            const Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted),
          ]),
        ),
      );

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 20, 20, 24),
      child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Text(widget.name, maxLines: 1, overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        if (widget.subtitle != null) Text(widget.subtitle!, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
        const SizedBox(height: 8),
        if (!_confirmDelete) ...[
          for (var i = 0; i < widget.extra.length; i++)
            _row(widget.extra[i].title,
                icon: widget.extra[i].icon,
                sub: widget.extra[i].sub,
                first: i == 0,
                onTap: _busy ? null : () => Navigator.of(context).pop('extra:$i')),
          _row('Arquivar evento',
              icon: Hi.archiveBox,
              first: widget.extra.isEmpty,
              sub: 'Sai das tuas listas. Os convidados continuam a vê-lo.',
              onTap: _busy ? null : () => _run(() => archiveEvent(widget.eventId), 'archived')),
          if (widget.isOwner)
            _row('Apagar evento',
                icon: Hi.trash,
                sub: 'Deixa de aparecer a todos. Podes restaurá-lo.',
                color: AppStatusColors.declined,
                onTap: _busy ? null : () => setState(() => _confirmDelete = true)),
        ] else ...[
          Text('Apagar «${widget.name}»? Deixa de aparecer a ti, aos convidados e no Descobrir. Fica nas Definições, de onde o podes restaurar.',
              style: const TextStyle(fontSize: 14, height: 1.4, color: AppTheme.ink)),
          const SizedBox(height: 16),
          Row(children: [
            Expanded(
              child: PressScale(child: OutlinedButton(
                onPressed: _busy ? null : () => setState(() => _confirmDelete = false),
                style: OutlinedButton.styleFrom(
                  minimumSize: const Size.fromHeight(52),
                  foregroundColor: AppTheme.ink,
                  side: const BorderSide(color: AppTheme.ink, width: 1.5),
                  shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
                ),
                child: const Text('Cancelar'),
              )),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: PressScale(child: FilledButton(
                onPressed: _busy ? null : () => _run(() => deleteEvent(widget.eventId), 'deleted'),
                style: FilledButton.styleFrom(
                  minimumSize: const Size.fromHeight(52),
                  backgroundColor: AppTheme.action,
                  foregroundColor: Colors.white,
                  shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
                ),
                child: _busy
                    ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                    : const Text('Apagar'),
              )),
            ),
          ]),
        ],
        if (_error != null) ...[
          const SizedBox(height: 12),
          Text(_error!, style: const TextStyle(fontSize: 13, color: AppStatusColors.declined)),
        ],
      ]),
    );
  }
}
