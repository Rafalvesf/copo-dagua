import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:share_plus/share_plus.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../../core/event/event_controller.dart';
import '../../../core/guests/guest_controller.dart';
import '../../../core/models/models.dart';
import '../../../core/supabase/supabase_config.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/hero_icons.dart';
import '../../../shared/utils_clipboard.dart';
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/v2_kit.dart' show V2Avatar;
import 'event_share_sheet.dart' show eventInviteText, showEventQrSheet;

/// Popup «Convidar» (pedido do Rafael, 2026-12-14, mockup «Convidar, em
/// popup»): a pesquisa, as pessoas da À Nossa! lado a lado (4 por linha,
/// tocar escolhe — o visto verde), «OU ENVIA O CONVITE» com WhatsApp,
/// Copiar link, QR e Mais, e «Convidar N pessoas». As pessoas ocupam o
/// espaço todo do popup, sem branco por baixo.
Future<void> showInviteSheet(BuildContext context, Event event) => showIslandSheet(
      context: context,
      isScrollControlled: true,
      builder: (_) => InviteSheet(event: event),
    );

/// Abre o popup «Convidar» para o evento aberto; sem evento, a página.
void openInvite(BuildContext context) {
  final event = ProviderScope.containerOf(context, listen: false).read(eventControllerProvider).event;
  if (event == null) {
    context.push('/guests/convidar');
  } else {
    showInviteSheet(context, event);
  }
}

class _Person {
  final String id;
  final String name;
  final String? avatarUrl;
  final String? username;
  final bool invited;
  final bool mutual;
  const _Person(this.id, this.name, this.avatarUrl, this.username, this.invited, this.mutual);

  factory _Person.fromRow(Map<String, dynamic> r) => _Person(
        r['id'] as String,
        ((r['full_name'] as String?)?.trim().isNotEmpty ?? false) ? (r['full_name'] as String).trim() : 'Sem nome',
        r['avatar_url'] as String?,
        r['username'] as String?,
        r['invited'] == true,
        r['mutual'] == true,
      );
}

class InviteSheet extends ConsumerStatefulWidget {
  final Event event;
  const InviteSheet({super.key, required this.event});

  @override
  ConsumerState<InviteSheet> createState() => _InviteSheetState();
}

class _InviteSheetState extends ConsumerState<InviteSheet> {
  final _search = TextEditingController();
  final _pages = PageController();
  int _page = 0;
  List<_Person>? _people;
  final _picked = <String>{};
  bool _sending = false;
  bool _copied = false;

  Event get e => widget.event;

  @override
  void initState() {
    super.initState();
    _search.addListener(() {
      // Ao pesquisar, volta à primeira página.
      if (_pages.hasClients && _page != 0) _pages.jumpToPage(0);
      setState(() => _page = 0);
    });
    _load();
  }

  @override
  void dispose() {
    _search.dispose();
    _pages.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    try {
      final rows = await supabase.rpc('event_followed_people', params: {'p_wedding_id': e.id});
      if (!mounted) return;
      final list = [for (final r in (rows as List).cast<Map<String, dynamic>>()) _Person.fromRow(r)];
      // Primeiro quem ainda não foi convidado e, entre esses, quem se segue
      // um ao outro (os mais próximos); a ordem do servidor desempata.
      int rank(_Person p) => (p.invited ? 2 : 0) + (p.mutual ? 0 : 1);
      final indexed = list.indexed.toList()
        ..sort((a, b) {
          final r = rank(a.$2).compareTo(rank(b.$2));
          return r != 0 ? r : a.$1.compareTo(b.$1);
        });
      list
        ..clear()
        ..addAll(indexed.map((x) => x.$2));
      setState(() => _people = list);
    } catch (_) {
      if (mounted) setState(() => _people = const []);
    }
  }

