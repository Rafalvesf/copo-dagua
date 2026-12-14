import '../../profile/screens/account_settings_screen.dart' show SettingsPushOut, showSettingsPanel;
import '../../../shared/widgets/page_hero_card.dart' show HeroInfoCard;
import '../../../shared/widgets/estrela.dart' show Estrela;
import 'package:copo_dagua_app/shared/hero_icons.dart';
import '../../payments/payment_due_prompt.dart';
import 'package:flutter/material.dart';
import '../../../shared/widgets/section_frame.dart' show FrameButton36;
import '../../../shared/widgets/island_sheet.dart' show showIslandSheet;
import 'package:flutter/services.dart' show Clipboard, ClipboardData;
import 'package:share_plus/share_plus.dart';
import '../../../core/social/social.dart';
import '../../../shared/public_link.dart';
import '../../profile/profile_event_photos.dart' show ProfileEventPhotos;
import '../../profile/profile_widgets.dart';
import '../../events/screens/eventos_screen.dart' show ProfileInterestsSection;
import '../../../shared/widgets/v2_kit.dart';
import 'package:copo_dagua_app/features/guest_home/widgets/guest_events_pill.dart';
import '../../../shared/widgets/feedback.dart';
import '../../../core/guest_home/guest_home_providers.dart';
import '../../../shared/widgets/guest_bottom_nav.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:image_picker/image_picker.dart';

import '../../../core/auth/auth_controller.dart';
import '../../../core/router.dart' show prefetchEventPage;
import '../../../core/home/home_providers.dart';
import '../../../core/models/models.dart';
import '../../../core/tasks/task_engine_controller.dart';
import '../../../core/tasks/task_models.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/event/event_controller.dart';
import '../../../shared/widgets/fading_scroll.dart';
import '../../../shared/widgets/floating_bottom_nav.dart';
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/push_opt_in.dart';
import 'package:copo_dagua_app/shared/widgets/skeleton.dart';

/// Perfil — conta de quem está com sessão iniciada. Pedido explícito do
/// utilizador (redesign 2026-10): "o perfil fica apenas de quem criou a
/// conta". Foto/avatar, nome, email, atalhos para definições,
/// notificações, galeria, suporte e terminar sessão. Os dados do
/// casamento vivem no separador Casamento e em Definições.
///
/// Mesmo Perfil em modo organizador e em modo convidado (pedido
/// 2026-11): só muda a barra de baixo e, como convidado, o atalho para
/// a resposta/menu/mesa desse evento.
class HomeFeedScreen extends ConsumerStatefulWidget {
  /// Modo convidado: o evento que se está a ver (`null` numa conta só
  /// de utilizador = o primeiro evento a que tem acesso).
  final String? guestEventId;
  final bool guestMode;

  const HomeFeedScreen({super.key, this.guestEventId, this.guestMode = false});

  @override
  ConsumerState<HomeFeedScreen> createState() => _HomeFeedScreenState();
}

class _HomeFeedScreenState extends ConsumerState<HomeFeedScreen> {
  /// Animação das Definições a entrar (o Perfil sai para a esquerda).
  Animation<double>? _settingsAnim;

  bool _uploadingProfilePhoto = false;

