import 'dart:convert' show utf8;
import 'dart:typed_data' show Uint8List;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart' show FilteringTextInputFormatter;
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:supabase_flutter/supabase_flutter.dart' show PostgrestException;

import '../../../core/auth/auth_controller.dart';
import '../../../core/exports/export_files.dart' deferred as files;
import '../../../core/exports/exports.dart' as exports show loadPartnerReport, ReportData, partnerFeeOf, partnerNetOf;
import '../../../core/exports/exports.dart' show exportPartnerFee;
import '../../../core/home/home_providers.dart' show partnerFeeConfigProvider;
import '../../../core/models/models.dart';
import '../../../core/partner_app/partner_analytics.dart';
import '../../../core/partner_app/partner_app_providers.dart';
import '../../../core/payments/fee_config.dart' show FeeConfig;
import '../../../core/payments/partner_connect.dart';
import '../../../core/supabase/supabase_config.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/hero_icons.dart';
import '../../../shared/money.dart';
import '../../../shared/widgets/app_progress.dart';
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/line_tabs.dart';
import '../../../shared/widgets/partner_bottom_nav.dart';
import '../../../shared/widgets/pay_alert_card.dart' show SoftPill, SoftTone;
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/v2_kit.dart';
import 'partner_payments_screen.dart' show withdrawBalance;
import '../../partner_contracts/screens/partner_contracts_screen.dart' show PartnerContract, partnerContractsProvider, showPartnerContract;

/// Ganhos do parceiro (pedido do Rafael, 2026-12-20, mockups «02 Ganhos ·
/// Resumo», «03 Ganhos · Pagamentos» e «04 Ganhos · Contratos»): o separador
/// da navbar que junta Pagamentos, Resultados e Contratos, em abas.
class PartnerEarningsScreen extends ConsumerStatefulWidget {
  final int initialTab;
  const PartnerEarningsScreen({super.key, this.initialTab = 0});

  @override
  ConsumerState<PartnerEarningsScreen> createState() => _PartnerEarningsScreenState();
}

const _monthsLong = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const _monthsShort = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/// Um pagamento do parceiro, com o cliente e o evento.
class EarningPayment {
  final String id;
  final String bookingId;
  final String type; // deposit | final_payment | guest_share | installment
  final String status; // pending | paid | refunded | failed | overdue
  final double amount;
  final double bookingTotal;
  final DateTime? paidAt;
  final DateTime? dueAt;
  final DateTime createdAt;
  final bool released;
  final DateTime? eventDate;
  final String client;
  final String? clientPhoto;
  final String eventLabel;

  /// Quando chegou à conta Stripe do parceiro (`released_at`).
  final DateTime? releasedAt;

  /// A taxa de serviço da À Nossa! deste pagamento: a gravada ao pagar
  /// (`partner_fee_amount`) ou, sem ela, a estimada com as taxas do parceiro.
  final double? partnerFee;
  final double estFee;

  /// O que foi transferido para o parceiro (`transferred_amount`).
  final double? transferred;

  /// Sinal pago num pedido ainda não aceite (sem reserva): fica cativo.
  final bool onRequest;

  /// Quem pagou a reserva (`couple_id`), para contar os clientes novos.
  final String? clientId;

  const EarningPayment({
    this.clientId,
    this.releasedAt,
    this.partnerFee,
    this.estFee = 0,
    this.transferred,
    this.onRequest = false,
    required this.id,
    required this.bookingId,
    required this.type,
    required this.status,
    required this.amount,
    required this.bookingTotal,
    required this.paidAt,
    required this.dueAt,
    required this.createdAt,
    required this.released,
    required this.eventDate,
    required this.client,
    required this.clientPhoto,
    required this.eventLabel,
  });

  /// O que o parceiro recebe mesmo: sempre sem a taxa de serviço da À Nossa!
  /// (pedido do Rafael, 2026-12-20: «descontas SEMPRE a comissão»).
  double get net {
    if (transferred != null) return transferred!;
    final f = partnerFee ?? estFee;
    return amount - f < 0 ? 0 : amount - f;
  }

  double get fee => amount - net;

  bool get paid => status == 'paid';
  bool get held => paid && !released;
  bool get received => paid && released;
  DateTime get when => paidAt ?? dueAt ?? createdAt;

  /// Quando chega: o sinal 48 h depois de pago, o resto 3 dias depois do
  /// evento (migrações 119 e 124).
  DateTime? get releaseAt => !held || onRequest
      ? null
      : type == 'deposit'
          ? paidAt?.add(const Duration(hours: 48))
          : eventDate?.add(const Duration(days: 3));

  String get typeLabel => switch (type) {
        'deposit' when amount + 0.009 >= bookingTotal => 'Pago por inteiro',
        'deposit' => bookingTotal > 0 ? 'Sinal ${(amount / bookingTotal * 100).round()} %' : 'Sinal',
        'final_payment' => 'O resto',
        'guest_share' => 'Parte de um convidado',
        _ => 'Pagamento',
      };
}