  Future<void> _invite() async {
    if (_picked.isEmpty || _sending) return;
    setState(() => _sending = true);
    var failed = 0;
    for (final id in _picked.toList()) {
      try {
        await supabase.rpc('invite_followed', params: {'p_wedding_id': e.id, 'p_profile_id': id});
      } catch (_) {
        failed++;
      }
    }
    try {
      await ref.read(guestsControllerProvider.notifier).load(e.id);
    } catch (_) {}
    if (!mounted) return;
    final n = _picked.length - failed;
    Navigator.of(context).pop();
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
      content: Text(failed > 0
          ? 'Não foi possível convidar $failed. Tenta outra vez.'
          : (n == 1 ? 'Convite enviado' : '$n convites enviados')),
    ));
  }

  Future<void> _whatsapp() async {
    final uri = Uri.parse('https://wa.me/?text=${Uri.encodeComponent(eventInviteText(e))}');
    await launchUrl(uri, mode: LaunchMode.externalApplication);
  }

  Future<void> _more() async {
    try {
      await SharePlus.instance.share(ShareParams(text: eventInviteText(e), subject: 'Convite, ${e.displayNames}'));
    } catch (_) {}
  }

  Future<void> _copy() async {
    final ok = await copyText(e.inviteUrl ?? e.guestCode ?? '');
    if (mounted) setState(() => _copied = ok);
  }

  static const _caps = TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: AppTheme.inkMuted);

  Widget _person(_Person p) {
    final on = _picked.contains(p.id);
    final first = p.name.split(' ').first;
    return SnappyTap(
      onTap: p.invited ? null : () => setState(() => on ? _picked.remove(p.id) : _picked.add(p.id)),
      semanticLabel: p.invited ? '$first, já convidado' : first,
      child: Opacity(
        opacity: p.invited ? 0.45 : 1,
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          Stack(clipBehavior: Clip.none, children: [
            V2Avatar(p.name, size: 56, imageUrl: p.avatarUrl),
            Positioned(
              right: -2,
              bottom: -2,
              child: Container(
                width: 22,
                height: 22,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: on || p.invited ? AppTheme.action : Colors.white,
                  border: Border.all(color: Colors.white, width: 2),
                  boxShadow: [BoxShadow(color: on || p.invited ? AppTheme.action : AppTheme.sectionLine, spreadRadius: 1.5)],
                ),
                child: on || p.invited ? const Icon(Hi.check, size: 12, color: Colors.white) : null,
              ),
            ),
          ]),
          const SizedBox(height: 6),
          Text(first,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                  fontSize: 13,
                  fontWeight: on ? FontWeight.w700 : FontWeight.w600,
                  color: on ? AppTheme.ink : AppTheme.inkMuted)),
        ]),
      ),
    );
  }

  Widget _way(IconData icon, String label, VoidCallback onTap) => Expanded(
        child: SnappyTap(
          onTap: onTap,
          semanticLabel: label,
          child: Column(mainAxisSize: MainAxisSize.min, children: [
            Container(
              width: 56,
              height: 56,
              decoration: const BoxDecoration(color: AppTheme.inset, shape: BoxShape.circle),
              child: Icon(icon, size: 22, color: AppTheme.ink),
            ),
            const SizedBox(height: 6),
            Text(label, maxLines: 1, style: const TextStyle(fontSize: 13, color: AppTheme.ink)),
          ]),
        ),
      );

  @override
  Widget build(BuildContext context) {
    final mq = MediaQuery.of(context);
    final q = _search.text.trim().toLowerCase();
    final all = _people;
    final list = all == null
        ? null
        : q.isEmpty
            ? all
            : all.where((p) => p.name.toLowerCase().contains(q) || (p.username ?? '').toLowerCase().contains(q)).toList();
    final n = _picked.length;

    // Só 4 à vista (pedido 2026-12-14): os mais próximos primeiro; desliza
    // para o lado para encontrar mais.
    Widget people;
    if (list == null) {
      people = const SizedBox(
        height: 84,
        child: Center(child: CircularProgressIndicator(strokeWidth: 2.5, color: AppTheme.action)),
      );
    } else if (list.isEmpty) {
      people = SizedBox(
        height: 84,
        child: Center(
          child: Text(
            q.isNotEmpty ? 'Ninguém com esse nome.' : 'Ainda não segues ninguém na app. Envia o convite por baixo.',
            textAlign: TextAlign.center,
            style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted),
          ),
        ),
      );
    } else {
      final pageCount = (list.length + 3) ~/ 4;
      people = Column(mainAxisSize: MainAxisSize.min, children: [
        SizedBox(
          height: 84,
          child: PageView.builder(
            controller: _pages,
            physics: const BouncingScrollPhysics(),
            itemCount: pageCount,
            onPageChanged: (i) => setState(() => _page = i),
            itemBuilder: (_, page) => Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              for (var k = 0; k < 4; k++)
                Expanded(child: page * 4 + k < list.length ? _person(list[page * 4 + k]) : const SizedBox()),
            ]),
          ),
        ),
        if (pageCount > 1) ...[
          const SizedBox(height: 10),
          Row(mainAxisAlignment: MainAxisAlignment.center, children: [
            for (var i = 0; i < pageCount && i < 8; i++)
              AnimatedContainer(
                duration: const Duration(milliseconds: 200),
                margin: const EdgeInsets.symmetric(horizontal: 3),
                width: i == _page ? 16 : 6,
                height: 6,
                decoration: BoxDecoration(
                  color: i == _page ? AppTheme.action : AppTheme.sectionLine,
                  borderRadius: BorderRadius.circular(3),
                ),
              ),
          ]),
        ],
      ]);
    }

    // A altura do conteúdo, sem branco por baixo.
    return Padding(
        padding: EdgeInsets.fromLTRB(20, 12, 20, 16 + mq.padding.bottom),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          const Text('Convidar', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          const SizedBox(height: 2),
          Text('Para ${e.displayNames}', maxLines: 1, overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          const SizedBox(height: 14),
          Container(
            height: 48,
            padding: const EdgeInsets.symmetric(horizontal: 14),
            decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
            child: Row(children: [
              const Icon(Hi.magnifyingGlass, size: 18, color: AppTheme.inkMuted),
              const SizedBox(width: 10),
              Expanded(
                child: TextField(
                  controller: _search,
                  style: const TextStyle(fontSize: 15, color: AppTheme.ink),
                  decoration: const InputDecoration(
                    isCollapsed: true,
                    filled: false,
                    border: InputBorder.none,
                    enabledBorder: InputBorder.none,
                    focusedBorder: InputBorder.none,
                    hintText: 'Procurar pelo nome ou @',
                    hintStyle: TextStyle(fontSize: 15, color: Color(0xFF8A8580)),
                  ),
                ),
              ),
            ]),
          ),
          const SizedBox(height: 20),
          const Text('PESSOAS DA À NOSSA!', style: _caps),
          const SizedBox(height: 14),
          people,
          const SizedBox(height: 18),
          const Divider(height: 1, thickness: 1, color: AppTheme.line),
          const SizedBox(height: 16),
          const Text('OU ENVIA O CONVITE', style: _caps),
          const SizedBox(height: 14),
          Row(children: [
            _way(Hi.chatBubbleOvalLeft, 'WhatsApp', _whatsapp),
            _way(_copied ? Hi.check : Hi.documentDuplicate, _copied ? 'Copiado' : 'Copiar link', _copy),
            _way(Hi.qrCode, 'QR', () => showEventQrSheet(context, e)),
            _way(Hi.share, 'Mais', _more),
          ]),
          const SizedBox(height: 20),
          SnappyTap(
            onTap: n == 0 || _sending ? null : _invite,
            child: AnimatedOpacity(
              duration: const Duration(milliseconds: 150),
              opacity: n == 0 ? 0.4 : 1,
              child: Container(
                height: 52,
                alignment: Alignment.center,
                decoration: ShapeDecoration(color: AppTheme.action, shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.circular(AppRadius.button))),
                child: _sending
                    ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2.5, color: Colors.white))
                    : Text(n == 0 ? 'Escolhe quem convidar' : (n == 1 ? 'Convidar 1 pessoa' : 'Convidar $n pessoas'),
                        style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Colors.white)),
              ),
            ),
          ),
        ]),
    );
  }
}
