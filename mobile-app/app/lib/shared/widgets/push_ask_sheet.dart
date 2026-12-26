import 'package:flutter/material.dart';

import '../../core/notifications/push.dart';
import '../../core/theme/app_theme.dart';
import '../../features/partners/widgets/reserve_pieces.dart' show ReserveButton;
import 'estrela.dart';
import 'island_sheet.dart';

/// Pede os avisos (notificações) no momento em que fazem falta, a dizer
/// porquê (pedido do Rafael, 2026-12-26; mockup 48b). Na web e na app:
/// - já ligados → não aparece (só volta a guardar a subscrição);
/// - nunca pedidos, desligados na app ou bloqueados → pergunta outra vez;
/// - sem suporte (ou iPhone sem a app no ecrã principal) → não aparece.
/// A autorização fica guardada pelo navegador / telemóvel; aqui só se lê.
Future<void> askPushIfNeeded(BuildContext context, {required String title, required String text}) async {
  final st = PushNotifications.status();
  if (st == PushStatus.unsupported || st == PushStatus.iosInstall) return;
  final off = await PushNotifications.isOff();
  if (st == PushStatus.enabled && !off) {
    await PushNotifications.resync();
    return;
  }
  if (!context.mounted) return;
  await showIslandSheet<void>(
    context: context,
    builder: (ctx) => _PushAskSheet(title: title, text: text, blocked: st == PushStatus.denied),
  );
}

/// Os avisos de quem reserva: pagamentos e o dia da reserva.
Future<void> askPushForReservation(BuildContext context) => askPushIfNeeded(
      context,
      title: 'Avisamos-te da reserva',
      text: 'Lembramos os pagamentos e avisamos no dia.',
    );

class _PushAskSheet extends StatefulWidget {
  final String title;
  final String text;
  final bool blocked;
  const _PushAskSheet({required this.title, required this.text, required this.blocked});

  @override
  State<_PushAskSheet> createState() => _PushAskSheetState();
}

class _PushAskSheetState extends State<_PushAskSheet> {
  bool _busy = false;

  Future<void> _enable() async {
    setState(() => _busy = true);
    try {
      await PushNotifications.enable();
    } catch (_) {}
    if (mounted) Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.fromLTRB(20, 8, 20, 20),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          const Center(child: EstrelaMascot(Estrela.ideia, size: 120)),
          const SizedBox(height: 12),
          Text(widget.title,
              textAlign: TextAlign.center, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          const SizedBox(height: 4),
          Text(
            widget.blocked
                ? '${widget.text} Os avisos estão bloqueados: liga-os nas definições do navegador ou do telemóvel para a À Nossa!.'
                : widget.text,
            textAlign: TextAlign.center,
            style: const TextStyle(fontSize: 14, height: 1.4, color: AppTheme.inkMuted),
          ),
          const SizedBox(height: 12),
          const Text('Desligas quando quiseres.',
              textAlign: TextAlign.center, style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          const SizedBox(height: 20),
          if (widget.blocked)
            ReserveButton('OK', onTap: () => Navigator.of(context).pop())
          else
            Row(children: [
              Expanded(child: ReserveButton('Agora não', outlined: true, onTap: () => Navigator.of(context).pop())),
              const SizedBox(width: 10),
              Expanded(child: ReserveButton('Ativar avisos', busy: _busy, onTap: _busy ? null : _enable)),
            ]),
        ]),
      );
}
