import 'package:flutter/material.dart';
import '../../chat/widgets/message_row.dart';
import '../../../shared/widgets/v2_kit.dart' show V2Avatar;
import '../../../shared/widgets/line_tabs.dart' show LineTab, LineTabs;
import '../../../shared/widgets/page_hero_card.dart' show HeroLineCard;
import '../../partner_bookings/widgets/request_row.dart' show requestDateLabel;
import 'package:copo_dagua_app/features/messages/team_messages.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/partner_app/partner_app_providers.dart';
import '../../../core/models/models.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/widgets/feedback.dart';
import '../../../shared/widgets/mascot.dart';
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/partner_bottom_nav.dart';
import '../../../shared/widgets/search_pill.dart';
import 'package:copo_dagua_app/shared/widgets/skeleton.dart';

/// Mensagens do parceiro — igual ao canvas "Parceiro — mensagens" e à
/// lista do casal: título, pesquisa e conversas. (Saiu o botão "Ver todas
/// as conversas", que não fazia nada.)
class PartnerMessagesScreen extends ConsumerStatefulWidget {
  const PartnerMessagesScreen({super.key});

  @override
  ConsumerState<PartnerMessagesScreen> createState() =>
      _PartnerMessagesScreenState();
}

class _PartnerMessagesScreenState extends ConsumerState<PartnerMessagesScreen> {
  final _search = TextEditingController();

  bool _unreadOnly = false;

  @override
  void initState() {
    super.initState();
    _search.addListener(() => setState(() {}));
  }

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final conversationsAsync = ref.watch(partnerConversationsProvider);
    final query = _search.text.trim().toLowerCase();
    final waiting = (ref.watch(partnerBookingsProvider(null)).value ?? const <Booking>[])
        .where((b) => b.status == BookingStatus.novo && !b.proposalSent)
        .toList()
      ..sort((a, b) => a.eventDate.compareTo(b.eventDate));

    // Mockup «05 Mensagens» (pedido 2026-12-20): a pesquisa em cima, a caixa
    // da proposta por responder, as abas Clientes / Por ler e as conversas.
    return GradientScaffold(
      background: AppBackground.cream,
      body: Stack(
        children: [
          ListView(
            padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, MediaQuery.paddingOf(context).top + 20, AppTheme.screenMargin, 140),
            children: [
              SearchPill(flat: true, controller: _search, hint: 'Procurar conversa'),
              const TeamThreadEntry(),
              if (waiting.isNotEmpty) ...[
                const SizedBox(height: 16),
                HeroLineCard(
                  title: waiting.length == 1
                      ? '${waiting.first.clientName} espera a proposta'
                      : '${waiting.length} clientes esperam a proposta',
                  text: [
                    waiting.first.eventType.label,
                    requestDateLabel(waiting.first.eventDate),
                  ].join(', '),
                  onTap: () => waiting.length == 1
                      ? context.push('/partner-requests/${waiting.first.id}', extra: waiting.first)
                      : context.push('/partner-requests'),
                ),
              ],
              ...conversationsAsync.when<List<Widget>>(
                loading: () => const [Padding(padding: EdgeInsets.only(top: 24), child: SkeletonList())],
                error: (err, st) => [AsyncErrorView(onRetry: () => ref.invalidate(partnerConversationsProvider))],
                data: (raw) {
                  // Uma só conversa por cliente (pedido 2026-11-25).
                  final all = mergeConversations(raw, (c) => c.clientId);
                  if (all.isEmpty) {
                    return const [
                      IllustratedEmptyState(
                        mascot: MascotPose.chat,
                        circularImage: false,
                        imageSize: 180,
                        title: 'Ainda sem conversas',
                        message: 'Quando um cliente te pedir um orçamento, a conversa aparece aqui.',
                      ),
                    ];
                  }
                  final found = query.isEmpty ? all : all.where((c) => c.name.toLowerCase().contains(query)).toList();
                  final unread = found.where((c) => c.unreadCount > 0).toList();
                  final shown = _unreadOnly ? unread : found;
                  return [
                    const SizedBox(height: 20),
                    LineTabs(
                      margin: 0,
                      tabs: [
                        LineTab('Clientes', count: found.length),
                        LineTab('Por ler', count: unread.length),
                      ],
                      selected: _unreadOnly ? 1 : 0,
                      onSelect: (i) => setState(() => _unreadOnly = i == 1),
                    ),
                    if (shown.isEmpty)
                      Padding(
                        padding: const EdgeInsets.symmetric(vertical: 24),
                        child: Text(
                          query.isNotEmpty ? 'Sem conversas para «${_search.text.trim()}».' : 'Leste tudo.',
                          style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted),
                        ),
                      ),
                    for (var i = 0; i < shown.length; i++)
                      MessageRow(
                        avatar: V2Avatar(shown[i].name, size: 52, imageUrl: shown[i].avatarUrl, flat: true),
                        title: shown[i].name,
                        time: messageTime(shown[i].lastMessageAt),
                        preview: shown[i].lastMessage ?? 'Sem mensagens ainda.',
                        unread: shown[i].unreadCount,
                        last: i == shown.length - 1,
                        onTap: () => context.push('/partner-messages/${shown[i].id}', extra: shown[i]),
                      ),
                  ];
                },
              ),
            ],
          ),
          const Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            child: PartnerBottomNav(current: PartnerTab.chat),
          ),
        ],
      ),
    );
  }
}
