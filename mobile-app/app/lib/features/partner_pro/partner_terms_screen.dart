import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/auth/auth_controller.dart';
import '../../core/platform/platform_settings.dart';
import '../../core/theme/app_theme.dart';
import '../../shared/widgets/page_kit.dart';
import '../../shared/widgets/press_scale.dart';
import '../../shared/widgets/snappy_tap.dart';

/// Condições para parceiros (pedido do Rafael, 2026-12-14, «Lançamento
/// Lisboa»; migração 255). Página pública (`/condicoes`), para mostrar aos
/// restaurantes: a calculadora da taxa por pedido, os planos Normal e
/// Premium e os exemplos. Os valores vêm de `platform_settings`; sem sessão
/// (a tabela só se lê com conta), ficam os da 255.
class PartnerTerms {
  final double pct; // plano normal
  final double proDiscount; // pontos a menos no Premium
  final double small; // valor fixo até [upTo]
  final double fixed; // valor fixo acima
  final double upTo;
  final double proMonthly;
  final int trialMonths;
  final int shopFree;
  const PartnerTerms({
    this.pct = 4,
    this.proDiscount = 2,
    this.small = 0.5,
    this.fixed = 1,
    this.upTo = 15,
    this.proMonthly = 29,
    this.trialMonths = 3,
    this.shopFree = 5,
  });
  double get proPct => (pct - proDiscount).clamp(0, 100).toDouble();
  double fee(double v, {bool pro = false}) =>
      ((v * (pro ? proPct : pct) / 100 + (v <= upTo ? small : fixed)) * 100).round() / 100;
}

final partnerTermsProvider = FutureProvider<PartnerTerms>((ref) async {
  try {
    final r = await platformSettingsRow();
    final tiers = r['partner_fee_tiers'];
    final pct = tiers is List && tiers.isNotEmpty && tiers.first is Map && (tiers.first as Map)['pct'] is num
        ? ((tiers.first as Map)['pct'] as num).toDouble()
        : (r['partner_fee_percentage'] as num?)?.toDouble() ?? 4;
    return PartnerTerms(
      pct: pct,
      proDiscount: (r['pro_fee_discount'] as num?)?.toDouble() ?? 2,
      small: ((r['partner_small_fixed_fee_cents'] as num?)?.toDouble() ?? 50) / 100,
      fixed: ((r['fixed_fee_cents'] as num?)?.toDouble() ?? 100) / 100,
      upTo: ((r['partner_small_order_cents'] as num?)?.toDouble() ?? 1500) / 100,
      proMonthly: (r['pro_price_monthly'] as num?)?.toDouble() ?? 29,
      trialMonths: (r['pro_trial_months'] as num?)?.toInt() ?? 3,
      shopFree: (r['free_shop_products'] as num?)?.toInt() ?? 5,
    );
  } catch (_) {
    return const PartnerTerms();
  }
});

String _eur(double v) {
  final whole = v == v.roundToDouble();
  final s = whole ? v.toStringAsFixed(0) : v.toStringAsFixed(2).replaceAll('.', ',');
  return '$s €';
}

String _eur2(double v) => '${v.toStringAsFixed(2).replaceAll('.', ',')} €';

String _pct(double p) => (p == p.roundToDouble() ? p.toStringAsFixed(0) : p.toStringAsFixed(1).replaceAll('.', ','));

class PartnerTermsScreen extends ConsumerStatefulWidget {
  const PartnerTermsScreen({super.key});

  @override
  ConsumerState<PartnerTermsScreen> createState() => _PartnerTermsScreenState();
}

class _PartnerTermsScreenState extends ConsumerState<PartnerTermsScreen> {
  double _value = 30;

  static const _presets = [(10.0, 'Almoço 10 €'), (30.0, 'Jantar 30 €'), (90.0, 'Mesa de 4, 90 €'), (250.0, 'Grupo, 250 €')];

