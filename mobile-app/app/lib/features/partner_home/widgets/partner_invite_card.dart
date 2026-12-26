import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:copo_dagua_app/shared/utils_clipboard.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:share_plus/share_plus.dart';

import '../../../core/partners/partner_referrals.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/widgets/v2_kit.dart';
import 'package:copo_dagua_app/shared/widgets/press_scale.dart';

/// Painel do parceiro (migração 151): selo "Parceiro Fundador" e o link
/// para convidar os próprios clientes — a cada 5 que pagam a 1.ª reserva,
/// o 5.º fica sem taxa de serviço.
class PartnerInviteCard extends ConsumerWidget {
  /// Caixa pequena do Início (mockup «01 Início», 2026-12-20): verde 50 com
  /// a linha verde 100, título 16, frase 13 e «Convidar» verde 32.
  final bool compact;
  const PartnerInviteCard({super.key, this.compact = false});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final stats = ref.watch(myPartnerReferralStatsProvider).value;
    // Migração 265: vales do restaurante (null antes dela: regra antiga).
    final vouchers = ref.watch(myRestaurantVouchersProvider).value;
    String voucherLine(RestaurantVouchers v) => v.open == 0
        ? 'Entra sozinha na venda seguinte, durante 30 dias'
        : v.open == 1
            ? 'Tens 1 venda só com o valor fixo${v.nextExpires == null ? '' : ', até ${_day(v.nextExpires!)}'}'
            : 'Tens ${v.open} vendas só com o valor fixo${v.nextExpires == null ? '' : ', a primeira até ${_day(v.nextExpires!)}'}';
    final code = stats?.code;
    if (stats == null || code == null) return const SizedBox.shrink();
    final link = partnerInviteLink(code);
    final green = AppTheme.accentOliveDark;

    Future<void> share() async {
      await SharePlus.instance.share(ShareParams(
        text: 'Organiza o teu evento comigo na À Nossa!: orçamento, contrato e pagamento protegido num só sítio. $link',
        subject: 'Convite À Nossa!',
      ));
    }

