import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../core/auth/auth_controller.dart';
import '../../core/gifts/gift_shop.dart' show giftEuros;
import '../../core/partners/partner_pro.dart';
import '../../core/home/home_providers.dart' show partnerFeeRatesProvider;
import '../../core/payments/payments.dart';
import '../../core/theme/app_theme.dart';
import '../../shared/widgets/estrela.dart';
import '../../shared/widgets/gradient_scaffold.dart';
import '../../shared/widgets/page_kit.dart';
import '../../shared/widgets/partner_badges.dart' show PremiumBadge;
import '../../shared/widgets/premium_kit.dart';
import '../../shared/widgets/snappy_tap.dart';
import '../../shared/money.dart';
import '../partner_home/widgets/partner_promotion_card.dart';
import 'pro_numbers.dart';
import 'package:copo_dagua_app/shared/widgets/island_sheet.dart';
import 'package:copo_dagua_app/shared/widgets/press_scale.dart';

/// Plano Pro do parceiro (migração 161).
class PartnerProScreen extends ConsumerStatefulWidget {
  /// Voltou da Stripe depois de pagar.
  final bool returned;
  const PartnerProScreen({super.key, this.returned = false});
  @override
  ConsumerState<PartnerProScreen> createState() => _PartnerProScreenState();
}

