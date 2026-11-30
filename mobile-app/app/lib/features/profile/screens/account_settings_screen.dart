import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/auth/auth_controller.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/motion.dart' show reduceMotion;
import '../../../shared/hero_icons.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../core/models/models.dart';
import '../../../core/social/social.dart';
import '../../../core/event/event_controller.dart';
import '../../home/screens/home_feed_screen.dart' show SupportSummaryCard;
import '../../settings/screens/settings_screen.dart'
    show CoupleAccountSections, GuestAccountSections, SettingsGroup, SettingsPanelScope, SettingsRow, SettingsScaffold, SettingsSectionTitle, SettingsSignOutText;

/// Definições num botão (mockup "Definições (botão)", 2026-11-12):
/// Organização, Perfil ("Quem vê o meu perfil") e Conta, no estilo do
/// mockup — igual às Definições do parceiro.
class AccountSettingsScreen extends ConsumerWidget {
  /// No painel lateral do Perfil (pedido 2026-11-30): só o conteúdo, sem a
  /// página por trás nem a seta de voltar.
  final bool panel;
  const AccountSettingsScreen({super.key, this.panel = false});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(authControllerProvider.select((s) => s.profile));
    final organizer = profile?.role == UserRole.couple;
    final me = profile?.id;
    final pub = me == null ? null : ref.watch(publicProfileProvider(me)).value;
    final perfil = pub == null
        ? const <Widget>[]
        : <Widget>[
            const SettingsSectionTitle('Perfil'),
            SettingsGroup(children: [
              SettingsRow(
                label: 'Quem vê o meu perfil',
                value: pub.isPublic ? 'Toda a gente' : 'Só quem me segue',
                onTap: () async {
                  try {
                    await setProfilePublic(!pub.isPublic);
                    ref.invalidate(publicProfileProvider(pub.id));
                  } catch (_) {}
                },
              ),
            ]),
          ];
    final hasEvent = organizer && ref.watch(eventControllerProvider).event != null;
    final children = <Widget>[
      const SupportSummaryCard(),
      if (hasEvent) CoupleAccountSections(afterOrganization: perfil, signOut: !panel) else ...[
        ...perfil,
        GuestAccountSections(signOut: !panel),
      ],
    ];
    if (panel) {
      // Só o nome e a seta em cada linha; «Terminar sessão» em texto
      // cinzento fixo no fundo (pedido 2026-11-30).
      return SettingsPanelScope(
        child: Column(children: [
          Expanded(
            child: ListView(
              padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, MediaQuery.paddingOf(context).top + 20, AppTheme.screenMargin, 20),
              children: [
                Row(children: [
                  SnappyTap(
                    onTap: () => Navigator.of(context).maybePop(),
                    child: Container(
                      width: 44,
                      height: 44,
                      alignment: Alignment.center,
                      decoration: const BoxDecoration(color: AppTheme.ink, shape: BoxShape.circle),
                      child: const Icon(Hi.chevronLeft, size: 20, color: Colors.white),
                    ),
                  ),
                  const SizedBox(width: 10),
                  const Text('Definições', style: TextStyle(fontSize: 28, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                ]),
                const SizedBox(height: 6),
                ...children,
              ],
            ),
          ),
          Padding(
            padding: EdgeInsets.only(bottom: MediaQuery.paddingOf(context).bottom + 12),
            child: const SettingsSignOutText(),
          ),
        ]),
      );
    }
    return SettingsScaffold(title: 'Definições', children: children);
  }
}

/// Definições do Perfil (pedido 2026-11-30): a página entra da direita e
/// empurra o Perfil para fora, de forma gradual (o Perfil escurece enquanto
/// sai). [onRoute] recebe a animação, para o Perfil se deslocar com ela.
/// Fecha com a seta ou a puxar para a direita.
Future<void> showSettingsPanel(BuildContext context, {ValueChanged<Animation<double>>? onRoute}) {
  final still = reduceMotion(context);
  final route = PageRouteBuilder<void>(
    opaque: false,
    transitionDuration: still ? Duration.zero : const Duration(milliseconds: 520),
    reverseTransitionDuration: still ? Duration.zero : const Duration(milliseconds: 420),
    pageBuilder: (context, _, _) => const _SettingsPanel(),
    transitionsBuilder: (context, anim, _, child) => SlideTransition(
      position: Tween(begin: const Offset(1, 0), end: Offset.zero)
          .animate(CurvedAnimation(parent: anim, curve: Curves.easeInOutCubic)),
      child: child,
    ),
  );
  final nav = Navigator.of(context);
  final f = nav.push(route);
  if (route.animation != null) onRoute?.call(route.animation!);
  return f;
}

/// O Perfil a sair para a esquerda enquanto as Definições entram.
class SettingsPushOut extends StatelessWidget {
  final Animation<double>? animation;
  final Widget child;
  const SettingsPushOut({super.key, required this.animation, required this.child});

  @override
  Widget build(BuildContext context) {
    final a = animation;
    if (a == null) return child;
    final curved = CurvedAnimation(parent: a, curve: Curves.easeInOutCubic);
    return AnimatedBuilder(
      animation: curved,
      child: child,
      builder: (context, child) {
        final t = curved.value;
        if (t == 0) return child!;
        return FractionalTranslation(
          translation: Offset(-t, 0),
          child: Stack(children: [
            child!,
            Positioned.fill(child: IgnorePointer(child: ColoredBox(color: Color.fromRGBO(23, 23, 19, 0.35 * t)))),
          ]),
        );
      },
    );
  }
}

class _SettingsPanel extends StatelessWidget {
  const _SettingsPanel();

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onHorizontalDragEnd: (d) {
        if ((d.primaryVelocity ?? 0) > 300) Navigator.of(context).maybePop();
      },
      child: const ColoredBox(
        color: Colors.white,
        child: Material(type: MaterialType.transparency, child: AccountSettingsScreen(panel: true)),
      ),
    );
  }
}