    if (compact) {
      return Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(
          color: AppTheme.green50,
          borderRadius: BorderRadius.circular(6),
          border: Border.all(color: AppTheme.green100),
        ),
        child: Row(children: [
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Text('Convida os teus clientes', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              const SizedBox(height: 2),
              Text(
                  vouchers != null
                      ? 'Cada cliente novo que trazes dá-te uma venda sem a percentagem da taxa'
                      : 'A cada ${stats.freeEvery} que trazes, o ${stats.freeEvery}.º fica sem taxa de serviço',
                  style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              const SizedBox(height: 4),
              // Quantos faltam para o próximo sem taxa (pedido 2026-12-20).
              Text(
                vouchers != null
                    ? voucherLine(vouchers)
                    : stats.untilNextFree == 1
                    ? 'Falta 1 cliente para o próximo sem taxa'
                    : 'Faltam ${stats.untilNextFree} clientes para o próximo sem taxa',
                style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.green900),
              ),
            ]),
          ),
          const SizedBox(width: 12),
          PressScale(
            child: GestureDetector(
              onTap: share,
              child: Container(
                height: 32,
                padding: const EdgeInsets.symmetric(horizontal: 12),
                alignment: Alignment.center,
                decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(6)),
                child: const Text('Convidar', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Colors.white)),
              ),
            ),
          ),
        ]),
      );
    }

    Future<void> copy() async {
      await copyText(link);
      if (context.mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Link copiado.')));
      }
    }

    return Container(
      padding: const EdgeInsets.all(18),
      decoration: softCard(radius: 24),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        if (stats.isFounder) ...[
          Container(
            padding: const EdgeInsets.fromLTRB(8, 4, 10, 4),
            decoration: BoxDecoration(color: AppTheme.accentTint, borderRadius: BorderRadius.circular(999)),
            child: Row(mainAxisSize: MainAxisSize.min, children: [
              Icon(Hi.trophy, size: 16, color: green),
              const SizedBox(width: 5),
              Text('Parceiro Fundador #${stats.founderNumber}',
                  style: TextStyle(fontSize: AppFontSize.sm + 1, fontWeight: FontWeight.w800, color: green)),
            ]),
          ),
          if (stats.featuredActive) ...[
            const SizedBox(height: 6),
            Text(
              'Em destaque grátis até ${_date(stats.featuredUntil!)}.',
              style: const TextStyle(fontSize: AppFontSize.sm + 1, color: AppTheme.inkMuted),
            ),
          ],
          const SizedBox(height: 14),
        ],
        const Text('Convida os teus clientes',
            style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: AppTheme.ink)),
        const SizedBox(height: 4),
        if (vouchers != null)
          const Text(
            'Cada cliente novo que cria conta pelo teu link ou QR e paga pela primeira vez dá-te uma venda '
            'sem a percentagem da taxa de serviço, durante 30 dias: pagas só o valor fixo (1 €, ou 0,50 € até 15 €). '
            'Entra sozinha na venda seguinte. Quem já tinha conta não conta. A publicidade paga-se na mesma.',
            style: TextStyle(fontSize: AppFontSize.sm + 1, height: 1.4, color: AppTheme.inkMuted),
          )
        else
        Text(
          'A cada ${stats.freeEvery} clientes que trazes pelo teu link, o ${stats.freeEvery}.º fica '
          'sem taxa de serviço nas reservas contigo. Conta quem paga a primeira reserva contigo'
          '${stats.minBooking > 0 ? ' (mín. ${stats.minBooking.toStringAsFixed(0)} €)' : ''}. '
          'Os outros pagam a taxa de serviço normal.',
          style: const TextStyle(fontSize: AppFontSize.sm + 1, height: 1.4, color: AppTheme.inkMuted),
        ),
        const SizedBox(height: 12),
        // Progresso até ao próximo cliente sem taxa de serviço (regra antiga).
        if (vouchers == null) Row(children: [
          for (var i = 1; i <= stats.freeEvery; i++) ...[
            if (i > 1) const SizedBox(width: 6),
            Expanded(
              child: Container(
                height: 8,
                decoration: BoxDecoration(
                  color: i <= stats.freeEvery - stats.untilNextFree ? green : AppTheme.accentTint,
                  borderRadius: BorderRadius.circular(999),
                ),
              ),
            ),
          ],
        ]),
        const SizedBox(height: 12),
        Container(
          padding: const EdgeInsets.fromLTRB(12, 4, 4, 4),
          decoration: BoxDecoration(color: const Color(0xFFF4F2EC), borderRadius: BorderRadius.circular(14)),
          child: Row(children: [
            Expanded(
              child: Text(link,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: AppFontSize.sm + 1, fontWeight: FontWeight.w600, color: AppTheme.ink)),
            ),
            PressScale(child: IconButton(
              tooltip: 'Copiar link',
              onPressed: copy,
              icon: Icon(Hi.documentDuplicate, size: 18, color: green),
            )),
          ]),
        ),
        const SizedBox(height: 12),
        PressScale(child: FilledButton.icon(
          onPressed: share,
          icon: const Icon(Hi.share, size: 18),
          label: const Text('Partilhar convite'),
          style: FilledButton.styleFrom(
            backgroundColor: AppTheme.action,
            foregroundColor: Colors.white,
            minimumSize: const Size.fromHeight(46),
            shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
          ),
        )),
        const SizedBox(height: 10),
        Text(
          vouchers != null
              ? [
                  vouchers.total == 0
                      ? 'Ainda nenhum cliente novo pagou pelo teu link.'
                      : '${vouchers.total} ${vouchers.total == 1 ? 'cliente novo' : 'clientes novos'} pelo teu link.',
                  '${voucherLine(vouchers)}.',
                ].join(' ')
              : [
            stats.countedClients == 0 && stats.pendingClients == 0
                ? 'Ainda nenhum cliente entrou pelo teu link.'
                : '${stats.countedClients} ${stats.countedClients == 1 ? 'cliente conta' : 'clientes contam'}'
                    '${stats.freeClients > 0 ? ' (${stats.freeClients} sem taxa de serviço)' : ''}'
                    '${stats.pendingClients > 0 ? ', ${stats.pendingClients} à espera da primeira reserva' : ''}.',
            stats.untilNextFree == 1
                ? 'O próximo cliente fica sem taxa de serviço.'
                : 'Faltam ${stats.untilNextFree} para o próximo sem taxa de serviço.',
          ].join(' '),
          style: const TextStyle(fontSize: AppFontSize.sm, color: AppTheme.inkMuted),
        ),
      ]),
    );
  }

  static String _day(DateTime d) => '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}';

  static String _date(DateTime d) => '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}/${d.year}';
}