  @override
  void initState() {
    super.initState();
    Future.microtask(() => ref.read(taskEngineControllerProvider.notifier).recompute());
    WidgetsBinding.instance.addPostFrameCallback((_) => prefetchEventPage());
    // Sinal ou resto a pagar nos próximos 6 dias: abre o popup (204/205).
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) maybeShowPaymentDue(context, ref);
    });
  }

  Future<void> _pickProfilePhoto() async {
    final picker = ImagePicker();
    final file = await picker.pickImage(source: ImageSource.gallery);
    if (file == null || !mounted) return;
    setState(() => _uploadingProfilePhoto = true);
    try {
      await ref.read(authControllerProvider.notifier).uploadAvatarPhoto(file);
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Não foi possível carregar a foto.')),
        );
      }
    } finally {
      if (mounted) setState(() => _uploadingProfilePhoto = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final eventState = ref.watch(eventControllerProvider);
    final event = eventState.event;
    final profile = ref.watch(
      authControllerProvider.select((s) => s.profile),
    );
    final organizer = profile?.role == UserRole.couple;
    final guestMode = widget.guestMode || !organizer;
    final invited = guestMode ? (ref.watch(guestEventsProvider).value ?? const <GuestEvent>[]) : const <GuestEvent>[];
    final presenceId = widget.guestEventId ?? invited.firstOrNull?.eventId;

    return SettingsPushOut(animation: _settingsAnim, child: GradientScaffold(
      background: AppBackground.cream,
      body: profile == null || (organizer && event == null)
          ? const SkeletonPage()
          : Stack(
              children: [
                SafeArea(top: false, 
                  bottom: false,
                  child: EdgeFade(
                    topFadeHeight: 0, // sem o desvanecer branco no topo (2026-11-23)
                    bottomFadeHeight: 140,
                    child: ListView(
                      padding: ( const EdgeInsets.fromLTRB(
                        0,
                        20,
                        0,
                        140,
                      )).add(EdgeInsets.only(top: MediaQuery.paddingOf(context).top)),
                      children: [
                        if (guestMode) ...[
                          const Padding(
                            padding: EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
                            child: Align(alignment: Alignment.centerLeft, child: GuestEventsPill()),
                          ),
                          const SizedBox(height: 12),
                        ],
                        // Sem título (pedido 2026-11-30): o @ em cima à esquerda,
                        // como no Instagram, e as Definições à direita; o sino
                        // só existe em «Meus eventos».
                        Padding(
                          padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
                          child: Row(
                          children: [
                            Expanded(child: _MyHandle(profileId: profile.id)),
                            const SizedBox(width: 10),
                            _RoundIcon(icon: const Icon(Hi.bars3, size: 26, color: AppTheme.ink), tip: 'Definições', onTap: () => showSettingsPanel(context, onRoute: (a) => setState(() => _settingsAnim = a))),
                          ],
                        ),
                        ),
                        const SizedBox(height: 18),
                        Padding(
                          padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
                          child: _MyProfileCard(
                            uploading: _uploadingProfilePhoto,
                            onChangePhoto: _uploadingProfilePhoto ? null : _pickProfilePhoto,
                          ),
                        ),
                        if (guestMode && presenceId != null) ...[
                          const SizedBox(height: 16),
                          Padding(
                            padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
                            child: _PresenceCard(onTap: () => context.push('/guest-presenca/$presenceId')),
                          ),
                        ],
                        // As minhas fotos dos eventos, de ponta a ponta, 3 por
                        // linha (pedido 2026-11-30; os eventos estão em «Meus
                        // eventos»).
                        ProfileEventPhotos(profileId: profile.id, own: true),
                        // Os eventos em que marquei «Interessado» (249).
                        ProfileInterestsSection(profileId: profile.id),
                        _MyFollowing(profileId: profile.id),
                      ],
                    ),
                  ),
                ),
                Positioned(
                  left: 0,
                  right: 0,
                  bottom: 0,
                  child: guestMode
                      ? GuestBottomNav(current: GuestTab.profile, eventId: widget.guestEventId)
                      : const FloatingBottomNav(current: AppTab.home),
                ),
              ],
            ),
    ));
  }
}

/// Modo convidado: a resposta, o menu e a mesa desse evento.
class _PresenceCard extends StatelessWidget {
  final VoidCallback onTap;
  const _PresenceCard({required this.onTap});

  @override
  Widget build(BuildContext context) {
    return SnappyTap(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(AppRadius.lg)),
        child: Row(
          children: [
            CircleAvatar(
              radius: 22,
              backgroundColor: AppTheme.accentTint,
              child: Icon(Hi.userPlus, color: AppTheme.accentOliveDark),
            ),
            const SizedBox(width: 14),
            const Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('A tua presença',
                      style: TextStyle(fontSize: AppFontSize.lg, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                  SizedBox(height: 2),
                  Text('Resposta, acompanhantes e mesa',
                      style: TextStyle(fontSize: AppFontSize.md, color: AppTheme.inkMuted)),
                ],
              ),
            ),
            const Icon(Hi.chevronRight, color: AppTheme.ink),
          ],
        ),
      ),
    );
  }
}

