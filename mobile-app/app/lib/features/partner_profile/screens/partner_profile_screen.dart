import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:share_plus/share_plus.dart';
import '../../../shared/public_link.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:image_picker/image_picker.dart';
import '../../../core/partner_app/partner_app_providers.dart';
import '../../../core/partners/partner_providers.dart' show myPartnerPageProvider;
import '../../partners/screens/partner_detail_screen.dart' show PartnerDetailScreen;

import '../../../core/auth/auth_controller.dart';
import '../../../core/models/models.dart';
import '../../../core/partner_profile/partner_profile_controller.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/partner_bottom_nav.dart';
import '../../../shared/widgets/partner_notification_bell.dart';
import '../../../shared/widgets/v2_kit.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../core/social/social.dart';
import '../../profile/profile_widgets.dart';
import '../../../core/profile/username.dart' show myUsernameProvider;
import '../../../core/partners/partner_achievements.dart';
import '../../../shared/widgets/partner_achievements.dart';
import '../../../shared/widgets/section_frame.dart' show TabEmptyState;
import '../../../shared/widgets/app_progress.dart';
import '../../../core/partner_profile/partner_completion.dart';
import '../../partner_home/widgets/partner_profile_progress.dart' show partnerHomeSteps;
import '../../partner_onboarding/screens/partner_setup_steps.dart' show PartnerSetupTarget;

String _stepRoute(PartnerSetupTarget t) => switch (t) {
      PartnerSetupTarget.businessInfo => '/partner-business-info',
      PartnerSetupTarget.profile => '/partner-business-info',
      PartnerSetupTarget.portfolio => '/partner-portfolio',
      PartnerSetupTarget.pricing => '/partner-pricing',
      PartnerSetupTarget.payout => '/partner-payments/setup',
      PartnerSetupTarget.hours => '/partner-hours',
      PartnerSetupTarget.location => '/partner-location',
    };

class PartnerProfileScreen extends ConsumerStatefulWidget {
  const PartnerProfileScreen({super.key});

  @override
  ConsumerState<PartnerProfileScreen> createState() => _PartnerProfileScreenState();
}

class _PartnerProfileScreenState extends ConsumerState<PartnerProfileScreen> {
  @override
  void initState() {
    super.initState();
    // Pedido explícito do utilizador: "o pedido de alterações no
    // dashboard/crm não está a refletir as mensagens na app do
    // cliente" — o `status`/`rejection_reason` só viviam na cache local
    // do `Profile`, preenchida uma vez no login; uma ação do admin
    // (`request_changes_from_partner`, `024_partner_changes_required.sql`)
    // feita depois disso nunca chegava ao ecrã sem sair e voltar a
    // entrar. Relê o estado real sempre que este ecrã é aberto, mesmo
    // padrão de `refreshReviewStatus()` já usado depois de cada escrita
    // do próprio parceiro (`partner_profile_controller.dart`).
    Future.microtask(
      () => ref.read(partnerProfileControllerProvider.notifier).refreshReviewStatus().catchError((_) {}),
    );
  }

  @override
  Widget build(BuildContext context) {
    final profile = ref.watch(authControllerProvider).profile;
    final completion = ref.watch(partnerCompletionProvider).value;
    final published = completion?.published ?? profile?.partnerProfileStatus == 'published';

    // Perfil publicado (mockup «06 Perfil», 2026-12-20): a mesma página que
    // os organizadores veem, com Editar / Partilhar, o sino e as Definições;
    // sem «O teu link e QR» nem «Modo Pro» (pedido 2026-12-20). Antes de
    // publicado, o perfil por completar (mockup «00 Perfil»).
    final mine = profile == null ? null : ref.watch(myPartnerPageProvider(profile.id)).value;
    if (profile != null && mine != null && published) {
      final name = (profile.businessName?.isEmpty ?? true) ? (profile.fullName ?? '') : profile.businessName!;
      return Stack(children: [
        PartnerDetailScreen(
          partner: mine,
          ownerView: true,
          ownerButtons: Row(children: [
            Expanded(child: ProfileButton('Editar perfil', dark: true, height: 40, onTap: () => showPartnerEditProfileSheet(context))),
            const SizedBox(width: 8),
            Expanded(child: ProfileButton('Partilhar perfil', height: 40, onTap: () => sharePartnerProfile(context, profile.id, name))),
          ]),
          ownerActions: [
            const PartnerNotificationBell(round: true),
            V2RoundButton(icon: Hi.cog6Tooth, tooltip: 'Definições', onPhoto: true, onTap: () => context.push('/settings')),
          ],
        ),
        const Positioned(left: 0, right: 0, bottom: 0, child: PartnerBottomNav(current: PartnerTab.profile)),
      ]);
    }
    if (profile != null && completion != null && !published) {
      return _IncompleteProfile(profile: profile, completion: completion, coverUrl: mine?.imageUrl);
    }

    return GradientScaffold(
      background: AppBackground.cream,
      body: Stack(
        children: [
          ListView(
            padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 20, AppTheme.screenMargin, 140).add(EdgeInsets.only(top: MediaQuery.paddingOf(context).top)),
            children: [
              Row(children: [
                const Spacer(),
                const PartnerNotificationBell(round: true),
                V2RoundButton(icon: Hi.cog6Tooth, tooltip: 'Definições', onTap: () => context.push('/settings')),
              ]),
              const SizedBox(height: 18),
              _BusinessHeader(profile: profile),
            ],
          ),
          const Positioned(left: 0, right: 0, bottom: 0, child: PartnerBottomNav(current: PartnerTab.profile)),
        ],
      ),
    );
  }
}