  @override
  Widget build(BuildContext context) {
    final t = ref.watch(partnerTermsProvider).value ?? const PartnerTerms();
    final signedIn = ref.watch(authControllerProvider.select((s) => s.profile != null));
    final v = _value;
    final fee = t.fee(v);
    final keep = (v - fee).clamp(0, v).toDouble();
    final small = v <= t.upTo;

    Widget row(String a, String b, {Color? color, bool bold = false}) => Container(
          constraints: const BoxConstraints(minHeight: 44),
          decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
          padding: const EdgeInsets.symmetric(vertical: 10),
          child: Row(children: [
            Expanded(child: Text(a, style: const TextStyle(fontSize: 14, color: AppTheme.ink))),
            const SizedBox(width: 12),
            Text(b,
                style: TextStyle(
                  fontSize: bold ? 16 : 14,
                  fontWeight: FontWeight.w700,
                  color: color ?? AppTheme.ink,
                  fontFeatures: const [FontFeature.tabularFigures()],
                )),
          ]),
        );

    Widget plan({required String name, required String price, required String sub, required List<(String, String)> rows, bool pro = false}) =>
        Container(
          margin: const EdgeInsets.only(top: 12),
          decoration: ShapeDecoration(
            color: pro ? AppTheme.green50 : Colors.white,
            shape: RoundedSuperellipseBorder(
              borderRadius: const BorderRadius.all(Radius.circular(6)),
              side: BorderSide(color: pro ? AppTheme.green100 : AppTheme.line),
            ),
          ),
          clipBehavior: Clip.antiAlias,
          child: IntrinsicHeight(
            child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              if (pro) Container(width: 4, color: AppTheme.action),
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(16, 14, 16, 6),
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text(name.toUpperCase(),
                        style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 1.5, color: pro ? AppTheme.action : AppTheme.inkMuted)),
                    const SizedBox(height: 4),
                    Text(price, style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                    Text(sub, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                    const SizedBox(height: 6),
                    for (final (a, b) in rows) row(a, b),
                  ]),
                ),
              ),
            ]),
          ),
        );

    return Scaffold(
      backgroundColor: AppTheme.background,
      body: KitPage(
        bottom: 48,
        children: [
          const KitHeader(),
          const KitTitle('Condições', subtitle: 'Lançamento em Lisboa, para restaurantes e parceiros'),
          // A calculadora (o destaque da página): o valor do pedido, a taxa
          // e o que fica para o parceiro.
          Container(
            margin: const EdgeInsets.only(top: 20),
            decoration: const ShapeDecoration(
              color: AppTheme.green50,
              shape: RoundedSuperellipseBorder(
                borderRadius: BorderRadius.all(Radius.circular(6)),
                side: BorderSide(color: AppTheme.green100),
              ),
            ),
            clipBehavior: Clip.antiAlias,
            child: IntrinsicHeight(
              child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                Container(width: 4, color: AppTheme.action),
                Expanded(
                  child: Padding(
                    padding: const EdgeInsets.fromLTRB(14, 16, 14, 16),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                      Row(children: [
                        const Expanded(
                          child: Text('VALOR DO PEDIDO',
                              style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 1.5, color: AppTheme.action)),
                        ),
                        Text(_eur(v),
                            style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.ink, fontFeatures: [FontFeature.tabularFigures()])),
                      ]),
                      SliderTheme(
                        data: SliderTheme.of(context).copyWith(
                          activeTrackColor: AppTheme.action,
                          inactiveTrackColor: AppTheme.green100,
                          thumbColor: AppTheme.action,
                          overlayColor: AppTheme.action.withValues(alpha: 0.12),
                          trackHeight: 6,
                        ),
                        child: Slider(
                          value: v,
                          min: 5,
                          max: 300,
                          divisions: 295,
                          label: _eur(v),
                          onChanged: (x) => setState(() => _value = x.roundToDouble()),
                        ),
                      ),
                      Wrap(spacing: 8, runSpacing: 8, children: [
                        for (final (pv, label) in _presets)
                          SnappyTap(
                            onTap: () => setState(() => _value = pv),
                            child: Container(
                              height: 38,
                              padding: const EdgeInsets.symmetric(horizontal: 12),
                              alignment: Alignment.center,
                              decoration: ShapeDecoration(
                                color: v == pv ? AppTheme.action : Colors.white,
                                shape: RoundedSuperellipseBorder(
                                  borderRadius: const BorderRadius.all(Radius.circular(6)),
                                  side: v == pv ? BorderSide.none : const BorderSide(color: AppTheme.ink, width: 1.5),
                                ),
                              ),
                              child: Text(label,
                                  style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: v == pv ? Colors.white : AppTheme.ink)),
                            ),
                          ),
                      ]),
                      const SizedBox(height: 12),
                      row('Pedido', _eur2(v)),
                      row('Taxa À Nossa! (${_pct(t.pct)} % + ${_eur2(small ? t.small : t.fixed)})', '− ${_eur2(fee)}', color: AppStatusColors.declined),
                      const SizedBox(height: 12),
                      Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
                        const Expanded(
                          child: Text('FICA PARA TI',
                              style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: 1.5, color: AppTheme.inkMuted)),
                        ),
                        Text(_eur2(keep),
                            style: const TextStyle(fontSize: 40, height: 1, fontWeight: FontWeight.w700, color: AppTheme.action, fontFeatures: [FontFeature.tabularFigures()])),
                      ]),
                      const SizedBox(height: 10),
                      Text(
                        'No Premium, ficam ${_eur2(v - t.fee(v, pro: true))}. O cliente paga a taxa de serviço dele à parte: não sai do teu valor.',
                        style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted),
                      ),
                    ]),
                  ),
                ),
              ]),
            ),
          ),
          const KitCaps('Planos', line: false),
          plan(
            name: 'Normal',
            price: '0 € por mês',
            sub: 'Pagas só quando recebes.',
            rows: [
              ('Pedidos até ${_eur(t.upTo)}', '${_pct(t.pct)} % + ${_eur2(t.small)}'),
              ('Pedidos acima de ${_eur(t.upTo)}', '${_pct(t.pct)} % + ${_eur2(t.fixed)}'),
              ('Produtos na loja', 'Até ${t.shopFree}'),
            ],
          ),
          plan(
            pro: true,
            name: 'Premium',
            price: '0 € nos ${t.trialMonths} primeiros meses',
            sub: 'Depois ${_eur(t.proMonthly)} por mês, sem fidelização.',
            rows: [
              ('Pedidos até ${_eur(t.upTo)}', '${_pct(t.proPct)} % + ${_eur2(t.small)}'),
              ('Pedidos acima de ${_eur(t.upTo)}', '${_pct(t.proPct)} % + ${_eur2(t.fixed)}'),
              ('Produtos na loja', 'Sem limite'),
              ('Selo Premium no perfil', 'Sim'),
            ],
          ),
          const KitCaps('Exemplos'),
          Row(children: const [
            Expanded(child: Text('PEDIDO', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, letterSpacing: 1, color: AppTheme.inkMuted))),
            SizedBox(width: 84, child: Text('NORMAL', textAlign: TextAlign.right, style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, letterSpacing: 1, color: AppTheme.inkMuted))),
            SizedBox(width: 84, child: Text('PREMIUM', textAlign: TextAlign.right, style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, letterSpacing: 1, color: AppTheme.inkMuted))),
          ]),
          for (final (n, val) in const [('Almoço, 10 €', 10.0), ('Jantar, 30 €', 30.0), ('Mesa de 4, 90 €', 90.0), ('Grupo, 250 €', 250.0)])
            Container(
              constraints: const BoxConstraints(minHeight: 48),
              decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
              child: Row(children: [
                Expanded(child: Text(n, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink))),
                SizedBox(
                  width: 84,
                  child: Text(_eur2(t.fee(val)), textAlign: TextAlign.right,
                      style: const TextStyle(fontSize: 14, color: AppTheme.ink, fontFeatures: [FontFeature.tabularFigures()])),
                ),
                SizedBox(
                  width: 84,
                  child: Text(_eur2(t.fee(val, pro: true)), textAlign: TextAlign.right,
                      style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.action, fontFeatures: [FontFeature.tabularFigures()])),
                ),
              ]),
            ),
          const KitCaps('O que tens na app'),
          for (final (a, b) in const [
            ('Reservas de grupos', 'O organizador reserva na app, com o dia, a hora e as pessoas.'),
            ('Menus por pessoa', 'Cada convidado escolhe o menu e diz as alergias antes de chegar.'),
            ('Pago antes de chegar', 'Cada um paga a sua parte na app e recebes 3 dias depois do evento.'),
          ])
            Container(
              decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
              padding: const EdgeInsets.symmetric(vertical: 12),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(a, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                Text(b, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              ]),
            ),
          const SizedBox(height: 24),
          PressScale(
            child: FilledButton(
              onPressed: () => signedIn ? context.push('/partner-pro') : context.go('/'),
              style: FilledButton.styleFrom(
                backgroundColor: AppTheme.action,
                foregroundColor: Colors.white,
                minimumSize: const Size.fromHeight(52),
                shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
                textStyle: const TextStyle(fontFamily: AppTheme.fontFamily, fontSize: 15, fontWeight: FontWeight.w700),
              ),
              child: Text(signedIn ? 'Ver o Premium' : 'Criar o perfil do negócio'),
            ),
          ),
          const SizedBox(height: 10),
          const Text('Valores com IVA incluído. A taxa conta por pagamento.',
              textAlign: TextAlign.center, style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
        ],
      ),
    );
  }
}
