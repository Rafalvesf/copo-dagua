import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/home/home_providers.dart' show partnerFeeConfigProvider;
import '../../core/payments/fee_config.dart';
import '../../core/supabase/supabase_config.dart';
import '../partner_payments/screens/partner_earnings_screen.dart' show EarningPayment, earningPaymentsProvider;

/// A taxa paga e a taxa com o Premium num período (página Premium, mockups
/// «07 Ver o Premium» e «12 Cancelar», 2026-12-20).
class ProFees {
  final double fee; // taxa sem o Premium
  final double proFee; // taxa com o Premium
  final int bookings;
  const ProFees(this.fee, this.proFee, this.bookings);
  double get saving => (fee - proFee).clamp(0, double.infinity).toDouble();
  static const zero = ProFees(0, 0, 0);
}

/// A mesma taxa com os pontos a menos do Premium em cada escalão.
FeeConfig proFeeConfig(FeeConfig c, double discount) => c.copyWith(
      tiers: [for (final t in c.tiers) (upTo: t.upTo, pct: t.pct <= 0 ? 0.0 : (t.pct - discount).clamp(0, 100).toDouble())],
      flatPct: c.flatPct <= 0 ? 0 : (c.flatPct - discount).clamp(0, 100).toDouble(),
    );

ProFees proFeesFor(Iterable<EarningPayment> pays, FeeConfig cfg, double discount) {
  final pro = proFeeConfig(cfg, discount);
  var fee = 0.0, proFee = 0.0;
  final bookings = <String>{};
  for (final p in pays) {
    final total = p.bookingTotal > 0 ? p.bookingTotal : p.amount;
    fee += cfg.feeForPayment(p.amount, total);
    proFee += pro.feeForPayment(p.amount, total);
    bookings.add(p.bookingId);
  }
  return ProFees(fee, proFee, bookings.length);
}

/// Este mês e este ano, com os pagamentos já pagos.
final proFeesProvider = FutureProvider.autoDispose.family<({ProFees month, ProFees year}), double>((ref, discount) async {
  final pays = await ref.watch(earningPaymentsProvider.future);
  final cfg = await ref.watch(partnerFeeConfigProvider.future);
  final now = DateTime.now();
  final paid = pays.where((p) => p.status == 'paid' && p.paidAt != null);
  return (
    month: proFeesFor(paid.where((p) => p.paidAt!.year == now.year && p.paidAt!.month == now.month), cfg, discount),
    year: proFeesFor(paid.where((p) => p.paidAt!.year == now.year), cfg, discount),
  );
});

/// O limite do 1.º escalão (a taxa só conta até aí; 2 000 €).
final proTierUpToProvider = FutureProvider.autoDispose<double?>((ref) async {
  final cfg = await ref.watch(partnerFeeConfigProvider.future);
  return cfg.tiers.isEmpty ? null : cfg.tiers.first.upTo;
});

/// O que o parceiro pagou no destaque nos últimos 30 dias (migração 263).
/// null sem a migração ou sem destaque.
final promotionSpendProvider = FutureProvider.autoDispose<({int clicks, int promotions, double extra})?>((ref) async {
  try {
    final rows = await supabase.rpc('my_promotion_spend') as List;
    if (rows.isEmpty) return null;
    final r = rows.first as Map;
    return (
      clicks: (r['clicks_30d'] as num?)?.toInt() ?? 0,
      promotions: (r['promotions'] as num?)?.toInt() ?? 0,
      extra: (r['extra_30d'] as num?)?.toDouble() ?? 0,
    );
  } catch (_) {
    return null;
  }
});

/// Guarda o «Porquê?» de quem cancela (opcional; migração 263).
Future<void> saveProCancelReason(String reason) async {
  try {
    await supabase.from('partner_pro_cancel_reasons').insert({'reason': reason});
  } catch (_) {}
}