/// Perfil por completar (mockup «00 Perfil, por completar», 2026-12-20): a
/// capa, o logótipo e o nome, o cartão da percentagem com «Completar»,
/// «Editar perfil» + «Partilhar perfil» (apagado até a equipa verificar), o
/// vazio dos menus e os passos.
class _IncompleteProfile extends ConsumerWidget {
  final Profile profile;
  final PartnerCompletion completion;
  final String? coverUrl;
  const _IncompleteProfile({required this.profile, required this.completion, required this.coverUrl});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final c = completion;
    final steps = partnerHomeSteps(c);
    final done = steps.where((s) => s.done).length;
    final pct = steps.isEmpty ? 0 : (done / steps.length * 100).round();
    final missing = [for (final s in steps) if (!s.done) s.title.toLowerCase()];
    final name = (profile.businessName?.isEmpty ?? true) ? (profile.fullName ?? '') : profile.businessName!;
    final handle = ref.watch(myUsernameProvider).value?.username;
    final meta = [
      if (handle != null && handle.isNotEmpty) '@$handle',
      if (c.categories.isNotEmpty) c.categories.first,
      if (c.city.isNotEmpty) c.city,
    ].join(', ');
    final logo = profile.logoUrl ?? profile.avatarUrl;
    String list(List<String> xs) => xs.length <= 1 ? xs.join() : '${xs.sublist(0, xs.length - 1).join(', ')} e ${xs.last}';
    void complete() => context.go('/partner-home');