class _PartnerProScreenState extends ConsumerState<PartnerProScreen> {
  final bool _yearly = false;
  bool _busy = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    // Ao voltar da Stripe (ou ao abrir), acerta o estado com a subscrição.
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      await syncPro();
      final cancelling = await proCancelling();
      if (!mounted) return;
      setState(() => _cancelling = cancelling);
      ref.invalidate(myPartnerProProvider);
      ref.invalidate(proPartnerIdsProvider);
      ref.invalidate(partnerProStatsProvider);
    });
  }

  bool _cancelling = false;

  /// Pagamento dentro da app (2026-11-09: nunca com link) — cartão,
  /// Apple Pay ou Google Pay; a subscrição fica ativa quando é paga.
  void _subscribe(PartnerPro pro) {
    final yearly = _yearly;
    context.push('/pay', extra: PayArgs(
      paymentId: '',
      partnerName: 'À Nossa!',
      kind: 'pro',
      amount: yearly ? pro.priceYearly : pro.priceMonthly,
      titleOverride: yearly ? 'Premium anual' : 'Premium mensal',
      methods: const [PayMethod.wallet, PayMethod.card],
      create: (m, {phone, paymentMethodId}) => createProIntent(yearly: yearly),
      state: proPayState,
      onPaid: (ctx) => ctx.pushReplacement('/partner-pro?ok=1'),
      errorText: (c) => const {'method_unavailable', 'declined', 'not_configured'}.contains(c) ? payErrorMessage(c) : ProError(c).message,
    ));
  }

  /// Premium grátis (migração 209): põe o cartão e fica Premium já; só paga
  /// no fim dos meses grátis, se não cancelar antes. Só com cartão.
  void _startTrial(PartnerPro pro) {
    final yearly = _yearly;
    final months = pro.trialMonths;
    context.push('/pay', extra: PayArgs(
      paymentId: '',
      partnerName: 'À Nossa!',
      kind: 'pro',
      amount: 0,
      titleOverride: 'Premium, $months ${months == 1 ? 'mês' : 'meses'} grátis',
      actionLabel: 'Começar $months ${months == 1 ? 'mês' : 'meses'} grátis',
      methods: const [PayMethod.card],
      // Cria primeiro o método de pagamento com o cartão escrito.
      cardFee: true,
      create: (m, {phone, paymentMethodId}) => startProTrial(yearly: yearly, paymentMethodId: paymentMethodId),
      state: proPayState,
      onPaid: (ctx) => ctx.pushReplacement('/partner-pro?ok=1'),
      errorText: (c) => ProError(c).message,
    ));
  }

  Future<void> _setCancelling(bool cancel) async {
    if (cancel) {
      final ok = await showIslandDialog<bool>(
        context: context,
        builder: (c) => IslandAlert(
          title: const Text('Cancelar o Premium?'),
          content: const Text('Continuas Premium até ao fim do período que já pagaste. Depois não é renovado.'),
          actions: [
            PressScale(child: TextButton(onPressed: () => Navigator.of(c).pop(false), child: const Text('Voltar'))),
            PressScale(child: FilledButton(onPressed: () => Navigator.of(c).pop(true), child: const Text('Cancelar subscrição'))),
          ],
        ),
      );
      if (ok != true) return;
    }
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      final c = await setProCancelling(cancel);
      if (!mounted) return;
      setState(() => _cancelling = c);
      ref.invalidate(myPartnerProProvider);
    } on ProError catch (e) {
      if (mounted) setState(() => _error = e.message);
    } catch (_) {
      if (mounted) setState(() => _error = const ProError('unknown').message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  String _pts(double v) => v == v.roundToDouble() ? v.toStringAsFixed(0) : v.toStringAsFixed(1).replaceAll('.', ',');

  static const _months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  String _date(DateTime d) => '${d.day} ${_months[d.month - 1]} ${d.year}';

  bool _celebrated = false;

  /// Voltou do cartão / do pagamento e já é Premium: «És Premium» com a
  /// estrela de parabéns (mockup «Definições · Pagamentos e Premium»).
  void _celebrate(PartnerPro pro) {
    if (_celebrated || !widget.returned || !pro.active) return;
    _celebrated = true;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted) return;
      final until = pro.until;
      final monthly = pro.interval == 'year' ? '${giftEuros(pro.priceYearly)}/ano' : '${giftEuros(pro.priceMonthly)}/mês';
      showIslandSheet<void>(
        context: context,
        // Popup de fim (DESIGN.md §6.3): não há nada para perder ao sair.
        confirmExit: false,
        builder: (c) => Padding(
          padding: const EdgeInsets.fromLTRB(20, 28, 20, 20),
          child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            const Center(child: EstrelaMascot(Estrela.parabens, size: 120)),
            const SizedBox(height: 16),
            const Text('És Premium', textAlign: TextAlign.center,
                style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            const SizedBox(height: 6),
            Text(
              until == null
                  ? 'Já tens tudo o que o Premium dá.'
                  : pro.hasSubscription
                      ? 'Até ${_date(until)}. Depois, $monthly, até cancelares.'
                      : 'Até ${_date(until)}.',
              textAlign: TextAlign.center,
              style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: AppTheme.inkMuted, height: 1.4),
            ),
            const SizedBox(height: 16),
            PillButton('OK', onPressed: () => Navigator.of(c).pop()),
          ]),
        ),
      );
    });
  }

  static const _monthsLong = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  Future<void> _openCancel(PartnerPro pro) async {
    await context.push('/partner-pro/cancelar');
    if (!mounted) return;
    final c = await proCancelling();
    if (mounted) setState(() => _cancelling = c);
    ref.invalidate(myPartnerProProvider);
  }

  @override
  Widget build(BuildContext context) {
    final pro = ref.watch(myPartnerProProvider).value ?? const PartnerPro();
    _celebrate(pro);
    // A taxa do parceiro de que partem as contas (o 1.º escalão, 4 %).
    final me = ref.watch(authControllerProvider).profile?.id;
    final rates = me == null ? null : ref.watch(partnerFeeRatesProvider(me)).value;
    final baseFee = rates?.partner.tiers.isNotEmpty == true ? rates!.partner.tiers.first.pct : (rates?.partner.flatPct ?? 4);
    final proFee = (baseFee - pro.feeDiscount).clamp(0, 100).toDouble();
    final fees = ref.watch(proFeesProvider(pro.feeDiscount)).value;
    final upTo = ref.watch(proTierUpToProvider).value;
    final spend = ref.watch(promotionSpendProvider).value;
    final now = DateTime.now();
    final trial = !pro.active && pro.trialAvailable;
    final months = pro.trialMonths;
    final monthsLabel = '$months ${months == 1 ? 'mês' : 'meses'}';
    final usedAds = spend != null && spend.clicks > 0 && spend.extra > 0;

    // Mockups «07 Ver o Premium» e «07b, quem já fez publicidade» (2026-12-20).
    final List<Widget> body;
    Widget? bar;
    if (!pro.enabled && !pro.active) {
      body = [
        const _Caps('Premium'),
        const Text('O Premium ainda não está disponível.', style: TextStyle(fontSize: 14, color: AppTheme.inkMuted)),
      ];
    } else {
      final month = fees?.month ?? ProFees.zero;
      final year = fees?.year ?? ProFees.zero;
      final keep = year.saving - pro.priceYearly;
      body = [
        // Topo: verde 50 com a linha verde 100, a mascote de óculos.
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            color: AppTheme.green50,
            borderRadius: BorderRadius.circular(6),
            border: Border.all(color: AppTheme.green100),
          ),
          child: Column(children: [
            const EstrelaMascot(Estrela.fixe, size: 120),
            const SizedBox(height: 6),
            _Label(pro.active ? 'És Premium' : 'Premium'),
            const SizedBox(height: 6),
            if (pro.active) ...[
              Text(euros(month.saving), style: _big),
              const SizedBox(height: 2),
              Text('poupados na taxa em ${_monthsLong[now.month - 1]}', style: _meta, textAlign: TextAlign.center),
              if (pro.until != null) ...[
                const SizedBox(height: 6),
                Text(
                  pro.interval == 'gift'
                      ? 'Oferta da À Nossa! até ${_date(pro.until!)}.'
                      : (pro.hasSubscription && !_cancelling)
                          ? 'Renova a ${_date(pro.until!)}.'
                          : 'Até ${_date(pro.until!)}. Depois não é renovado.',
                  style: _meta,
                  textAlign: TextAlign.center,
                ),
              ],
            ] else ...[
              Text.rich(
                TextSpan(children: [
                  TextSpan(text: giftEuros(pro.priceMonthly), style: _big),
                  const TextSpan(text: ' /mês', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.inkMuted)),
                ]),
              ),
              if (trial) ...[
                const SizedBox(height: 6),
                _SolidPill('$monthsLabel grátis'),
              ],
              const SizedBox(height: 6),
              Text('Ou ${giftEuros(pro.priceYearly)} por ano. Cancelas quando quiseres.', style: _meta, textAlign: TextAlign.center),
            ],
          ]),
        ),
        const _Caps('Sem e com o Premium'),
        Container(
          padding: const EdgeInsets.symmetric(vertical: 8),
          decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
          child: const Row(children: [
            Spacer(),
            SizedBox(width: 92, child: Center(child: _Label('Sem'))),
            SizedBox(width: 92, child: Center(child: _Label('Com'))),
          ]),
        ),
        _CompareRow('Taxa de serviço', '${_pts(baseFee)} %', '${_pts(proFee)} %'),
        _CompareRow('Destaque pago', '+${_pts(pro.promotionExtraPct)} %', '+${_pts(pro.proPromotionExtraPct)} %'),
        const _CompareRow('Estrela Premium no cartão', 'Não', 'Sim', last: true),
        Padding(
          padding: const EdgeInsets.only(top: 8),
          child: Text(
            '${upTo == null ? 'A taxa é por reserva.' : 'A taxa é por reserva, nos pedidos até ${euros(upTo)}.'} '
            'O destaque paga-se só nas reservas que chegam por ele, até 30 dias depois.',
            style: _meta,
          ),
        ),
        if (usedAds) ...[
          const _Caps('A tua publicidade'),
          Text('Últimos 30 dias, ${spend.promotions} ${spend.promotions == 1 ? 'anúncio' : 'anúncios'}', style: _meta),
          const SizedBox(height: 4),
          _Cells([
            _Cell('Custo por toque', euros(spend.extra / spend.clicks, cents: true), pro.active ? 'CPC, com o Premium' : 'CPC, hoje'),
            _Cell(
              pro.active ? 'Sem o Premium' : 'Com o Premium',
              euros(
                pro.promotionExtraPct <= 0
                    ? 0
                    : spend.extra / spend.clicks * (pro.active ? pro.promotionExtraPct / pro.proPromotionExtraPct.clamp(0.01, 100) : pro.proPromotionExtraPct / pro.promotionExtraPct),
                cents: true,
              ),
              'o mesmo anúncio',
              green: !pro.active,
            ),
          ]),
          const SizedBox(height: 12),
          Align(alignment: Alignment.centerLeft, child: _OutlineButton('Ver os anúncios', onTap: _openPromotion)),
        ],
        _Caps(pro.active ? 'Quanto poupas' : 'Quanto poupavas'),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            _Label('Em ${_monthsLong[now.month - 1]}'),
            const SizedBox(height: 4),
            Text(euros(month.saving), style: _big),
            const SizedBox(height: 4),
            Text(
              month.bookings == 0
                  ? 'Ainda sem reservas pagas este mês.'
                  : pro.active
                      ? 'Pagaste ${euros(month.proFee)} de taxa em ${month.bookings} ${month.bookings == 1 ? 'reserva' : 'reservas'}; sem o Premium, ${euros(month.fee)}.'
                      : 'Pagaste ${euros(month.fee)} de taxa em ${month.bookings} ${month.bookings == 1 ? 'reserva' : 'reservas'}; com o Premium, ${euros(month.proFee)}.',
              style: _meta,
            ),
          ]),
        ),
        const _Caps('O teu ano'),
        _Cells([
          _Cell('Taxa em ${now.year}', euros(pro.active ? year.proFee : year.fee),
              'em ${year.bookings} ${year.bookings == 1 ? 'reserva' : 'reservas'}'),
          _Cell(pro.active ? 'Sem o Premium' : 'Com o Premium', euros(pro.active ? year.fee : year.proFee),
              year.fee > 0 && (year.proFee / year.fee - 0.5).abs() < 0.03 ? 'metade da taxa' : '${euros(year.saving)} de diferença'),
          _Cell('Premium anual', giftEuros(pro.priceYearly), trial ? '$monthsLabel grátis antes' : 'por ano'),
          _Cell(pro.active ? 'Ficaste com' : 'Ficavas com', '${keep >= 0 ? '+' : ''}${euros(keep)}', 'depois de pagar o Premium', green: keep > 0),
        ]),
        if (!usedAds && !pro.active) ...[
          const _Caps('Experimenta o destaque'),
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: AppTheme.green50,
              borderRadius: BorderRadius.circular(6),
              border: Border.all(color: AppTheme.green100),
            ),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Text('Aparece primeiro em «Em destaque»', style: _name),
              const SizedBox(height: 6),
              Text(
                'Só pagas nas reservas que chegam por ele, até 30 dias depois: +${_pts(pro.proPromotionExtraPct)} % com o Premium, '
                'em vez de +${_pts(pro.promotionExtraPct)} %. Sem reservas, não pagas nada.',
                style: _meta,
              ),
              const SizedBox(height: 12),
              _OutlineButton('Ver como funciona', onTap: _openPromotion),
            ]),
          ),
        ],
        const _Caps('O que ganhas'),
        _GainRow('Taxa mais baixa', '${_pts(proFee)} % em vez de ${_pts(baseFee)} % em cada reserva'),
        _GainRow('Publicidade mais barata', 'O destaque a +${_pts(pro.proPromotionExtraPct)} % em vez de +${_pts(pro.promotionExtraPct)} %'),
        const _GainRow('A estrela Premium', 'No teu cartão e no teu perfil'),
        if (pro.proReferralFreeEvery > 0)
          _GainRow('Um mês grátis', 'Por cada ${pro.proReferralFreeEvery} parceiros que convidas', last: true),
      ];
      if (!pro.active) {
        bar = StickyActionBar(
          button: PillButton(
            _busy ? 'A abrir…' : trial ? 'Começar os $monthsLabel grátis' : 'Ser Premium',
            onPressed: _busy ? null : () => trial ? _startTrial(pro) : _subscribe(pro),
          ),
          note: 'Depois ${giftEuros(pro.priceMonthly)} por mês, até cancelares',
        );
      } else if (pro.hasSubscription) {
        bar = StickyActionBar(
          button: PillButton(
            _cancelling ? 'Continuar com o Premium' : 'Cancelar o Premium',
            outlined: !_cancelling,
            onPressed: _busy ? null : () => _cancelling ? _setCancelling(false) : _openCancel(pro),
          ),
          note: _cancelling && pro.until != null ? 'Cancelado: és Premium até ${_date(pro.until!)}.' : 'Continuas Premium até ao fim do período.',
        );
      }
    }

    return GradientScaffold(
      background: AppBackground.subtle,
      body: Stack(children: [
        KitPage(
          pinnedBack: true,
          bottom: bar == null ? 40 : 160,
          children: [
            const KitHeader(),
            const KitTitle('Premium', subtitle: 'Menos taxa em cada reserva e o destaque mais barato'),
            const SizedBox(height: 20),
            ...body,
            if (_error != null)
              Padding(
                padding: const EdgeInsets.only(top: 10),
                child: Text(_error!, textAlign: TextAlign.center, style: const TextStyle(color: AppStatusColors.declined)),
              ),
          ],
        ),
        if (bar != null) bar,
      ]),
    );
  }

  /// O destaque (antes no Início): ligar, desligar e ver como está.
  void _openPromotion() => showIslandSheet<void>(
        context: context,
        builder: (c) => const Padding(
          padding: EdgeInsets.fromLTRB(20, 24, 20, 20),
          child: PartnerPromotionCard(),
        ),
      );
}