final earningPaymentsProvider = FutureProvider.autoDispose<List<EarningPayment>>((ref) async {
  final id = ref.watch(authControllerProvider.select((s) => s.profile?.id));
  if (id == null) return const [];
  FeeConfig? feeCfg;
  try {
    feeCfg = await ref.watch(partnerFeeConfigProvider.future);
  } catch (_) {}
  const ev = 'events(event_type, partner_name_1, partner_name_2, profile_photo_url, cover_photo_url)';
  const base = 'id, booking_id, type, status, amount, paid_at, due_at, created_at, bookings(total_amount, event_date, couple_id, $ev)';
  List rows;
  var withRelease = true;
  try {
    rows = await supabase
        .from('payments')
        .select('$base, released_at, partner_fee_amount, transferred_amount')
        .eq('partner_id', id)
        .not('booking_id', 'is', null);
  } on PostgrestException {
    withRelease = false;
    rows = await supabase.from('payments').select(base).eq('partner_id', id).not('booking_id', 'is', null);
  }
  // Sinais pagos ao pedir (migração 207), antes de o pedido ser aceite: o
  // dinheiro está cativo mas ainda não há reserva.
  List requestRows = const [];
  try {
    requestRows = await supabase
        .from('payments')
        .select('id, type, status, amount, paid_at, due_at, created_at, partner_fee_amount, quote_requests(total_amount, event_date, couple_id, $ev)')
        .eq('partner_id', id)
        .eq('status', 'paid')
        .isFilter('booking_id', null)
        .not('quote_request_id', 'is', null);
  } catch (_) {}
  DateTime? d(Object? v) => v == null ? null : DateTime.tryParse('$v')?.toLocal();
  double? n(Object? v) => (v as num?)?.toDouble();
  EarningPayment build(Map<String, dynamic> r, Map<String, dynamic>? b, {required bool onRequest}) {
    final e = b?['events'] as Map<String, dynamic>?;
    final n1 = ((e?['partner_name_1'] as String?) ?? '').trim();
    final n2 = ((e?['partner_name_2'] as String?) ?? '').trim();
    final type = EventType.fromDb(e?['event_type'] as String?);
    final amount = n(r['amount']) ?? 0;
    final total = n(b?['total_amount']) ?? 0;
    return EarningPayment(
      id: '${r['id']}',
      bookingId: '${r['booking_id'] ?? r['id']}',
      type: '${r['type']}',
      status: '${r['status']}',
      amount: amount,
      bookingTotal: total,
      paidAt: d(r['paid_at']),
      dueAt: d(r['due_at']),
      createdAt: d(r['created_at']) ?? DateTime.now(),
      released: onRequest ? false : (withRelease ? r['released_at'] != null : true),
      releasedAt: d(r['released_at']),
      partnerFee: n(r['partner_fee_amount']),
      transferred: n(r['transferred_amount']),
      estFee: feeCfg == null ? 0 : feeCfg.feeForPayment(amount, total > 0 ? total : amount),
      onRequest: onRequest,
      clientId: b?['couple_id'] as String?,
      eventDate: d(b?['event_date']),
      client: n1.isEmpty ? 'Cliente' : (n2.isEmpty ? n1 : '$n1 & $n2'),
      clientPhoto: (e?['profile_photo_url'] as String?) ?? (e?['cover_photo_url'] as String?),
      eventLabel: e == null ? '' : type.label.toLowerCase(),
    );
  }

  return [
    for (final r in rows.cast<Map<String, dynamic>>()) build(r, r['bookings'] as Map<String, dynamic>?, onRequest: false),
    for (final r in requestRows.cast<Map<String, dynamic>>()) build(r, r['quote_requests'] as Map<String, dynamic>?, onRequest: true),
  ]..sort((a, b) => b.when.compareTo(a.when));
});

/// A meta do mês (`partner_profiles.monthly_goal`, migração 262).
final partnerMonthlyGoalProvider = FutureProvider.autoDispose<double?>((ref) async {
  final id = ref.watch(authControllerProvider.select((s) => s.profile?.id));
  if (id == null) return null;
  try {
    final r = await supabase.from('partner_profiles').select('monthly_goal').eq('id', id).maybeSingle();
    return (r?['monthly_goal'] as num?)?.toDouble();
  } on PostgrestException {
    return null; // antes da 262
  }
});

String _shortDate(DateTime d) => '${d.day} ${_monthsShort[d.month - 1]}';

class _PartnerEarningsScreenState extends ConsumerState<PartnerEarningsScreen> {
  late int _tab = widget.initialTab;