    return GradientScaffold(
      background: AppBackground.cream,
      body: Stack(children: [
        ListView(
          padding: const EdgeInsets.only(bottom: 140),
          children: [
            SizedBox(
              height: 200 + MediaQuery.paddingOf(context).top,
              child: Stack(fit: StackFit.expand, children: [
                if (coverUrl != null && coverUrl!.isNotEmpty)
                  Image.network(coverUrl!, fit: BoxFit.cover, errorBuilder: (a, b, d) => const ColoredBox(color: Color(0xFFE6E6E6)))
                else
                  const ColoredBox(
                    color: Color(0xFFE6E6E6),
                    child: Center(child: Text('Sem foto de capa', style: TextStyle(fontSize: 13, color: AppTheme.inkMuted))),
                  ),
                Positioned(
                  top: MediaQuery.paddingOf(context).top + 8,
                  right: 12,
                  child: Row(children: [
                    const PartnerNotificationBell(round: true),
                    V2RoundButton(icon: Hi.cog6Tooth, tooltip: 'Definições', onPhoto: coverUrl != null, onTap: () => context.push('/settings')),
                  ]),
                ),
              ]),
            ),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
              child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                const SizedBox(height: 16),
                Row(children: [
                  ClipRRect(
                    borderRadius: BorderRadius.circular(22),
                    child: SizedBox(
                      width: 76,
                      height: 76,
                      child: logo == null || logo.isEmpty
                          ? ColoredBox(
                              color: AppTheme.ink,
                              child: Center(
                                child: Text(V2Avatar.initials(name.isEmpty ? '?' : name),
                                    style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w700, color: Colors.white)),
                              ),
                            )
                          : Image.network(logo, fit: BoxFit.cover, errorBuilder: (a, b, d) => const ColoredBox(color: AppTheme.inset)),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text(name, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                      if (meta.isNotEmpty) Text(meta, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                    ]),
                  ),
                ]),
                const SizedBox(height: 20),
                SnappyTap(
                  onTap: complete,
                  child: Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: AppTheme.green50,
                      borderRadius: BorderRadius.circular(6),
                      border: Border.all(color: AppTheme.green100),
                    ),
                    child: Row(children: [
                      Container(
                        width: 72,
                        height: 72,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(6)),
                        child: Text('$pct %',
                            style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w700, color: Colors.white, fontFeatures: [FontFeature.tabularFigures()])),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text(c.inReview ? 'A equipa está a ver o teu perfil' : 'Ainda não apareces aos clientes',
                              style: const TextStyle(fontSize: 19, height: 1.2, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                          const SizedBox(height: 4),
                          Text(
                            c.inReview
                                ? 'Responde em 24 h.'
                                : missing.isEmpty
                                    ? 'Está tudo. Já podes pedir a verificação.'
                                    : 'Falta ${list(missing)}.',
                            style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted),
                          ),
                          const SizedBox(height: 8),
                          AppProgressBar(value: pct / 100, height: 8),
                          if (!c.inReview) ...[
                            const SizedBox(height: 12),
                            Container(
                              height: 40,
                              padding: const EdgeInsets.symmetric(horizontal: 16),
                              alignment: Alignment.center,
                              decoration: const ShapeDecoration(
                                color: AppTheme.action,
                                shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
                              ),
                              child: const Text('Completar', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Colors.white)),
                            ),
                          ],
                        ]),
                      ),
                    ]),
                  ),
                ),
                const SizedBox(height: 16),
                Row(children: [
                  Expanded(child: ProfileButton('Editar perfil', height: 40, onTap: () => showPartnerEditProfileSheet(context))),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Opacity(
                      opacity: 0.45,
                      child: ProfileButton('Partilhar perfil', height: 40, onTap: null),
                    ),
                  ),
                ]),
                const SizedBox(height: 8),
                const Text('Partilhas o perfil depois de a equipa o verificar.',
                    textAlign: TextAlign.center, style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                if (!c.pricing) ...[
                  const SizedBox(height: 28),
                  const Divider(height: 1, thickness: 1, color: AppTheme.line),
                  TabEmptyState(
                    title: 'Ainda sem menus nem preços',
                    text: 'Junta os menus ou produtos, ou diz que trabalhas por orçamento e o valor mediano por pessoa ou por peça.',
                    action: SnappyTap(
                      onTap: () => context.push('/partner-pricing'),
                      child: Container(
                        height: 32,
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        alignment: Alignment.center,
                        decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(6)),
                        child: const Text('Juntar o que ofereces', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Colors.white)),
                      ),
                    ),
                  ),
                ],
                const Divider(height: 1, thickness: 1, color: AppTheme.line),
                for (var i = 0; i < steps.length; i++)
                  Container(
                    padding: const EdgeInsets.symmetric(vertical: 12),
                    decoration: BoxDecoration(border: i == steps.length - 1 ? null : const Border(bottom: BorderSide(color: AppTheme.line))),
                    child: Row(children: [
                      Container(
                        width: 22,
                        height: 22,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          color: steps[i].done ? AppTheme.action : null,
                          shape: BoxShape.circle,
                          border: steps[i].done ? null : Border.all(color: AppTheme.sectionLine, width: 2),
                        ),
                        child: steps[i].done ? const Icon(Hi.check, size: 13, color: Colors.white) : null,
                      ),
                      const SizedBox(width: 12),
                      Expanded(child: Text(steps[i].title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink))),
                      if (!steps[i].done)
                        SnappyTap(
                          onTap: () => context.push(_stepRoute(steps[i].target)),
                          child: Container(
                            height: 32,
                            padding: const EdgeInsets.symmetric(horizontal: 12),
                            alignment: Alignment.center,
                            decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(6)),
                            child: Text(steps[i].action, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Colors.white)),
                          ),
                        ),
                    ]),
                  ),
              ]),
            ),
          ],
        ),
        const Positioned(left: 0, right: 0, bottom: 0, child: PartnerBottomNav(current: PartnerTab.profile)),
      ]),
    );
  }
}