const _big = TextStyle(fontSize: 40, fontWeight: FontWeight.w700, color: AppTheme.ink, fontFeatures: [FontFeature.tabularFigures()]);
const _meta = TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.inkMuted, height: 1.35);
const _name = TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink);

/// Título de secção 16 negrito em maiúsculas (28 acima, 4 abaixo).
class _Caps extends StatelessWidget {
  final String text;
  const _Caps(this.text);
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(top: 28, bottom: 4),
        child: Text(text.toUpperCase(), style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
      );
}

class _Label extends StatelessWidget {
  final String text;
  const _Label(this.text);
  @override
  Widget build(BuildContext context) => Text(text.toUpperCase(),
      style: const TextStyle(fontSize: 11, letterSpacing: 1, fontWeight: FontWeight.w700, color: AppTheme.inkMuted));
}

class _SolidPill extends StatelessWidget {
  final String text;
  const _SolidPill(this.text);
  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
        decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(6)),
        child: Text(text, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Colors.white)),
      );
}

class _CompareRow extends StatelessWidget {
  final String name;
  final String without;
  final String with_;
  final bool last;
  const _CompareRow(this.name, this.without, this.with_, {this.last = false});
  @override
  Widget build(BuildContext context) => Container(
        constraints: const BoxConstraints(minHeight: 48),
        decoration: BoxDecoration(border: last ? null : const Border(bottom: BorderSide(color: AppTheme.line))),
        child: Row(children: [
          Expanded(child: Text(name, style: _name)),
          SizedBox(width: 92, child: Text(without, textAlign: TextAlign.center, style: const TextStyle(fontSize: 14, color: AppTheme.inkMuted))),
          SizedBox(width: 92, child: Center(child: _SolidPill(with_))),
        ]),
      );
}

