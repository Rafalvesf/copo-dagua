import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/auth/auth_controller.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/motion.dart' show reduceMotion;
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
                const Text('Definições', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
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

/// Definições num painel que entra da direita e ocupa 80 % da largura
/// (pedido 2026-11-30); a página por trás fica mais escura. Fecha ao tocar
/// fora ou a puxar para a direita.
Future<void> showSettingsPanel(BuildContext context) {
  final still = reduceMotion(context);
  return Navigator.of(context).push(PageRouteBuilder<void>(
    opaque: false,
    barrierDismissible: true,
    barrierLabel: 'Fechar definições',
    barrierColor: const Color(0x8C171713),
    transitionDuration: still ? Duration.zero : const Duration(milliseconds: 300),
    reverseTransitionDuration: still ? Duration.zero : const Duration(milliseconds: 180),
    pageBuilder: (context, _, _) => const _SettingsPanel(),
    transitionsBuilder: (context, anim, _, child) => SlideTransition(
      position: Tween(begin: const Offset(1, 0), end: Offset.zero)
          .animate(CurvedAnimation(parent: anim, curve: Curves.easeOutCubic, reverseCurve: Curves.easeInCubic)),
      child: child,
    ),
  ));
}

class _SettingsPanel extends StatelessWidget {
  const _SettingsPanel();

  @override
  Widget build(BuildContext context) {
    final w = MediaQuery.sizeOf(context).width;
    return Align(
      alignment: Alignment.centerRight,
      child: GestureDetector(
        onHorizontalDragEnd: (d) {
          if ((d.primaryVelocity ?? 0) > 300) Navigator.of(context).maybePop();
        },
        child: Container(
          width: w * 0.8,
          height: double.infinity,
          decoration: const ShapeDecoration(
            color: Colors.white,
            shape: RoundedSuperellipseBorder(
              borderRadius: BorderRadius.horizontal(left: Radius.circular(35)),
            ),
            shadows: [BoxShadow(color: Color(0x1F171713), blurRadius: 24, offset: Offset(0, 8))],
          ),
          clipBehavior: Clip.antiAlias,
          child: const Material(type: MaterialType.transparency, child: AccountSettingsScreen(panel: true)),
        ),
      ),
    );
  }
}