class SupportSummaryCard extends ConsumerWidget {
  const SupportSummaryCard({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final ticketsAsync = ref.watch(coupleSupportTicketsProvider);
    final openCount = ticketsAsync.maybeWhen(
      data: (list) =>
          list.where((t) => t.status != SupportTicketStatus.resolved).length,
      orElse: () => 0,
    );

    // Pedido explícito do utilizador: só mostrar este cartão quando
    // existe mesmo um pedido de suporte em aberto — nunca "Sem
    // pedidos de suporte em aberto".
    if (openCount == 0) return const SizedBox.shrink();

    return SnappyTap(
      onTap: () => context.push('/support'),
      child: Container(
        width: double.infinity,
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          boxShadow: softCard().boxShadow,
          borderRadius: BorderRadius.circular(AppRadius.lg),
        ),
        child: Row(
          children: [
            const Icon(
              Hi.lifebuoy,
              size: 20,
              color: AppTheme.inkMuted,
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Text(
                '$openCount pedido${openCount == 1 ? '' : 's'} de suporte em aberto',
                style: const TextStyle(fontSize: AppFontSize.sm, color: AppTheme.ink),
              ),
            ),
            const Icon(
              Hi.chevronRight,
              size: 18,
              color: AppTheme.inkMuted,
            ),
          ],
        ),
      ),
    );
  }
}

enum _NotificationTab { all, unread, read }

String _relativeTime(DateTime at) {
  final diff = DateTime.now().difference(at);
  if (diff.inMinutes < 1) return 'Agora';
  if (diff.inMinutes < 60) return 'Há ${diff.inMinutes} min';
  if (diff.inHours < 24) return 'Há ${diff.inHours} h';
  if (diff.inDays == 1) return 'Ontem, ${at.hour.toString().padLeft(2, '0')}:${at.minute.toString().padLeft(2, '0')}';
  return '${at.day.toString().padLeft(2, '0')}/${at.month.toString().padLeft(2, '0')}, ${at.hour.toString().padLeft(2, '0')}:${at.minute.toString().padLeft(2, '0')}';
}

/// Centro de notificações real — pedido explícito do utilizador
/// (2026-09-01, com imagem de referência): sheet a subir do fundo
/// ("uma box que aparece"), separadores Todas/Não lidas/Lidas,
/// agrupado em "Novas"/"Anteriores". Liga-se a `notifications` real
/// (039_task_engine.sql) — cada linha nasce quando o motor de tarefas
/// promove uma tarefa a `ACTIVE` (nunca duplica a tarefa em si, só o
/// aviso, ver `task_engine_controller.dart`).
class _NotificationsSheet extends ConsumerStatefulWidget {
  const _NotificationsSheet();

  @override
  ConsumerState<_NotificationsSheet> createState() => _NotificationsSheetState();
}

class _NotificationsSheetState extends ConsumerState<_NotificationsSheet> {
  _NotificationTab _tab = _NotificationTab.all;