class _Cell {
  final String label;
  final String value;
  final String sub;
  final bool green;
  const _Cell(this.label, this.value, this.sub, {this.green = false});
}

/// 2 por linha, sem caixas, a linha fina por baixo de cada fila.
class _Cells extends StatelessWidget {
  final List<_Cell> cells;
  const _Cells(this.cells);
  @override
  Widget build(BuildContext context) {
    Widget cell(_Cell c, bool right) => Container(
          padding: EdgeInsets.fromLTRB(right ? 12 : 0, 12, 0, 12),
          decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            _Label(c.label),
            const SizedBox(height: 2),
            Text(c.value,
                style: TextStyle(fontSize: 24, fontWeight: FontWeight.w700, color: c.green ? AppTheme.action : AppTheme.ink, fontFeatures: const [FontFeature.tabularFigures()])),
            Text(c.sub, style: _meta),
          ]),
        );
    return Column(children: [
      for (var i = 0; i < cells.length; i += 2)
        IntrinsicHeight(
          child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Expanded(child: cell(cells[i], false)),
            Expanded(child: i + 1 < cells.length ? cell(cells[i + 1], true) : const SizedBox.shrink()),
          ]),
        ),
    ]);
  }
}

class _GainRow extends StatelessWidget {
  final String title;
  final String sub;
  final bool last;
  const _GainRow(this.title, this.sub, {this.last = false});
  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(vertical: 12),
        decoration: BoxDecoration(border: last ? null : const Border(bottom: BorderSide(color: AppTheme.line))),
        child: Row(children: [
          Container(
            width: 44,
            height: 44,
            decoration: const BoxDecoration(color: AppTheme.green100, shape: BoxShape.circle),
            child: const Icon(Hi.star, size: 20, color: AppTheme.green900),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(title, style: _name),
              const SizedBox(height: 2),
              Text(sub, style: _meta),
            ]),
          ),
        ]),
      );
}

