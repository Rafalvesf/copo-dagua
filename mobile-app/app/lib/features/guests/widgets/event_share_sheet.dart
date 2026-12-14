import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:share_plus/share_plus.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../../core/event/date_format_pt.dart';
import '../../../core/models/models.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/hero_icons.dart';
import '../../../shared/utils_clipboard.dart';
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../events/screens/ticket_pass_screens.dart' show brandQr;
import 'invite_sheet.dart';

/// Popup «Partilhar» do evento (pedido do Rafael, 2026-12-13, proposta C
/// «lista de opções»): o evento em pequeno e uma linha por opção, a ocupar
/// a altura do popup toda (as linhas repartem o espaço).
Future<void> showEventShareSheet(BuildContext context, Event event) => showIslandSheet(
      context: context,
      isScrollControlled: true,
      builder: (_) => EventShareSheet(event: event),
    );

String eventInviteText(Event e) {
  final url = e.inviteUrl;
  final code = e.guestCode;
  return 'Estás convidado/a para o evento de ${e.displayNames}!'
      '${url == null ? '' : ' Confirma a tua presença aqui: $url'}'
      '${code == null ? '' : '\nCódigo do evento: $code'}';
}

class EventShareSheet extends StatefulWidget {
  final Event event;
  const EventShareSheet({super.key, required this.event});

  @override
  State<EventShareSheet> createState() => _EventShareSheetState();
}

class _EventShareSheetState extends State<EventShareSheet> {
  bool _copied = false;

  Event get e => widget.event;

  String get _when {
    final d = e.eventDate;
    if (d == null) return e.venue ?? e.location ?? '';
    const wd = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
    final month = monthNamesPt[d.month - 1].substring(0, 3).toLowerCase();
    final time = d.hour == 0 && d.minute == 0 ? '' : ' ${formatTimePt(d)}';
    final place = e.venue?.isNotEmpty == true ? e.venue : e.location;
    return '${wd[d.weekday - 1]} ${d.day} $month$time${place?.isNotEmpty == true ? ', $place' : ''}';
  }

  Future<void> _whatsapp() async {
    final uri = Uri.parse('https://wa.me/?text=${Uri.encodeComponent(eventInviteText(e))}');
    await launchUrl(uri, mode: LaunchMode.externalApplication);
  }

  Future<void> _otherApps() async {
    try {
      await SharePlus.instance.share(ShareParams(text: eventInviteText(e), subject: 'Convite, ${e.displayNames}'));
    } catch (_) {}
  }

  Future<void> _copy() async {
    final ok = await copyText(e.inviteUrl ?? e.guestCode ?? '');
    if (!mounted) return;
    setState(() => _copied = ok);
  }

  void _showQr() => showEventQrSheet(context, e);

  @override
  Widget build(BuildContext context) {
    final mq = MediaQuery.of(context);
    // O popup tem a altura do mockup (cerca de 3/4 do ecrã) e as opções
    // repartem o espaço todo que sobra, sem branco vazio em baixo
    // (pedido 2026-12-13: «apenas a secção dos botões que ocupem esse espaço»).
    final height = mq.size.height * 0.76;
    final cover = e.coverPhotoUrlCacheBusted;
    final options = <Widget>[
      _Opt(Hi.chatBubbleOvalLeft, 'Enviar por WhatsApp', 'O convite com o link', _whatsapp),
      _Opt(Hi.camera, 'Partilhar no Instagram', 'Escolhe o Instagram na partilha do telemóvel', _otherApps),
      _Opt(Hi.users, 'Convidar pessoas da app', 'Quem segues e já tem conta', () {
        final router = GoRouter.of(context);
        Navigator.of(context).pop();
        // O popup «Convidar» (pedido 2026-12-14); sem contexto, a página.
        final ctx = router.routerDelegate.navigatorKey.currentContext;
        if (ctx != null) {
          showInviteSheet(ctx, e);
        } else {
          router.push('/guests/convidar');
        }
      }),
      _Opt(Hi.qrCode, 'Mostrar o QR', 'Para lerem com a câmara', _showQr),
      _Opt(_copied ? Hi.check : Hi.documentDuplicate, _copied ? 'Link copiado' : 'Copiar link', 'Cola onde quiseres', _copy),
      _Opt(Hi.share, 'Mais opções', 'Mensagens, email e outras apps', _otherApps),
    ];
    return SizedBox(
      height: height,
      child: Padding(
        padding: EdgeInsets.fromLTRB(20, 12, 20, 16 + mq.padding.bottom),
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          const Text('Partilhar', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          const SizedBox(height: 2),
          const Text('Convida para o evento.', style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          const SizedBox(height: 16),
          Row(children: [
            SizedBox(
              width: 64,
              height: 64,
              child: cover == null
                  ? Container(color: const Color(0xFF3A3733))
                  : Image.network(cover, fit: BoxFit.cover, errorBuilder: (_, _, _) => Container(color: const Color(0xFF3A3733))),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(e.displayNames, maxLines: 1, overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                if (_when.isNotEmpty)
                  Text(_when, maxLines: 2, overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 13, height: 1.3, color: AppTheme.inkMuted)),
              ]),
            ),
          ]),
          const SizedBox(height: 8),
          // As opções repartem a altura que sobra, com a linha fina entre elas.
          for (final (i, o) in options.indexed) ...[
            if (i > 0) const Divider(height: 1, thickness: 1, color: AppTheme.line),
            Expanded(child: o),
          ],
        ]),
      ),
    );
  }
}

class _Opt extends StatelessWidget {
  final IconData icon;
  final String title;
  final String sub;
  final VoidCallback onTap;
  const _Opt(this.icon, this.title, this.sub, this.onTap);

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        semanticLabel: title,
        child: Container(
          color: Colors.transparent,
          constraints: const BoxConstraints(minHeight: 60),
          child: Row(children: [
            Container(
              width: 44,
              height: 44,
              decoration: const BoxDecoration(color: AppTheme.inset, shape: BoxShape.circle),
              child: Icon(icon, size: 22, color: AppTheme.ink),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                Text(sub, maxLines: 1, overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              ]),
            ),
            const Icon(Hi.chevronRight, size: 20, color: AppTheme.ink),
          ]),
        ),
      );
}

/// O QR do convite num popup (partilhar e convidar).
void showEventQrSheet(BuildContext context, Event e) {
  final data = e.inviteUrl ?? e.guestCode;
  if (data == null) return;
  showIslandSheet(
    context: context,
    builder: (_) => Padding(
      padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        const Text('O QR do convite', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        const SizedBox(height: 4),
        const Text('Para lerem com a câmara.', style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
        const SizedBox(height: 16),
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
          child: brandQr(data, 220, label: 'QR do convite'),
        ),
        if (e.guestCode != null) ...[
          const SizedBox(height: 12),
          Text('Código ${e.guestCode}', style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
        ],
      ]),
    ),
  );
}