  @override
  Widget build(BuildContext context) {
    return GradientScaffold(
      background: AppBackground.subtle,
      body: Stack(children: [
        RefreshIndicator(
          color: AppTheme.action,
          onRefresh: () async {
            ref.invalidate(earningPaymentsProvider);
            ref.invalidate(partnerContractsProvider);
            ref.invalidate(partnerBalanceProvider);
            await ref.read(earningPaymentsProvider.future);
          },
          child: ListView(
            padding: const EdgeInsets.fromLTRB(20, 24, 20, 140).add(EdgeInsets.only(top: MediaQuery.paddingOf(context).top)),
            children: [
              const Text('Ganhos', style: TextStyle(fontSize: 28, height: 34 / 28, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              const SizedBox(height: 2),
              const Text('O que recebes, já sem a taxa de serviço da À Nossa!', style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              const SizedBox(height: 20),
              LineTabs(
                margin: 0,
                tabs: const [LineTab('Resumo'), LineTab('Pagamentos'), LineTab('Contratos')],
                selected: _tab,
                onSelect: (i) => setState(() => _tab = i),
              ),
              const SizedBox(height: 20),
              switch (_tab) {
                0 => const _Summary(),
                1 => const _Payments(),
                _ => const _Contracts(),
              },
            ],
          ),
        ),
        const Positioned(left: 0, right: 0, bottom: 0, child: PartnerBottomNav(current: PartnerTab.earnings)),
      ]),
    );
  }
}

// ---------------------------------------------------------------- comuns

/// Título 22 com o número no círculo.
class _Title extends StatelessWidget {
  final String text;
  final int? count;
  final double top;
  const _Title(this.text, {this.count, this.top = 28});

  @override
  Widget build(BuildContext context) => Padding(
        padding: EdgeInsets.only(top: top, bottom: 4),
        child: Row(children: [
          BigTitle(text),
          if (count != null && count! > 0) ...[const SizedBox(width: 8), TabCount(count!)],
        ]),
      );
}

/// Linha: foto 44, nome 16, meta 13, [below] e [trailing].
class _Row extends StatelessWidget {
  final Widget lead;
  final String title;
  final String sub;
  final Widget? below;
  final Widget? trailing;
  final VoidCallback? onTap;
  const _Row({required this.lead, required this.title, required this.sub, this.below, this.trailing, this.onTap});

  @override
  Widget build(BuildContext context) {
    final row = Container(
      padding: const EdgeInsets.symmetric(vertical: 12),
      decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
      child: Row(children: [
        lead,
        const SizedBox(width: 12),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(title, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            const SizedBox(height: 2),
            Text(sub, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
            if (below != null) ...[const SizedBox(height: 6), below!],
          ]),
        ),
        if (trailing != null) ...[const SizedBox(width: 12), trailing!],
      ]),
    );
    return onTap == null ? row : SnappyTap(onTap: onTap, child: row);
  }
}

class _Amount extends StatelessWidget {
  final double value;
  final Widget? pill;
  const _Amount(this.value, {this.pill});

  @override
  Widget build(BuildContext context) => Column(crossAxisAlignment: CrossAxisAlignment.end, mainAxisSize: MainAxisSize.min, children: [
        Text(euros(value), style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        if (pill != null) ...[const SizedBox(height: 4), pill!],
      ]);
}

/// Caixa de destaque (verde 50, linha verde 100, faixa verde 4).
class _HighlightBox extends StatelessWidget {
  final List<Widget> children;
  final VoidCallback? onTap;
  const _HighlightBox({required this.children, this.onTap});

  @override
  Widget build(BuildContext context) {
    final box = Container(
      decoration: BoxDecoration(
        color: AppTheme.green50,
        borderRadius: BorderRadius.circular(6),
        border: Border.all(color: AppTheme.green100),
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(6),
        child: IntrinsicHeight(
          child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Container(width: 4, color: AppTheme.action),
            Expanded(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: children),
              ),
            ),
          ]),
        ),
      ),
    );
    return onTap == null ? box : SnappyTap(onTap: onTap, child: box);
  }
}

const _label = TextStyle(fontSize: 11, letterSpacing: 0.5, fontWeight: FontWeight.w700, color: AppTheme.inkMuted);
const _meta = TextStyle(fontSize: 13, color: AppTheme.inkMuted);
const _big40 = TextStyle(fontSize: 40, height: 1.1, fontWeight: FontWeight.w700, color: AppTheme.ink, fontFeatures: [FontFeature.tabularFigures()]);

class _Num extends StatelessWidget {
  final String label;
  final String value;
  final String sub;
  const _Num(this.label, this.value, this.sub);

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(vertical: 12),
        decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(label, style: _label),
          const SizedBox(height: 2),
          Text(value,
              style: const TextStyle(fontSize: 24, height: 1.25, fontWeight: FontWeight.w700, color: AppTheme.ink, fontFeatures: [FontFeature.tabularFigures()])),
          Text(sub, style: const TextStyle(fontSize: 11, color: AppTheme.inkMuted)),
        ]),
      );
}

// ---------------------------------------------------------------- resumo

class _Summary extends ConsumerWidget {
  const _Summary();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final pays = ref.watch(earningPaymentsProvider).value ?? const <EarningPayment>[];
    final goal = ref.watch(partnerMonthlyGoalProvider).value;
    final fee = ref.watch(partnerFeeConfigProvider).value;
    final stats = ref.watch(partnerAnalyticsProvider(AnalyticsPeriod.month)).value;
    final bookings = ref.watch(partnerBookingsProvider(null)).value ?? const <Booking>[];
    final now = DateTime.now();
    bool inMonth(DateTime? d, int back) {
      if (d == null) return false;
      final m = DateTime(now.year, now.month - back, 1);
      return d.year == m.year && d.month == m.month;
    }