class _OutlineButton extends StatelessWidget {
  final String label;
  final VoidCallback onTap;
  const _OutlineButton(this.label, {required this.onTap});
  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        child: Container(
          height: 36,
          padding: const EdgeInsets.symmetric(horizontal: 14),
          alignment: Alignment.center,
          decoration: const ShapeDecoration(
            color: Colors.white,
            shape: RoundedSuperellipseBorder(
              borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)),
              side: BorderSide(color: AppTheme.ink, width: 1.5),
            ),
          ),
          child: Text(label, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        ),
      );
}

/// Cancelar o Premium (mockup «12 Cancelar», 2026-12-20): o que poupou este
/// ano, o que muda, mudar para o anual e o «Porquê?» (opcional). Cancelar
/// deixa o Premium até ao fim do período já pago (`setProCancelling`).
class PartnerProCancelScreen extends ConsumerStatefulWidget {
  const PartnerProCancelScreen({super.key});
  @override
  ConsumerState<PartnerProCancelScreen> createState() => _PartnerProCancelScreenState();
}

class _PartnerProCancelScreenState extends ConsumerState<PartnerProCancelScreen> {
  String? _reason;
  bool _busy = false;
  String? _error;

  static const _reasons = [('caro', 'É caro'), ('poucas_reservas', 'Poucas reservas'), ('sem_destaque', 'Não uso o destaque'), ('outro', 'Outro motivo')];
  static const _months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  String _pts(double v) => v == v.roundToDouble() ? v.toStringAsFixed(0) : v.toStringAsFixed(1).replaceAll('.', ',');

