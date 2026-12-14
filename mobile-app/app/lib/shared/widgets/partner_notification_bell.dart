import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/notifications/partner_notifications_providers.dart';
import '../../core/theme/app_theme.dart';
import 'count_badge.dart';
import 'feedback.dart';
import 'island_sheet.dart';
import '../../core/notifications/push.dart';
import 'package:copo_dagua_app/shared/widgets/skeleton.dart';
import 'press_scale.dart';
import 'line_tabs.dart';
import 'sized_network_image.dart';

/// Sino de notificações do parceiro e do convidado — versão simples do sino do casal
/// (`home_feed_screen.dart`, `_NotificationsSheet`), sem os separadores
/// Todas/Não lidas/Lidas. Ver `partner_notifications_providers.dart`.
class PartnerNotificationBell extends ConsumerWidget {
  /// Já não muda nada: o sino é sempre o redondo preto 44.
  final bool round;
  const PartnerNotificationBell({super.key, this.round = false});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final unread = ref.watch(partnerUnreadNotificationsCountProvider);
    // Sempre o botão redondo preto 44 com o sino branco e o número por ler
    // (DESIGN.md §2; pedido 2026-11-23 — antes, fora do perfil, era um sino
    // solto com um ponto verde).
    return Tooltip(
      message: 'Notificações',
      excludeFromSemantics: true,
      child: Semantics(
        button: true,
        label: unread > 0 ? 'Notificações, $unread por ler' : 'Notificações',
        child: PressScale(child: GestureDetector(
          onTap: () async {
            await showIslandSheet(
              context: context,
              isScrollControlled: true,
              builder: (context) => const _PartnerNotificationsSheet(),
            );
            ref.invalidate(partnerNotificationsProvider);
          },
          child: WithCount(
            count: unread,
            child: Container(
              width: 44,
              height: 44,
              child: const Center(child: Icon(Hi.bell, size: 24, color: AppTheme.ink)),
            ),
          ),
        )),
      ),
    );
  }
}

/// Popup das notificações (prancheta «Popup das notificações», 2026-11-24):
/// título 22 com «N por ler» e o «×», pílulas «Todas» / «Por ler» com o
/// contador, o cartão dos avisos no telemóvel e as notificações por dia
/// (ícone num círculo 44, título 16, hora 12, ponto verde por ler, texto 13
/// e «Ver» quando leva a algum lado).
class _PartnerNotificationsSheet extends ConsumerStatefulWidget {
  const _PartnerNotificationsSheet();

  @override
  ConsumerState<_PartnerNotificationsSheet> createState() => _PartnerNotificationsSheetState();
}

class _PartnerNotificationsSheetState extends ConsumerState<_PartnerNotificationsSheet> {
  bool _unreadOnly = false;

  static String _day(DateTime d) {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final that = DateTime(d.year, d.month, d.day);
    final diff = today.difference(that).inDays;
    if (diff <= 0) return 'HOJE';
    if (diff < 7) return 'ESTA SEMANA';
    return 'ANTES';
  }

  static String _time(DateTime d) {
    final now = DateTime.now();
    final local = d.toLocal();
    String two(int v) => v.toString().padLeft(2, '0');
    if (now.difference(local).inHours < 24 && now.day == local.day) return '${two(local.hour)}:${two(local.minute)}';
    const wd = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
    const mo = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    return now.difference(local).inDays < 7 ? wd[local.weekday - 1] : '${local.day} ${mo[local.month - 1]}';
  }

  Future<void> _open(PartnerNotification n) async {
    await dismissPartnerNotification(n.id);
    ref.invalidate(partnerNotificationsProvider);
    final link = n.link;
    if (link != null && mounted) {
      final router = GoRouter.of(context);
      Navigator.of(context).pop();
      router.push(link);
    }
  }

  Future<void> _markAllRead(List<PartnerNotification> all) async {
    for (final n in all.where((n) => !n.read)) {
      await markPartnerNotificationRead(n.id).catchError((_) {});
    }
    ref.invalidate(partnerNotificationsProvider);
  }