  @override
  Widget build(BuildContext context) {
    final notifications = ref.watch(taskEngineControllerProvider.select((s) => s.notifications));
    final unread = notifications.where((n) => !n.read).toList();
    final read = notifications.where((n) => n.read).toList();

    final visible = switch (_tab) {
      _NotificationTab.all => notifications,
      _NotificationTab.unread => unread,
      _NotificationTab.read => read,
    };

    return DraggableScrollableSheet(
      initialChildSize: 0.75,
      minChildSize: 0.4,
      maxChildSize: 0.92,
      expand: false,
      builder: (context, scrollController) {
        return Container(
          decoration: const BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.vertical(top: Radius.circular(AppRadius.xl)),
          ),
          child: SafeArea(
            child: Column(
              children: [
              const SizedBox(height: 10),
              const SizedBox.shrink(),
              Padding(
                padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
                child: Row(
                  children: [
                    Text('Notificações', style: Theme.of(context).textTheme.titleLarge),
                    const Spacer(),
                    SnappyTap(
                      onTap: () => ref.read(taskEngineControllerProvider.notifier).markAllNotificationsRead(),
                      child: const Icon(Hi.checkBadge, color: AppTheme.ink),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 14),
              SingleChildScrollView(
                physics: const BouncingScrollPhysics(),
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 20),
                child: Row(
                  children: [
                    _TabChip(
                      label: 'Todas',
                      count: notifications.length,
                      selected: _tab == _NotificationTab.all,
                      onTap: () => setState(() => _tab = _NotificationTab.all),
                    ),
                    const SizedBox(width: 8),
                    _TabChip(
                      label: 'Não lidas',
                      count: unread.length,
                      selected: _tab == _NotificationTab.unread,
                      onTap: () => setState(() => _tab = _NotificationTab.unread),
                    ),
                    const SizedBox(width: 8),
                    _TabChip(
                      label: 'Lidas',
                      count: read.length,
                      selected: _tab == _NotificationTab.read,
                      onTap: () => setState(() => _tab = _NotificationTab.read),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),
              const PushOptInCard(),
              Expanded(
                child: visible.isEmpty
                    ? const Center(
                        child: Padding(
                          padding: EdgeInsets.all(24),
                          child: InfoNote('Sem notificações por agora.', icon: Hi.bell),
                        ),
                      )
                    : ListView(
                        controller: scrollController,
                        padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
                        children: [
                          if (_tab == _NotificationTab.all) ...[
                            if (unread.isNotEmpty) ...[
                              _SectionLabel('Novas'),
                              for (final n in unread) _NotificationRow(notification: n),
                              const SizedBox(height: 8),
                            ],
                            if (read.isNotEmpty) ...[
                              _SectionLabel('Anteriores'),
                              for (final n in read) _NotificationRow(notification: n),
                            ],
                          ] else
                            for (final n in visible) _NotificationRow(notification: n),
                        ],
                      ),
              ),
            ],
          ),
          ),
        );
      },
    );
  }
}

class _SectionLabel extends StatelessWidget {
  final String label;

  const _SectionLabel(this.label);

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8, top: 8),
      child: Text(
        label,
        style: const TextStyle(
          fontWeight: FontWeight.w700,
          fontSize: AppFontSize.md,
          color: AppTheme.inkMuted,
        ),
      ),
    );
  }
}

class _TabChip extends StatelessWidget {
  final String label;
  final int count;
  final bool selected;
  final VoidCallback onTap;

  const _TabChip({
    required this.label,
    required this.count,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return SnappyTap(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
        decoration: BoxDecoration(
          color: selected ? AppTheme.accentOliveDark : AppTheme.surface,
          borderRadius: BorderRadius.circular(AppRadius.pill),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              label,
              style: TextStyle(
                color: selected ? Colors.white : AppTheme.ink,
                fontWeight: FontWeight.w700,
                fontSize: AppFontSize.sm,
              ),
            ),
            const SizedBox(width: 5),
            Text(
              '$count',
              style: TextStyle(
                color: selected ? Colors.white.withValues(alpha: 0.8) : AppTheme.inkMuted,
                fontWeight: FontWeight.w600,
                fontSize: AppFontSize.sm,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _NotificationRow extends ConsumerWidget {
  final AppNotification notification;

  const _NotificationRow({required this.notification});

  IconData get _icon => switch (notification.type) {
    'new_message' => Hi.chatBubbleOvalLeft,
    'support_reply' => Hi.lifebuoy,
    'new_task' => Hi.starOutline,
    'task_completed' => Hi.checkCircle,
    _ => Hi.bell,
  };

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return SnappyTap(
      onTap: () async {
        if (!notification.read) {
          await ref
              .read(taskEngineControllerProvider.notifier)
              .markNotificationRead(notification.id);
        }
        if (context.mounted) Navigator.of(context).pop();
        if (context.mounted) context.push(notification.link ?? '/tasks');
      },
      child: Padding(
        padding: const EdgeInsets.only(bottom: 18),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: 40,
              height: 40,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: AppTheme.surface,
                shape: BoxShape.circle,
              ),
              child: Icon(_icon, size: 19, color: AppTheme.accentOliveDark),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      if (!notification.read) ...[
                        Container(
                          width: 6,
                          height: 6,
                          decoration: const BoxDecoration(
                            color: AppStatusColors.declined,
                            shape: BoxShape.circle,
                          ),
                        ),
                        const SizedBox(width: 6),
                      ],
                      Text(
                        notification.title,
                        style: const TextStyle(fontWeight: FontWeight.w700, fontSize: AppFontSize.base),
                      ),
                    ],
                  ),
                  if (notification.body != null) ...[
                    const SizedBox(height: 3),
                    Text(
                      notification.body!,
                      style: TextStyle(color: AppTheme.inkMuted, fontSize: AppFontSize.sm),
                    ),
                  ],
                  const SizedBox(height: 4),
                  Text(
                    _relativeTime(notification.createdAt),
                    style: TextStyle(color: AppTheme.inkMuted, fontSize: AppFontSize.xs),
                  ),
                ],
              ),
            ),
            const Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted),
          ],
        ),
      ),
    );
  }
}