    // Tudo sem a taxa de serviço da À Nossa! (o que o parceiro recebe mesmo).
    // «Recebido» é o que já chegou à conta (libertado), pelo dia em que
    // chegou; «A caminho» é só o que está cativo.
    final received0 = pays.where((p) => p.received).toList();
    DateTime? arrived(EarningPayment p) => p.releasedAt ?? p.paidAt;
    final thisMonth = received0.where((p) => inMonth(arrived(p), 0)).toList();
    final received = thisMonth.fold<double>(0, (s, p) => s + p.net);
    final last = received0.where((p) => inMonth(arrived(p), 1)).fold<double>(0, (s, p) => s + p.net);
    final coming = pays.where((p) => p.held).fold<double>(0, (s, p) => s + p.net);
    final change = last <= 0 ? null : ((received - last) / last * 100).round();
    final bookingsPaid = thisMonth.map((p) => p.bookingId).toSet().length;
    final months = [for (var i = 6; i >= 0; i--) DateTime(now.year, now.month - i, 1)];
    final perMonth = [
      for (var i = 6; i >= 0; i--) received0.where((p) => inMonth(arrived(p), i)).fold<double>(0, (s, p) => s + p.net),
    ];
    // Clientes novos: quem pagou pela primeira vez este mês.
    final firstPaid = <String, DateTime>{};
    for (final p in pays.where((p) => p.paid && p.paidAt != null && p.clientId != null)) {
      final f = firstPaid[p.clientId!];
      if (f == null || p.paidAt!.isBefore(f)) firstPaid[p.clientId!] = p.paidAt!;
    }
    final newClients = firstPaid.values.where((d) => inMonth(d, 0)).length;
    final next = pays.where((p) => p.held || p.status == 'pending').toList()
      ..sort((a, b) => (a.releaseAt ?? a.dueAt ?? a.eventDate ?? DateTime(9999)).compareTo(b.releaseAt ?? b.dueAt ?? b.eventDate ?? DateTime(9999)));
    // O que vendes mais: as reservas dos últimos 30 dias, por menu ou pacote.
    final since = now.subtract(const Duration(days: 30));
    final sold = <String, ({int n, int people, double total})>{};
    for (final b in bookings.where((b) =>
        (b.status == BookingStatus.confirmado || b.status == BookingStatus.concluido) && b.eventDate.isAfter(since))) {
      final k = b.packageLabel.trim().isEmpty ? 'Por orçamento' : b.packageLabel.trim();
      final o = sold[k] ?? (n: 0, people: 0, total: 0.0);
      final t = b.totalAmount ?? 0;
      final net = fee == null ? t : t - fee.feeForPayment(t, t);
      sold[k] = (n: o.n + 1, people: o.people + (b.people ?? 0), total: o.total + (net < 0 ? 0 : net));
    }
    final top = sold.entries.toList()..sort((a, b) => b.value.total.compareTo(a.value.total));

    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      _HighlightBox(
        children: [
          Text('RECEBIDO EM ${_monthsLong[now.month - 1].toUpperCase()}', style: _label),
          const SizedBox(height: 4),
          Text(euros(received), style: _big40),
          Text(
            change == null
                ? 'o que já pagaram este mês'
                : change == 0
                    ? 'igual a ${_monthsLong[(now.month + 10) % 12]}'
                    : '${change > 0 ? 'mais' : 'menos'} ${change.abs()} % do que em ${_monthsLong[(now.month + 10) % 12]}',
            style: _meta,
          ),
          const SizedBox(height: 10),
          Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                const Text('A CAMINHO', style: _label),
                Text(euros(coming), style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              ]),
            ),
            SnappyTap(
              onTap: () => _editGoal(context, ref, goal),
              child: Text(goal == null ? 'Definir a meta ›' : 'Meta ${euros(goal)} ›',
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.action)),
            ),
          ]),
          if (goal != null && goal > 0) ...[
            const SizedBox(height: 8),
            AppProgressBar(value: (received / goal).clamp(0.0, 1.0)),
            const SizedBox(height: 4),
            Text('${(received / goal * 100).round()} % da meta do mês', style: const TextStyle(fontSize: 11, color: AppTheme.inkMuted)),
          ],
        ],
      ),
      const _Title('Últimos 7 meses'),
      const SizedBox(height: 2),
      _Bars(values: perMonth, labels: [for (final m in months) _monthsShort[m.month - 1]]),
      const _Title('Números'),
      Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Expanded(child: _Num('RESERVAS PAGAS', '$bookingsPaid', 'em ${_monthsLong[now.month - 1]}')),
        const SizedBox(width: 12),
        Expanded(child: _Num('VALOR MÉDIO', bookingsPaid == 0 ? '—' : euros(received / bookingsPaid), 'por reserva')),
      ]),
      Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Expanded(
          child: _Num('ACEITAS', stats == null || stats.requests == 0 ? '—' : '${(stats.accepted / stats.requests * 100).round()} %',
              'dos pedidos que recebes'),
        ),
        const SizedBox(width: 12),
        Expanded(child: _Num('CLIENTES NOVOS', '$newClients', 'em ${_monthsLong[now.month - 1]}')),
      ]),
      if (next.isNotEmpty) ...[
        _Title('A seguir', count: next.length),
        for (final p in next.take(3))
          _Row(
            lead: V2Avatar(p.client, size: 44, imageUrl: p.clientPhoto),
            title: p.client,
            sub: [p.eventLabel.isEmpty ? null : _cap(p.eventLabel), if (p.eventDate != null) _shortDate(p.eventDate!), p.typeLabel.toLowerCase()]
                .whereType<String>()
                .join(', '),
            trailing: _Amount(
              p.net,
              pill: p.held && p.releaseAt != null
                  ? SoftPill('Chega a ${_shortDate(p.releaseAt!)}', SoftTone.green)
                  : const SoftPill('À espera do pagamento', SoftTone.pending),
            ),
          ),
      ],
      if (top.isNotEmpty) ...[
        const _Title('O que vendes mais'),
        for (final e in top.take(3))
          _Row(
            lead: Container(
              width: 44,
              height: 44,
              decoration: BoxDecoration(color: AppTheme.green100, borderRadius: BorderRadius.circular(6)),
              child: const Icon(Hi.tag, size: 20, color: AppTheme.green900),
            ),
            title: e.key,
            sub: '${e.value.n} ${e.value.n == 1 ? 'reserva' : 'reservas'}${e.value.people > 0 ? ', ${e.value.people} pessoas' : ''}',
            trailing: _Amount(e.value.total),
          ),
      ],
    ]);
  }

  Future<void> _editGoal(BuildContext context, WidgetRef ref, double? goal) async {
    await showIslandSheet<void>(context: context, isScrollControlled: true, builder: (_) => _GoalSheet(goal: goal));
    ref.invalidate(partnerMonthlyGoalProvider);
  }
}