class _BusinessHeader extends ConsumerStatefulWidget {
  final Profile? profile;

  const _BusinessHeader({required this.profile});

  @override
  ConsumerState<_BusinessHeader> createState() => _BusinessHeaderState();
}

class _BusinessHeaderState extends ConsumerState<_BusinessHeader> {
  bool _uploading = false;

  /// Foto de perfil do parceiro (pedido do utilizador, 2026-10-20): fica
  /// como logótipo do negócio (o que os organizadores veem) e como foto da
  /// conta (comentários, publicações, chat).
  Future<void> _pickPhoto() async {
    final file = await ImagePicker().pickImage(source: ImageSource.gallery);
    if (file == null || !mounted) return;
    setState(() => _uploading = true);
    try {
      await ref.read(partnerProfileControllerProvider.notifier).uploadLogo(file);
      await ref.read(authControllerProvider.notifier).uploadAvatarPhoto(file);
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível carregar a foto.')));
      }
    } finally {
      if (mounted) setState(() => _uploading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final p = widget.profile;
    if (p == null) return const SizedBox.shrink();
    final name = (p.businessName?.isEmpty ?? true) ? (p.fullName ?? '') : p.businessName!;
    // O @ do parceiro, como nos perfis dos organizadores (2026-11-22).
    final handle = ref.watch(myUsernameProvider).value?.username;
    final meta = [
      if (handle != null && handle.isNotEmpty) '@$handle',
      if (p.category != null) p.category!.label,
      if (p.location != null && p.location!.isNotEmpty) p.location!,
    ].join(', ');
    final stats = ref.watch(partnerPublicStatsProvider(p.id)).value;
    final follow = ref.watch(partnerFollowInfoProvider(p.id)).value;
    final pub = ref.watch(publicProfileProvider(p.id)).value;
    final achievements = ref.watch(partnerAchievementsProvider(p.id));
    return ProfileCard_Users(
      // Conquistas por cima do cartão (mockup «Perfil do parceiro ·
      // conquistas», 2026-11-22); sem conquistas, nada.
      top: achievements.isEmpty
          ? null
          : Padding(
              padding: const EdgeInsets.only(bottom: 14),
              child: Align(
                alignment: Alignment.centerLeft,
                child: AchievementsCorner(partnerId: p.id, partnerName: name, background: Colors.white),
              ),
            ),
      // Visto verde de verificado: perfil aprovado (publicado).
      nameBadge: p.partnerProfileStatus == 'published'
          ? Padding(
              padding: const EdgeInsets.only(left: 6),
              child: Icon(Hi.checkBadge, size: 18, color: AppTheme.accentOliveDark, semanticLabel: 'Verificado'),
            )
          : null,
      avatar: Semantics(
        button: true,
        label: 'Mudar foto de perfil',
        child: GestureDetector(
          onTap: _uploading ? null : _pickPhoto,
          child: Stack(children: [
            V2Avatar(name, size: 76, imageUrl: p.logoUrl ?? p.avatarUrl, flat: true),
            if (_uploading)
              const Positioned.fill(
                child: Center(child: SizedBox(width: 24, height: 24, child: CircularProgressIndicator(strokeWidth: 2.5))),
              ),
          ]),
        ),
      ),
      name: name,
      handleLine: meta,
      bio: p.businessDescription,
      // Mockup "Parceiro · o meu perfil" (2026-11-12).
      labels: const ['Eventos', 'Seguidores', 'A seguir'],
      events: stats?.eventsDone ?? 0,
      followers: stats?.followers ?? follow?.followers ?? 0,
      following: pub?.following ?? 0,
      buttons: [
        ProfileButton('Editar perfil', onTap: () => showPartnerEditProfileSheet(context)),
        ProfileButton('Partilhar perfil', dark: true, onTap: () => sharePartnerProfile(context, p.id, name)),
      ],
    );
  }
}


/// Link da página pública do parceiro (`/parceiro/:id`).
String partnerPublicLink(String partnerId) => publicLink('/parceiro/$partnerId');

Future<void> sharePartnerProfile(BuildContext context, String partnerId, String name) async {
  final link = partnerPublicLink(partnerId);
  try {
    await SharePlus.instance.share(ShareParams(text: '$name na À Nossa!: $link', subject: name));
  } catch (_) {
    await Clipboard.setData(ClipboardData(text: link));
    if (context.mounted) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Link copiado.')));
    }
  }
}