  Future<void> _cancel() async {
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      if (_reason != null) await saveProCancelReason(_reason!);
      await setProCancelling(true);
      ref.invalidate(myPartnerProProvider);
      if (mounted) context.pop();
    } on ProError catch (e) {
      if (mounted) setState(() => _error = e.message);
    } catch (_) {
      if (mounted) setState(() => _error = const ProError('unknown').message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  /// Mudar para o anual: a gestão da subscrição da Stripe (troca de plano).
  Future<void> _yearly() async {
    try {
      final url = await proPortalUrl();
      await launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication);
    } on ProError catch (e) {
      if (mounted) setState(() => _error = e.message);
    } catch (_) {
      if (mounted) setState(() => _error = const ProError('portal_unavailable').message);
    }
  }

  @override
  Widget build(BuildContext context) {
    final pro = ref.watch(myPartnerProProvider).value ?? const PartnerPro();
    final me = ref.watch(authControllerProvider).profile?.id;
    final rates = me == null ? null : ref.watch(partnerFeeRatesProvider(me)).value;
    final baseFee = rates?.partner.tiers.isNotEmpty == true ? rates!.partner.tiers.first.pct : (rates?.partner.flatPct ?? 4);
    final proFee = (baseFee - pro.feeDiscount).clamp(0, 100).toDouble();
    final year = ref.watch(proFeesProvider(pro.feeDiscount)).value?.year ?? ProFees.zero;
    final until = pro.until;
    final now = DateTime.now();

    Widget after(String t) => SizedBox(
          width: 84,
          child: Text(t, textAlign: TextAlign.center, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF9A3B27))),
        );
    Widget row(String name, String now, String later, {bool last = false}) => Container(
          constraints: const BoxConstraints(minHeight: 48),
          decoration: BoxDecoration(border: last ? null : const Border(bottom: BorderSide(color: AppTheme.line))),
          child: Row(children: [
            Expanded(child: Text(name, style: _name)),
            SizedBox(width: 84, child: Center(child: _SolidPill(now))),
            after(later),
          ]),
        );

