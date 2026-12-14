import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/auth_controller.dart';
import '../../core/models/models.dart';
import '../../core/theme/app_theme.dart';
import 'v2_kit.dart';
import 'page_kit.dart';
import 'package:copo_dagua_app/shared/widgets/press_scale.dart';

/// «Quem organiza» no Início do convidado (2026-11-15: "um botão ver
/// perfil para os organizadores o seguirem, e vice-versa"): cada
/// organizador com «Ver perfil», que abre o perfil público para seguir.
class GuestOrganizersCard extends ConsumerWidget {
  final List<EventOrganizerRef> organizers;
  const GuestOrganizersCard({super.key, required this.organizers});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final me = ref.watch(authControllerProvider.select((s) => s.profile?.id));
    final shown = organizers.where((o) => o.id != me).toList();
    if (shown.isEmpty) return const SizedBox.shrink();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // Painel do convidado (2026-11-21): «Anfitriões», sem caixa, com a
        // linha antes do bloco.
        const KitCaps('Anfitriões'),
        Container(
          padding: const EdgeInsets.symmetric(vertical: 4),
          child: Column(
            children: [
              for (final (i, o) in shown.indexed) ...[
                if (i > 0) const Divider(height: 1, thickness: 1, color: AppTheme.line),
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 10),
                  child: Row(
                    children: [
                      V2Avatar(o.name, size: 44),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(o.name,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                            const Text('Organizador', style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      RowPillButton(label: 'Ver perfil', onTap: () => context.push('/u/${o.id}')),
                    ],
                  ),
                ),
              ],
            ],
          ),
        ),
      ],
    );
  }
}

/// Botão preto das linhas de lista: pílula 36, texto 13 negrito
/// (DESIGN.md §2 — «Ver evento», «Ver perfil»).
class RowPillButton extends StatelessWidget {
  final String label;
  final VoidCallback? onTap;
  final bool secondary;
  const RowPillButton({super.key, required this.label, this.onTap, this.secondary = false});

  @override
  Widget build(BuildContext context) {
    const text = TextStyle(fontFamily: AppTheme.fontFamily, fontFamilyFallback: AppTheme.fontFamilyFallback, fontSize: 13, fontWeight: FontWeight.w700);
    const pad = EdgeInsets.symmetric(horizontal: 16);
    if (secondary) {
      return PressScale(child: OutlinedButton(
        onPressed: onTap,
        style: OutlinedButton.styleFrom(
          backgroundColor: Colors.white,
          foregroundColor: AppTheme.ink,
          minimumSize: const Size(0, 36),
          padding: pad,
          shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
          side: const BorderSide(color: AppTheme.ink, width: 1.5),
          textStyle: text,
          tapTargetSize: MaterialTapTargetSize.shrinkWrap,
        ),
        child: Text(label),
      ));
    }
    return PressScale(child: FilledButton(
      onPressed: onTap,
      style: FilledButton.styleFrom(
        backgroundColor: AppTheme.action,
        foregroundColor: Colors.white,
        minimumSize: const Size(0, 36),
        padding: pad,
        shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
        textStyle: text,
        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
      ),
      child: Text(label),
    ));
  }
}