String _cap(String s) => s.isEmpty ? s : s[0].toUpperCase() + s.substring(1);

/// Barras dos últimos 7 meses (o mês de agora a verde 700, os outros a 300).
/// As barras dos últimos meses (pedido 2026-12-20): tocar numa barra mostra
/// quanto se recebeu nesse mês por cima dela; abre no mês atual.
class _Bars extends StatefulWidget {
  final List<double> values;
  final List<String> labels;
  const _Bars({required this.values, required this.labels});

  @override
  State<_Bars> createState() => _BarsState();
}

class _BarsState extends State<_Bars> {
  late int _sel = widget.values.length - 1;

  @override
  Widget build(BuildContext context) {
    final values = widget.values;
    final max = values.fold<double>(0, (m, v) => v > m ? v : m);
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      const Text('Toca numa barra para ver quanto recebeste nesse mês', style: TextStyle(fontSize: 11, color: AppTheme.inkMuted)),
      const SizedBox(height: 12),
      SizedBox(
        height: 160,
        child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
          for (var i = 0; i < values.length; i++) ...[
            if (i > 0) const SizedBox(width: 10),
            Expanded(
              child: Semantics(
                button: true,
                selected: i == _sel,
                label: '${widget.labels[i]}: ${euros(values[i])}',
                child: GestureDetector(
                  behavior: HitTestBehavior.opaque,
                  onTap: () => setState(() => _sel = i),
                  child: Column(mainAxisAlignment: MainAxisAlignment.end, children: [
                    if (i == _sel)
                      Padding(
                        padding: const EdgeInsets.only(bottom: 4),
                        child: FittedBox(
                          fit: BoxFit.scaleDown,
                          child: Text(euros(values[i]),
                              maxLines: 1,
                              style: const TextStyle(
                                  fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.ink, fontFeatures: [FontFeature.tabularFigures()])),
                        ),
                      ),
                    AnimatedContainer(
                      duration: const Duration(milliseconds: 150),
                      height: max <= 0 ? 2 : (110 * values[i] / max).clamp(2, 110).toDouble(),
                      decoration: BoxDecoration(
                        color: i == _sel ? AppTheme.action : AppTheme.progress,
                        borderRadius: const BorderRadius.vertical(top: Radius.circular(4)),
                      ),
                    ),
                    const SizedBox(height: 6),
                    Text(widget.labels[i],
                        style: TextStyle(
                            fontSize: 11,
                            fontWeight: i == _sel ? FontWeight.w700 : FontWeight.w600,
                            color: i == _sel ? AppTheme.ink : AppTheme.inkMuted)),
                  ]),
                ),
              ),
            ),
          ],
        ]),
      ),
    ]);
  }
}

/// Popup «Meta do mês» (molde do §6.3).
class _GoalSheet extends ConsumerStatefulWidget {
  final double? goal;
  const _GoalSheet({required this.goal});

  @override
  ConsumerState<_GoalSheet> createState() => _GoalSheetState();
}

class _GoalSheetState extends ConsumerState<_GoalSheet> {
  late final _c = TextEditingController(text: widget.goal == null ? '' : widget.goal!.toStringAsFixed(0));
  bool _saving = false;

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  Future<void> _save(double? v) async {
    final id = ref.read(authControllerProvider).profile?.id;
    if (id == null) return;
    setState(() => _saving = true);
    try {
      await supabase.from('partner_profiles').update({'monthly_goal': v}).eq('id', id);
      if (mounted) Navigator.of(context).pop();
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível guardar a meta. Tenta mais tarde.')));
        setState(() => _saving = false);
      }
    }
  }

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.fromLTRB(20, 4, 20, 20),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          const Text('Meta do mês', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          const SizedBox(height: 2),
          const Text('Quanto queres receber por mês. Só tu a vês.', style: _meta),
          const SizedBox(height: 16),
          Container(
            height: 52,
            padding: const EdgeInsets.symmetric(horizontal: 14),
            alignment: Alignment.centerLeft,
            decoration: BoxDecoration(borderRadius: BorderRadius.circular(6), border: Border.all(color: AppTheme.ink, width: 1.5)),
            child: TextField(
              controller: _c,
              autofocus: true,
              keyboardType: TextInputType.number,
              inputFormatters: [FilteringTextInputFormatter.digitsOnly],
              style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.ink),
              decoration: const InputDecoration(
                isCollapsed: true,
                filled: false,
                border: InputBorder.none,
                enabledBorder: InputBorder.none,
                focusedBorder: InputBorder.none,
                hintText: '2000',
                suffixText: '€',
              ),
            ),
          ),
          const SizedBox(height: 16),
          Row(children: [
            if (widget.goal != null) ...[
              Expanded(child: _Btn52('Tirar a meta', outlined: true, onTap: _saving ? null : () => _save(null))),
              const SizedBox(width: 10),
            ],
            Expanded(
              child: _Btn52('Guardar', onTap: _saving
                  ? null
                  : () {
                      final v = double.tryParse(_c.text.trim());
                      if (v == null || v <= 0) return;
                      _save(v);
                    }),
            ),
          ]),
        ]),
      );
}