class _RoundIcon extends StatelessWidget {
  final Widget icon;
  final String tip;
  final VoidCallback onTap;
  const _RoundIcon({required this.icon, required this.tip, required this.onTap});

  @override
  Widget build(BuildContext context) => Tooltip(
        message: tip,
        child: SnappyTap(
          onTap: onTap,
          child: Container(
            width: 44,
            height: 44,
            alignment: Alignment.center,
            child: icon,
          ),
        ),
      );
}

/// O @ da conta no topo do Perfil (20 negrito, à esquerda).
class _MyHandle extends ConsumerWidget {
  final String profileId;
  const _MyHandle({required this.profileId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final u = ref.watch(publicProfileProvider(profileId)).value?.username?.trim();
    return Text(u == null || u.isEmpty ? '' : '@$u',
        maxLines: 1,
        overflow: TextOverflow.ellipsis,
        style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.ink));
  }
}

/// Cartão do meu perfil (mockup "O meu perfil"): foto (toca para mudar),
/// números, nome, @ · cidade, bio, "Editar perfil" e "Partilhar perfil".
class _MyProfileCard extends ConsumerStatefulWidget {
  final bool uploading;
  final VoidCallback? onChangePhoto;
  const _MyProfileCard({required this.uploading, required this.onChangePhoto});

  @override
  ConsumerState<_MyProfileCard> createState() => _MyProfileCardState();
}

/// O meu Perfil (mockup 2026-11-30): a foto 76 com o nome 20 e a bio (sem a
/// localização), os números numa linha, «Editar perfil» + «Partilhar
/// perfil» 40 e, ao lado, o botão quadrado das sugestões, que mostra ou
/// esconde «Sugestões para ti» (pessoas e parceiros, migração 248).
class _MyProfileCardState extends ConsumerState<_MyProfileCard> {
  bool _suggestions = true;