  @override
  Widget build(BuildContext context) {
    final async = ref.watch(partnerNotificationsProvider);
    final all = async.value ?? const <PartnerNotification>[];
    final unread = all.where((n) => !n.read).length;
    final shown = _unreadOnly ? all.where((n) => !n.read).toList() : all;
    final groups = <String, List<PartnerNotification>>{};
    for (final n in shown) {
      groups.putIfAbsent(_day(n.createdAt.toLocal()), () => []).add(n);
    }
    // Estilo novo (mockup «Notificações», 2026-11-30): o título e «Marcar
    // como lidas», as abas com traço, os grupos com o título grosso 22 e
    // cada notificação com a foto redonda 44, o texto 14 com o nome a
    // negrito, a hora 12 e o botão 32 com os cantos 6 à direita.
    return SizedBox(
      height: MediaQuery.sizeOf(context).height * 0.85,
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 14, 20, 0),
          child: Row(crossAxisAlignment: CrossAxisAlignment.baseline, textBaseline: TextBaseline.alphabetic, children: [
            const Expanded(
              child: Text('Notificações', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            ),
            if (unread > 0)
              GestureDetector(
                onTap: () => _markAllRead(all),
                child: const Text('Marcar como lidas',
                    style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
              ),
          ]),
        ),
        const SizedBox(height: 6),
        LineTabs(
          tabs: [const LineTab('Todas'), LineTab('Por ler', count: unread)],
          selected: _unreadOnly ? 1 : 0,
          onSelect: (i) => setState(() => _unreadOnly = i == 1),
        ),
        Expanded(
          child: async.isLoading && all.isEmpty
              ? const SkeletonList()
              : async.hasError && all.isEmpty
                  ? AsyncErrorView(onRetry: () => ref.invalidate(partnerNotificationsProvider))
                  : ListView(
                      padding: const EdgeInsets.fromLTRB(20, 14, 20, 28),
                      children: [
                        const _PushCard(),
                        if (shown.isEmpty)
                          Padding(
                            padding: const EdgeInsets.only(top: 32),
                            child: Text(_unreadOnly ? 'Sem notificações por ler.' : 'Sem notificações.',
                                textAlign: TextAlign.center, style: const TextStyle(fontSize: 14, color: AppTheme.inkMuted)),
                          ),
                        for (final k in const ['Hoje', 'Esta semana', 'Antes'])
                          if (groups[k.toUpperCase()] != null) ...[
                            Padding(
                              padding: const EdgeInsets.only(top: 18, bottom: 2),
                              child: BigTitle(k),
                            ),
                            for (var i = 0; i < groups[k.toUpperCase()]!.length; i++)
                              _row(groups[k.toUpperCase()]![i], i == groups[k.toUpperCase()]!.length - 1),
                          ],
                      ],
                    ),
        ),
      ]),
    );
  }

  Widget _row(PartnerNotification n, bool last) {
    final t = n.type;
    final link = n.link ?? '';
    final icon = t.contains('message') || t == 'group_message'
        ? Hi.chatBubbleOvalLeft
        : (t.contains('pay') || t.contains('deposit') || link.contains('/pay'))
            ? Hi.creditCard
            : (t.contains('join') || t.contains('guest') || t.contains('rsvp') || t.contains('follow') || t == 'friend_checkin')
                ? Hi.user
                : (t.contains('support') || t.contains('admin'))
                    ? Hi.star
                    : (t.contains('booking') || t.contains('proposal') || t.contains('quote'))
                        ? Hi.calendarDays
                        : Hi.bell;
    final pay = t.contains('pay') || t.contains('deposit') || link.contains('/pay');
    // O botão diz o que faz: «Pagar» e «Ver» (o amigo está lá) a verde;
    // o resto com contorno.
    final (String action, bool primary) = pay
        ? ('Pagar', true)
        : t.contains('proposal')
            ? ('Ver proposta', false)
            // 254: o pedido ficou sem efeito; abre a página do parceiro.
            : t == 'request_expired' || link.startsWith('/parceiro/')
                ? ('Ver perfil', false)
            : t == 'friend_checkin'
                ? ('Ver', true)
                : ('Ver', false);
    final body = n.body?.trim();
    return Semantics(
      button: true,
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: () => _open(n),
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 12),
          decoration: BoxDecoration(border: last ? null : const Border(bottom: BorderSide(color: AppTheme.line))),
          child: Row(children: [
            SizedBox(
              width: 44,
              height: 44,
              child: Stack(clipBehavior: Clip.none, children: [
                Positioned.fill(
                  child: n.imageUrl != null
                      ? ClipOval(child: SizedNetworkImage(n.imageUrl!, fit: BoxFit.cover))
                      : Container(
                          decoration: const BoxDecoration(color: AppTheme.inset, shape: BoxShape.circle),
                          child: Icon(icon, size: 20, color: AppTheme.ink),
                        ),
                ),
                // Por ler: o ponto preto à esquerda.
                if (!n.read)
                  Positioned(
                    left: -13,
                    top: 18,
                    child: Semantics(
                      label: 'Por ler',
                      child: Container(width: 8, height: 8, decoration: const BoxDecoration(color: AppTheme.ink, shape: BoxShape.circle)),
                    ),
                  ),
              ]),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text.rich(
                  TextSpan(children: [
                    TextSpan(text: n.title, style: const TextStyle(fontWeight: FontWeight.w700)),
                    if (body != null && body.isNotEmpty) TextSpan(text: ' $body'),
                  ]),
                  maxLines: 3,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 14, height: 1.35, color: AppTheme.ink),
                ),
                const SizedBox(height: 2),
                Text(_time(n.createdAt), style: const TextStyle(fontSize: 12, color: AppTheme.inkMuted)),
              ]),
            ),
            if (n.link != null) ...[
              const SizedBox(width: 10),
              Container(
                height: 32,
                padding: const EdgeInsets.symmetric(horizontal: 14),
                decoration: BoxDecoration(
                  color: primary ? AppTheme.action : Colors.white,
                  border: primary ? null : Border.all(color: AppTheme.ink, width: 1.5),
                  borderRadius: BorderRadius.circular(6),
                ),
                alignment: Alignment.center,
                child: Text(action,
                    style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: primary ? Colors.white : AppTheme.ink)),
              ),
            ],
          ]),
        ),
      ),
    );
  }
}