class _Btn52 extends StatelessWidget {
  final String label;
  final bool outlined;
  final VoidCallback? onTap;
  const _Btn52(this.label, {this.outlined = false, this.onTap});

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        semanticLabel: label,
        child: Container(
          height: 52,
          alignment: Alignment.center,
          decoration: ShapeDecoration(
            color: outlined ? Colors.white : AppTheme.action,
            shape: RoundedSuperellipseBorder(
              borderRadius: const BorderRadius.all(Radius.circular(AppRadius.button)),
              side: outlined ? const BorderSide(color: AppTheme.ink, width: 1.5) : BorderSide.none,
            ),
          ),
          child: Text(label, style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: outlined ? AppTheme.ink : Colors.white)),
        ),
      );
}

// ---------------------------------------------------------------- pagamentos

class _Payments extends ConsumerStatefulWidget {
  const _Payments();

  @override
  ConsumerState<_Payments> createState() => _PaymentsState();
}

class _PaymentsState extends ConsumerState<_Payments> {
  int _filter = 0; // Todos, Recebidos, A caminho
  int _shown = 15;

  @override
  Widget build(BuildContext context) {
    final all = ref.watch(earningPaymentsProvider).value ?? const <EarningPayment>[];
    final held = all.where((p) => p.held).fold<double>(0, (s, p) => s + p.net);
    // O disponível é o saldo real da conta Stripe do parceiro (pedido
    // 2026-12-20: «não reflete o que está na minha conta»).
    final connect = ref.watch(partnerConnectStatusProvider).value;
    final available = (connect?.availableCents ?? 0) / 100;
    final canWithdraw = connect != null && connect.payoutsEnabled && connect.availableCents > 0;
    final nextRelease = all.where((p) => p.held && p.releaseAt != null).map((p) => p.releaseAt!).fold<DateTime?>(
        null, (m, d) => m == null || d.isBefore(m) ? d : m);
    final list = switch (_filter) {
      1 => all.where((p) => p.received).toList(),
      2 => all.where((p) => p.held).toList(),
      _ => all.where((p) => p.status != 'failed').toList(),
    };
    final now = DateTime.now();
    final monday = DateTime(now.year, now.month, now.day).subtract(Duration(days: now.weekday - 1));
    String group(EarningPayment p) {
      final w = p.when;
      if (!w.isBefore(monday)) return 'Esta semana';
      return w.year == now.year ? _monthsLong[w.month - 1] : '${_monthsLong[w.month - 1]} ${w.year}';
    }

    final shown = list.take(_shown).toList();
    final groups = <String, List<EarningPayment>>{};
    for (final p in shown) {
      (groups[group(p)] ??= []).add(p);
    }

    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      Row(children: [
        Expanded(
          child: _GreyNum(
            'DISPONÍVEL',
            euros(available, cents: true),
            connect == null || !connect.hasAccount ? 'sem conta ligada' : 'na tua conta, para levantar',
          ),
        ),
        const SizedBox(width: 10),
        Expanded(
          child: _GreyNum('CATIVO', euros(held), nextRelease == null ? 'nada retido' : 'o próximo chega a ${_shortDate(nextRelease)}'),
        ),
      ]),
      const SizedBox(height: 10),
      _Green44(
        canWithdraw ? 'Levantar ${euros(available, cents: true)}' : 'Levantar',
        onTap: canWithdraw
            ? () async {
                await withdrawBalance(context, ref, connect!);
                ref.invalidate(partnerConnectStatusProvider);
              }
            : null,
      ),
      _Row(
        lead: const SizedBox.shrink(),
        title: 'Recebes na tua conta',
        sub: connect?.bankLast4 == null ? 'IBAN, levantamentos e a conta Stripe' : 'IBAN terminado em ${connect!.bankLast4}',
        trailing: _Outline32('Mudar', onTap: () => context.push('/partner-payments')),
        onTap: () => context.push('/partner-payments'),
      ),
      const SizedBox(height: 16),
      Row(children: [
        for (final (i, t) in const ['Todos', 'Recebidos', 'A caminho'].indexed) ...[
          if (i > 0) const SizedBox(width: 8),
          Expanded(
            child: SnappyTap(
              onTap: () => setState(() {
                _filter = i;
                _shown = 15;
              }),
              child: Container(
                height: 38,
                alignment: Alignment.center,
                decoration: BoxDecoration(color: _filter == i ? AppTheme.action : AppTheme.inset, borderRadius: BorderRadius.circular(6)),
                child: Text(t, style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: _filter == i ? Colors.white : AppTheme.ink)),
              ),
            ),
          ),
        ],
      ]),
      if (list.isEmpty)
        const Padding(
          padding: EdgeInsets.symmetric(vertical: 24),
          child: Text('Ainda sem pagamentos aqui.', style: _meta),
        ),
      for (final g in groups.entries) ...[
        _Title(g.key, count: g.value.length, top: 24),
        for (final p in g.value)
          _Row(
            lead: V2Avatar(p.client, size: 44, imageUrl: p.clientPhoto),
            title: p.client,
            sub: [p.typeLabel, if (p.eventLabel.isNotEmpty) p.eventLabel, if (p.eventDate != null) _shortDate(p.eventDate!)].join(', '),
            trailing: _Amount(
              p.net,
              pill: switch (p.status) {
                'refunded' => const SoftPill('Devolvido', SoftTone.urgent),
                'pending' || 'overdue' => const SoftPill('Por pagar', SoftTone.pending),
                _ => p.onRequest
                    ? const SoftPill('Cativo, pedido', SoftTone.info)
                    : p.held
                        ? const SoftPill('Cativo', SoftTone.info)
                        : const SoftPill('Recebido', SoftTone.green),
              },
            ),
          ),
      ],
      if (list.length > _shown) ...[
        const SizedBox(height: 12),
        _Outline44('Ver mais', onTap: () => setState(() => _shown += 15)),
      ],
      const SizedBox(height: 12),
      _Row(
        lead: const SizedBox.shrink(),
        title: 'Descarregar o extrato',
        sub: 'PDF ou CSV, com a taxa de serviço',
        trailing: const Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted),
        onTap: () => showIslandSheet<void>(context: context, builder: (_) => const _StatementSheet()),
      ),
    ]);
  }
}