  @override
  Widget build(BuildContext context) {
    final profile = ref.watch(authControllerProvider.select((s) => s.profile));
    if (profile == null) return const SizedBox.shrink();
    final pub = ref.watch(publicProfileProvider(profile.id)).value;
    final name = profile.fullName?.trim().isNotEmpty == true ? profile.fullName! : (pub?.name ?? '');
    final bio = pub?.bio?.trim();
    final suggestions = ref.watch(followSuggestionsProvider).value ?? const <FollowSuggestion>[];
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      Row(children: [
        Semantics(
          button: true,
          label: 'Mudar foto de perfil',
          child: GestureDetector(
            onTap: widget.onChangePhoto,
            child: Stack(children: [
              V2Avatar(name, size: 76, imageUrl: profile.avatarUrl, flat: true),
              if (widget.uploading)
                const Positioned.fill(
                  child: Center(child: SizedBox(width: 24, height: 24, child: CircularProgressIndicator(strokeWidth: 2.5))),
                ),
            ]),
          ),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(name,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontSize: 20, height: 1.2, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            if (bio != null && bio.isNotEmpty)
              Padding(
                padding: const EdgeInsets.only(top: 2),
                child: Text(bio, maxLines: 3, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 14, color: AppTheme.inkMuted)),
              ),
          ]),
        ),
      ]),
      const SizedBox(height: 16),
      ProfileStatsLine(
          mutual: ref.watch(myFollowerFacesProvider).value ?? const [],
          followers: pub?.followers ?? 0,
          following: pub?.following ?? 0,
          events: pub?.events ?? 0),
      // Caixa de destaque do Perfil (pedido 2026-12-14, mockup «boxes2», D):
      // a percentagem do perfil e o que falta; a 100 % não aparece.
      if (pub != null) ...() {
        final missing = <(String, VoidCallback?)>[
          if (profile.avatarUrl == null || profile.avatarUrl!.isEmpty) ('a foto', widget.onChangePhoto),
          if (pub.username == null || pub.username!.trim().isEmpty) ('o @', () => showEditProfileSheet(context, ref, pub)),
          if (bio == null || bio.isEmpty) ('a bio', () => showEditProfileSheet(context, ref, pub)),
        ];
        if (missing.isEmpty) return const <Widget>[];
        final pct = ((3 - missing.length + 1) / 4 * 100).round();
        return <Widget>[
          const SizedBox(height: 16),
          HeroInfoCard(
            big: '$pct',
            small: '%',
            title: 'Falta ${missing.first.$1} no teu perfil',
            cta: 'Completar',
            reaction: Estrela.contente,
            onTap: () => missing.first.$2?.call(),
          ),
        ];
      }(),
      const SizedBox(height: 16),
      Row(children: [
        Expanded(
          child: ProfileButton('Editar perfil', height: 40, dark: true, onTap: pub == null ? null : () => showEditProfileSheet(context, ref, pub)),
        ),
        const SizedBox(width: 8),
        Expanded(
          child: ProfileButton('Partilhar perfil', height: 40, onTap: () async {
            final link = publicLink('/u/${profile.id}');
            try {
              await SharePlus.instance.share(ShareParams(text: '$name na À Nossa!: $link', subject: name));
            } catch (_) {
              await Clipboard.setData(ClipboardData(text: link));
              if (context.mounted) {
                ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Link copiado.')));
              }
            }
          }),
        ),
        if (suggestions.isNotEmpty) ...[
          const SizedBox(width: 8),
          SnappyTap(
            onTap: () => setState(() => _suggestions = !_suggestions),
            semanticLabel: _suggestions ? 'Esconder sugestões' : 'Ver sugestões',
            child: Container(
              width: 40,
              height: 40,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: _suggestions ? AppTheme.ink : AppTheme.inset,
                borderRadius: BorderRadius.circular(6),
              ),
              child: Icon(Hi.userPlus, size: 20, color: _suggestions ? Colors.white : AppTheme.ink),
            ),
          ),
        ],
      ]),
      if (_suggestions && suggestions.isNotEmpty) _Suggestions(items: suggestions),
    ]);
  }
}

/// «Sugestões para ti»: cartões 132 a deslizar (foto redonda 64, nome 14,
/// porquê 12 e «Seguir» preto 32).
class _Suggestions extends ConsumerStatefulWidget {
  final List<FollowSuggestion> items;
  const _Suggestions({required this.items});

  @override
  ConsumerState<_Suggestions> createState() => _SuggestionsState();
}

class _SuggestionsState extends ConsumerState<_Suggestions> {
  final _followed = <String>{};

  Future<void> _follow(FollowSuggestion s) async {
    final on = !_followed.contains(s.id);
    setState(() => on ? _followed.add(s.id) : _followed.remove(s.id));
    try {
      if (s.partner) {
        await followPartner(s.id, on);
      } else {
        await followPerson(s.id, on);
      }
    } catch (_) {
      if (mounted) setState(() => on ? _followed.remove(s.id) : _followed.add(s.id));
    }
  }

