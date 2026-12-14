import 'package:flutter/material.dart';

import '../../core/theme/app_theme.dart';
import '../hero_icons.dart';
import 'alert_outline.dart';
import 'snappy_tap.dart';

/// Aviso de pagamento (pedido do Rafael, 2026-12-13, proposta C «valor e
/// seta»): cartão branco com a linha fina, a faixa 4 da cor do prazo à
/// esquerda (amarela / vermelha a 3 dias ou menos), a foto 48 do parceiro,
/// o nome 16, a meta 13 e o prazo numa pílula suave; à direita «PAGAR» 11 +
/// o valor 20 e a seta num quadrado verde 36. Toca-se no cartão todo.
class PayAlertCard extends StatelessWidget {
  final Widget lead;
  final String title;
  final String sub;
  final DateTime? due;

  /// O texto da pílula quando não há prazo (ou para o substituir).
  final String? dueText;

  /// O que se faz («PAGAR», «ESCOLHER»).
  final String label;

  /// O valor («450 €»); sem ele, só o rótulo e a seta.
  final String? amount;
  final VoidCallback onTap;
  const PayAlertCard({
    super.key,
    required this.lead,
    required this.title,
    required this.sub,
    required this.onTap,
    this.due,
    this.dueText,
    this.label = 'PAGAR',
    this.amount,
  });

  /// «Faltam 7 dias», «Acaba amanhã», «Acaba hoje», «O prazo passou».
  static String? dueLabel(DateTime? due) {
    if (due == null) return null;
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final d = DateTime(due.year, due.month, due.day).difference(today).inDays;
    if (d < 0) return 'O prazo passou';
    if (d == 0) return 'Acaba hoje';
    if (d == 1) return 'Acaba amanhã';
    return 'Faltam $d dias';
  }

  @override
  Widget build(BuildContext context) {
    final urgent = toneForDue(due) == AlertTone.urgent;
    final strip = urgent ? alertColor(AlertTone.urgent) : alertColor(AlertTone.pending);
    final pill = dueText ?? dueLabel(due);
    return Semantics(
      button: true,
      label: '$title, ${label.toLowerCase()}${amount == null ? '' : ' $amount'}',
      child: SnappyTap(
        onTap: onTap,
        child: Container(
          decoration: BoxDecoration(
            color: Colors.white,
            border: Border.all(color: AppTheme.line),
            borderRadius: BorderRadius.circular(6),
          ),
          child: ClipRRect(
            borderRadius: BorderRadius.circular(5),
            child: IntrinsicHeight(
              child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                Container(width: 4, color: strip),
                Expanded(
                  child: Padding(
                    padding: const EdgeInsets.all(12),
                    child: Row(children: [
                      SizedBox(width: 48, height: 48, child: lead),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                          Text(title,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                          Text(sub,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                          if (pill != null) ...[
                            const SizedBox(height: 6),
                            SoftPill(pill, urgent ? SoftTone.urgent : SoftTone.pending),
                          ],
                        ]),
                      ),
                      const SizedBox(width: 10),
                      Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.end, children: [
                        Text(label,
                            style: const TextStyle(
                                fontSize: 11, letterSpacing: 1.5, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
                        if (amount != null)
                          Text(amount!,
                              style: const TextStyle(
                                  fontSize: 20,
                                  height: 1.1,
                                  fontWeight: FontWeight.w700,
                                  color: AppTheme.ink,
                                  fontFeatures: [FontFeature.tabularFigures()])),
                      ]),
                      const SizedBox(width: 12),
                      Container(
                        width: 36,
                        height: 36,
                        alignment: Alignment.center,
                        decoration: ShapeDecoration(color: AppTheme.action, shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.circular(AppRadius.button))),
                        child: const Icon(Hi.chevronRight, size: 18, color: Colors.white),
                      ),
                    ]),
                  ),
                ),
              ]),
            ),
          ),
        ),
      ),
    );
  }
}

/// Tons das pílulas suaves (paleta, pedido 2026-12-13).
enum SoftTone { green, pending, urgent, info }

/// Pílula suave de informação (paleta, pedido 2026-12-13): fundo claro com
/// o texto escuro da mesma cor, 12 negrito, cantos 6.
class SoftPill extends StatelessWidget {
  final String text;
  final SoftTone tone;
  const SoftPill(this.text, this.tone, {super.key});

  @override
  Widget build(BuildContext context) {
    final (bg, fg) = switch (tone) {
      SoftTone.green => (AppTheme.green100, AppTheme.green900),
      SoftTone.pending => (AppTheme.pendingSoft, AppTheme.pendingText),
      SoftTone.urgent => (AppTheme.urgentSoft, AppTheme.urgentText),
      SoftTone.info => (AppTheme.infoSoft, AppTheme.infoText),
    };
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(6)),
      child: Text(text, style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: fg)),
    );
  }
}