class _GreyNum extends StatelessWidget {
  final String label;
  final String value;
  final String sub;
  const _GreyNum(this.label, this.value, this.sub);

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(label, style: _label),
          const SizedBox(height: 2),
          Text(value, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w700, color: AppTheme.ink, fontFeatures: [FontFeature.tabularFigures()])),
          Text(sub, maxLines: 2, style: const TextStyle(fontSize: 11, color: AppTheme.inkMuted)),
        ]),
      );
}

class _Green44 extends StatelessWidget {
  final String label;
  final VoidCallback? onTap;
  const _Green44(this.label, {required this.onTap});

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        semanticLabel: label,
        child: Container(
          height: 44,
          alignment: Alignment.center,
          decoration: ShapeDecoration(
            color: onTap == null ? AppTheme.inset : AppTheme.action,
            shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.circular(AppRadius.button)),
          ),
          child: Text(label,
              style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: onTap == null ? AppTheme.inkMuted : Colors.white)),
        ),
      );
}

class _Outline32 extends StatelessWidget {
  final String label;
  final VoidCallback onTap;
  const _Outline32(this.label, {required this.onTap});

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        semanticLabel: label,
        child: Container(
          height: 32,
          padding: const EdgeInsets.symmetric(horizontal: 12),
          alignment: Alignment.center,
          decoration: BoxDecoration(borderRadius: BorderRadius.circular(6), border: Border.all(color: AppTheme.ink, width: 1.5)),
          child: Text(label, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        ),
      );
}

class _Outline44 extends StatelessWidget {
  final String label;
  final VoidCallback onTap;
  const _Outline44(this.label, {required this.onTap});

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        semanticLabel: label,
        child: Container(
          height: 44,
          alignment: Alignment.center,
          decoration: const ShapeDecoration(
            shape: RoundedSuperellipseBorder(
              borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)),
              side: BorderSide(color: AppTheme.ink, width: 1.5),
            ),
          ),
          child: Text(label, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        ),
      );
}

/// «Descarregar o extrato»: PDF ou CSV com os pagamentos e a taxa.
class _StatementSheet extends ConsumerStatefulWidget {
  const _StatementSheet();

  @override
  ConsumerState<_StatementSheet> createState() => _StatementSheetState();
}

class _StatementSheetState extends ConsumerState<_StatementSheet> {
  String? _busy;

  Future<void> _go(String kind) async {
    setState(() => _busy = kind);
    try {
      final r = await exports.loadPartnerReport();
      // As taxas do próprio parceiro (Premium, país), para o que recebe mesmo.
      try {
        exportPartnerFee = await ref.read(partnerFeeConfigProvider.future);
      } catch (_) {}
      await files.loadLibrary();
      if (kind == 'pdf') {
        final bytes = await files.reportPdf(r, partnerSide: true);
        await files.deliverFile(bytes, files.reportFileName(r, 'pdf'), files.pdfMime);
      } else {
        final bytes = _csv(r);
        await files.deliverFile(bytes, files.reportFileName(r, 'csv'), 'text/csv');
      }
      if (mounted) Navigator.of(context).pop();
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível criar o extrato. Tenta novamente.')));
      }
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.fromLTRB(20, 4, 20, 20),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          const Text('Descarregar o extrato', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          const SizedBox(height: 2),
          const Text('Todos os pagamentos, com o que recebes já sem a taxa de serviço.', style: _meta),
          const SizedBox(height: 16),
          Row(children: [
            Expanded(child: _Btn52(_busy == 'csv' ? 'A criar…' : 'CSV', outlined: true, onTap: _busy == null ? () => _go('csv') : null)),
            const SizedBox(width: 10),
            Expanded(child: _Btn52(_busy == 'pdf' ? 'A criar…' : 'PDF', onTap: _busy == null ? () => _go('pdf') : null)),
          ]),
        ]),
      );
}

/// O extrato em CSV (separador «;», como o Excel em Portugal).
Uint8List _csv(exports.ReportData r) {
  String cell(Object? v) {
    final s = v is DateTime
        ? '${v.year}-${v.month.toString().padLeft(2, '0')}-${v.day.toString().padLeft(2, '0')}'
        : v is double
            ? v.toStringAsFixed(2).replaceAll('.', ',')
            : '${v ?? ''}';
    return s.contains(';') || s.contains('"') || s.contains('\n') ? '"${s.replaceAll('"', '""')}"' : s;
  }

  final lines = <String>[
    ['Data', 'Reserva', 'Cliente', 'Serviço', 'Tipo', 'Estado', 'Valor (€)', 'Taxa de serviço (€)', 'Recebido (€)'].join(';'),
    for (final p in r.payments)
      [p.paidAt ?? p.dueAt, p.bookingNumber, p.payer, p.service, p.type, p.status, p.amount, exports.partnerFeeOf(p.amount, p.total), exports.partnerNetOf(p.amount, p.total)].map(cell).join(';'),
  ];
  // BOM para o Excel ler os acentos.
  return Uint8List.fromList([0xEF, 0xBB, 0xBF, ...utf8.encode(lines.join('\r\n'))]);
}