    return GradientScaffold(
      background: AppBackground.subtle,
      body: Stack(children: [
        KitPage(
          pinnedBack: true,
          bottom: 220,
          children: [
            const KitHeader(),
            KitTitle('Cancelar o Premium',
                subtitle: until == null ? 'O Premium fica até ao fim do período já pago.' : 'O Premium fica até ${until.day} ${_months[until.month - 1]}, o fim do período já pago.'),
            const SizedBox(height: 20),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                _Label('Com o Premium, em ${now.year}'),
                const SizedBox(height: 4),
                Text(euros(year.saving), style: _big),
                const SizedBox(height: 4),
                Text('poupados na taxa de serviço, em ${year.bookings} ${year.bookings == 1 ? 'reserva' : 'reservas'}', style: _meta),
              ]),
            ),
            const _Caps('O que muda'),
            Container(
              padding: const EdgeInsets.symmetric(vertical: 8),
              decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
              child: const Row(children: [
                Spacer(),
                SizedBox(width: 84, child: Center(child: _Label('Agora'))),
                SizedBox(width: 84, child: Center(child: _Label('Depois'))),
              ]),
            ),
            row('Taxa de serviço', '${_pts(proFee)} %', '${_pts(baseFee)} %'),
            row('Destaque pago', '+${_pts(pro.proPromotionExtraPct)} %', '+${_pts(pro.promotionExtraPct)} %'),
            row('Estrela Premium no cartão', 'Sim', 'Sai', last: true),
            if (pro.interval == 'month') ...[
              const _Caps('Ou paga menos'),
              SnappyTap(
                onTap: _yearly,
                child: Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(borderRadius: BorderRadius.circular(6), border: Border.all(color: AppTheme.line)),
                  child: Row(children: [
                    Expanded(
                      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        const Text('Mudar para o Premium anual', style: _name),
                        const SizedBox(height: 2),
                        Text('${giftEuros(pro.priceYearly)} por ano em vez de ${giftEuros(pro.priceMonthly * 12)}', style: _meta),
                      ]),
                    ),
                    Container(
                      width: 32,
                      height: 32,
                      decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(6)),
                      child: const Icon(Hi.chevronRight, size: 18, color: Colors.white),
                    ),
                  ]),
                ),
              ),
            ],
            const _Caps('Porquê?'),
            const Padding(padding: EdgeInsets.only(bottom: 10), child: Text('Opcional. Ajuda-nos a melhorar.', style: _meta)),
            for (var i = 0; i < _reasons.length; i += 2)
              Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Row(children: [
                  for (final r in _reasons.sublist(i, i + 2)) ...[
                    if (r != _reasons[i]) const SizedBox(width: 8),
                    Expanded(
                      child: SnappyTap(
                        onTap: () => setState(() => _reason = _reason == r.$1 ? null : r.$1),
                        child: Container(
                          height: 38,
                          alignment: Alignment.center,
                          decoration: BoxDecoration(color: _reason == r.$1 ? AppTheme.action : AppTheme.inset, borderRadius: BorderRadius.circular(6)),
                          child: Text(r.$2,
                              style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: _reason == r.$1 ? Colors.white : AppTheme.ink)),
                        ),
                      ),
                    ),
                  ],
                ]),
              ),
            if (_error != null)
              Padding(
                padding: const EdgeInsets.only(top: 10),
                child: Text(_error!, textAlign: TextAlign.center, style: const TextStyle(color: AppStatusColors.declined)),
              ),
          ],
        ),
        StickyActionBar(
          button: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            PillButton('Manter o Premium', onPressed: _busy ? null : () => context.pop()),
            const SizedBox(height: 8),
            PillButton(_busy ? 'A cancelar…' : 'Cancelar o Premium', outlined: true, onPressed: _busy ? null : _cancel),
          ]),
          note: 'Podes voltar ao Premium quando quiseres.',
        ),
      ]),
    );
  }
}

/// Selo Premium ao lado do nome (agora é o [PremiumBadge]; o visto verde
/// passou a ser «verificado» — 2026-11-22).
class ProBadge extends StatelessWidget {
  final String partnerId;
  const ProBadge(this.partnerId, {super.key});

  @override
  Widget build(BuildContext context) => PremiumBadge(partnerId);
}