  /// «Ver todas»: as sugestões numa lista (foto 44, nome 16, porquê 13 e
  /// «Seguir» 36).
  void _all() => showIslandSheet<void>(
        context: context,
        isScrollControlled: true,
        builder: (_) => StatefulBuilder(
          builder: (context, setSheet) => SafeArea(
            top: false,
            child: ConstrainedBox(
              constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * 0.8),
              child: ListView(shrinkWrap: true, padding: const EdgeInsets.fromLTRB(20, 4, 20, 20), children: [
                const Text('Sugestões para ti', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                const SizedBox(height: 12),
                for (final s in widget.items)
                  Padding(
                    padding: const EdgeInsets.symmetric(vertical: 8),
                    child: Row(children: [
                      Expanded(
                        child: SnappyTap(
                          onTap: () {
                            Navigator.of(context).pop();
                            this.context.push(s.partner ? '/parceiro/${s.id}' : '/u/${s.id}');
                          },
                          child: Row(children: [
                            V2Avatar(s.name, size: 44, imageUrl: s.avatarUrl, flat: true),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                                Text(s.name,
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                                Text(s.reason,
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                              ]),
                            ),
                          ]),
                        ),
                      ),
                      const SizedBox(width: 8),
                      FrameButton36(_followed.contains(s.id) ? 'A seguir' : 'Seguir',
                          outlined: _followed.contains(s.id), onTap: () async {
                        await _follow(s);
                        setSheet(() {});
                      }),
                    ]),
                  ),
              ]),
            ),
          ),
        ),
      );

  @override
  Widget build(BuildContext context) => Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        const SizedBox(height: 20),
        Row(children: [
          const Expanded(
            child: Text('Sugestões para ti', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          ),
          SnappyTap(
            onTap: _all,
            semanticLabel: 'Ver todas as sugestões',
            child: const Padding(
              padding: EdgeInsets.symmetric(vertical: 4),
              child: Text('Ver todas', style: TextStyle(fontSize: 14, color: AppTheme.inkMuted)),
            ),
          ),
        ]),
        const SizedBox(height: 10),
        SizedBox(
          height: 186,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            physics: const BouncingScrollPhysics(),
            clipBehavior: Clip.none,
            itemCount: widget.items.length,
            separatorBuilder: (_, _) => const SizedBox(width: 8),
            itemBuilder: (context, i) {
              final s = widget.items[i];
              final on = _followed.contains(s.id);
              return SnappyTap(
                onTap: () => context.push(s.partner ? '/parceiro/${s.id}' : '/u/${s.id}'),
                child: Container(
                  width: 132,
                  padding: const EdgeInsets.fromLTRB(10, 14, 10, 10),
                  decoration: BoxDecoration(border: Border.all(color: AppTheme.line), borderRadius: BorderRadius.circular(6)),
                  child: Column(children: [
                    V2Avatar(s.name, size: 64, imageUrl: s.avatarUrl, flat: true),
                    const SizedBox(height: 8),
                    Text(s.name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                    Text(s.reason,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 12, color: AppTheme.inkMuted)),
                    const Spacer(),
                    SnappyTap(
                      onTap: () => _follow(s),
                      child: Container(
                        height: 32,
                        alignment: Alignment.center,
                        decoration: ShapeDecoration(
                    color: on ? Colors.white : AppTheme.action,
                    shape: RoundedSuperellipseBorder(
                      borderRadius: BorderRadius.circular(AppRadius.button),
                      side: on ? const BorderSide(color: AppTheme.ink, width: 1.5) : BorderSide.none,
                    ),
                  ),
                        child: Text(on ? 'A seguir' : 'Seguir',
                            style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: on ? AppTheme.ink : Colors.white)),
                      ),
                    ),
                  ]),
                ),
              );
            },
          ),
        ),
      ]);
}

class _MyFollowing extends ConsumerWidget {
  final String profileId;
  const _MyFollowing({required this.profileId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final pub = ref.watch(publicProfileProvider(profileId)).value;
    if (pub == null) return const SizedBox.shrink();
    return FollowingSection(profileId: profileId, people: pub.followingPeople, partners: pub.followingPartners);
  }
}