// ---------------------------------------------------------------- contratos

class _Contracts extends ConsumerWidget {
  const _Contracts();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final all = ref.watch(partnerContractsProvider).value ?? const <PartnerContract>[];
    final fee = ref.watch(partnerFeeConfigProvider).value;
    // Sempre sem a taxa de serviço da À Nossa! (pedido 2026-12-20).
    double net(double v, double total) {
      if (fee == null || v <= 0) return v;
      final r = v - fee.feeForPayment(v, total > 0 ? total : v);
      return r < 0 ? 0 : r;
    }

    bool done(PartnerContract c) => c.status == 'completed' && c.paid + 0.009 >= c.total;
    final waiting = all.where((c) => c.status == 'awaiting_deposit').toList();
    final active = all.where((c) => c.status == 'confirmed' || (c.status == 'completed' && !done(c))).toList();
    final finished = all.where(done).toList()..sort((a, b) => (b.date ?? DateTime(0)).compareTo(a.date ?? DateTime(0)));
    final cancelled = all.where((c) => c.status.startsWith('cancelled') || c.status == 'expired').toList();
    final live = [...waiting, ...active];
    final total = live.fold<double>(0, (s, c) => s + net(c.total, c.total));
    final paid = live.fold<double>(0, (s, c) => s + net(c.paid, c.total));
    final lastDate = live.map((c) => c.date).whereType<DateTime>().fold<DateTime?>(null, (m, d) => m == null || d.isAfter(m) ? d : m);

    Widget row(PartnerContract c) {
      final (label, tone, steps) = switch (c.status) {
        'awaiting_deposit' => ('Aguarda o sinal', SoftTone.pending, 2),
        'confirmed' when c.paid + 0.009 >= c.total => ('Pago', SoftTone.green, 4),
        'confirmed' => ('Sinal pago', SoftTone.green, 3),
        'completed' when done(c) => ('Concluído', SoftTone.green, 4),
        'completed' => ('Falta o resto', SoftTone.pending, 3),
        _ => ('Cancelado', SoftTone.urgent, 0),
      };
      return _Row(
        lead: V2Avatar(c.couple, size: 44, imageUrl: c.coupleAvatarUrl),
        title: c.couple,
        sub: [c.title, if (c.date != null) _shortDate(c.date!)].join(', '),
        below: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          SoftPill(label, tone),
          if (steps > 0) ...[const SizedBox(height: 8), _Steps(steps)],
        ]),
        trailing: _Amount(net(c.total, c.total)),
        onTap: () => showPartnerContract(context, c),
      );
    }

    if (all.isEmpty) {
      return const Padding(
        padding: EdgeInsets.symmetric(vertical: 24),
        child: Text('Os contratos aparecem quando um cliente aceita uma proposta.', style: _meta),
      );
    }
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      _HighlightBox(children: [
        Text(lastDate == null ? 'CONTRATADO' : 'CONTRATADO ATÉ ${_monthsLong[lastDate.month - 1].toUpperCase()}', style: _label),
        const SizedBox(height: 4),
        Text(euros(total), style: _big40),
        const SizedBox(height: 8),
        AppProgressBar(value: total <= 0 ? 0 : (paid / total).clamp(0.0, 1.0)),
        const SizedBox(height: 4),
        Row(children: [
          Expanded(child: Text('Recebido ${euros(paid)}', style: _meta)),
          Text('Falta ${euros((total - paid).clamp(0, double.infinity))}', style: _meta),
        ]),
      ]),
      if (waiting.isNotEmpty) ...[_Title('Aguardam o sinal', count: waiting.length, top: 24), for (final c in waiting) row(c)],
      if (active.isNotEmpty) ...[_Title('Em vigor', count: active.length, top: 24), for (final c in active) row(c)],
      if (finished.isNotEmpty) ...[_Title('Concluídos', count: finished.length, top: 24), for (final c in finished.take(3)) row(c)],
      if (cancelled.isNotEmpty) ...[
        const SizedBox(height: 12),
        _Row(
          lead: const SizedBox.shrink(),
          title: 'Cancelados',
          sub: '${cancelled.length} ${cancelled.length == 1 ? 'contrato' : 'contratos'}',
          trailing: const Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted),
          onTap: () => context.push('/partner-contracts'),
        ),
      ],
      if (finished.length > 3) ...[
        const SizedBox(height: 12),
        _Outline44('Ver os ${finished.length}', onTap: () => context.push('/partner-contracts')),
      ],
    ]);
  }
}

class _Steps extends StatelessWidget {
  final int done;
  const _Steps(this.done);

  @override
  Widget build(BuildContext context) => Row(children: [
        for (var i = 0; i < 4; i++) ...[
          if (i > 0) const SizedBox(width: 4),
          Expanded(
            child: Container(
              height: 4,
              decoration: BoxDecoration(color: i < done ? AppTheme.action : const Color(0xFFE0E0E0), borderRadius: BorderRadius.circular(2)),
            ),
          ),
        ],
      ]);
}