/// «Avisos no telemóvel» (prancheta «Popup das notificações»): caixa
/// #F2F2F2, cantos 22, o sino branco num círculo preto 44, título 16, frase
/// 13 e «Ativar» preto 36. Some quando os avisos já estão ligados.
class _PushCard extends StatefulWidget {
  const _PushCard();

  @override
  State<_PushCard> createState() => _PushCardState();
}

class _PushCardState extends State<_PushCard> {
  PushStatus _status = PushNotifications.status();
  bool _busy = false;

  Future<void> _enable() async {
    setState(() => _busy = true);
    PushStatus s;
    try {
      s = await PushNotifications.enable();
    } catch (_) {
      s = PushNotifications.status();
    }
    if (!mounted) return;
    setState(() {
      _status = s;
      _busy = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    final (String title, String text, bool action) = switch (_status) {
      PushStatus.notAsked => ('Avisos no telemóvel', 'Sabe na hora quando um parceiro responde.', true),
      PushStatus.denied => ('Avisos bloqueados', 'Para os receber, permite-os nas definições do telemóvel.', false),
      PushStatus.iosInstall => ('Avisos no telemóvel', 'No iPhone, junta a app ao ecrã principal para os receber.', false),
      _ => ('', '', false),
    };
    if (title.isEmpty) return const SizedBox.shrink();
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
      child: Row(children: [
        const Icon(Hi.bell, size: 22, color: AppTheme.ink),
        const SizedBox(width: 12),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            const SizedBox(height: 2),
            Text(text, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          ]),
        ),
        if (action) ...[
          const SizedBox(width: 12),
          GestureDetector(
            onTap: _busy ? null : _enable,
            child: Container(
              height: 32,
              padding: const EdgeInsets.symmetric(horizontal: 14),
              alignment: Alignment.center,
              decoration: ShapeDecoration(color: AppTheme.action, shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.circular(AppRadius.button))),
              child: const Text('Ativar', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Colors.white)),
            ),
          ),
        ],
      ]),
    );
  }
}
