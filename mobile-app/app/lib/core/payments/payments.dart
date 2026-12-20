import 'dart:math' show Random;
import 'package:flutter/widgets.dart' show BuildContext;
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:supabase_flutter/supabase_flutter.dart' show FunctionException, FunctionResponse;

import '../supabase/supabase_config.dart';
import '../home/home_providers.dart' show CheckoutUnavailable;

/// 191: o «sinal» desta reserva é o valor todo (categorias sem sinal —
/// restaurantes, flores, bolos…): paga-se tudo de uma vez.
final paymentIsFullProvider = FutureProvider.autoDispose.family<bool, String>((ref, paymentId) async {
  try {
    final r = await supabase.from('payments').select('type, bookings(total_amount, deposit_amount)').eq('id', paymentId).maybeSingle();
    final b = r?['bookings'] as Map?;
    if (r?['type'] != 'deposit' || b == null) return false;
    final total = (b['total_amount'] as num?)?.toDouble() ?? 0;
    final dep = (b['deposit_amount'] as num?)?.toDouble() ?? 0;
    return total > 0 && dep >= total;
  } catch (_) {
    return false;
  }
});

/// Métodos do ecrã de seleção (têm de estar ativos na conta Stripe).
/// [wallet] só aparece quando o telemóvel tem Apple Pay ou Google Pay.
enum PayMethod {
  wallet('wallet', 'Apple Pay ou Google Pay', 'Pagas com o cartão guardado no telemóvel'),
  card('card', 'Cartão', 'Visa, Mastercard e outros cartões'),
  mbWay('mb_way', 'MB WAY', 'Recebes o pedido na app MB WAY e aprovas'),
  multibanco('multibanco', 'Multibanco', 'Referência para pagar no multibanco ou homebanking');

  final String code;
  final String label;
  final String hint;
  const PayMethod(this.code, this.label, this.hint);
}

/// O que o ecrã de pagamento precisa de saber, vindo de quem o abre.
class PayArgs {
  final String paymentId;
  final String partnerName;

  /// `deposit` ou `final_payment`.
  final String kind;

  /// Valor a cobrar (já com a comissão) — só para mostrar antes de criar
  /// o pagamento; depois vale o valor devolvido pela Stripe.
  final double amount;

  /// Valor sem a taxa de serviço (reservas): mostra "Sinal" + "Taxa de
  /// serviço" + "Total" na folha de pagamento. `null` = só o total.
  final double? baseAmount;

  /// "Falar com {parceiro}" no fim do pagamento (mockup "Sinal pago").
  final void Function(BuildContext context)? onChat;

  // Bilhetes, prendas e Premium (2026-11-09: "sempre embutido na app,
  // nunca com link"): o mesmo ecrã de pagamento, com outra origem.
  final Future<PaymentIntentInfo> Function(PayMethod method, {String? phone, String? paymentMethodId})? create;

  /// Migração 181: a taxa de serviço segue o país do cartão (reservas e
  /// presentes da Loja; bilhetes e Pro não).
  final bool cardFee;
  final Future<(String, MultibancoRef?)> Function()? state;
  final List<PayMethod>? methods;
  final void Function(BuildContext context)? onPaid;
  final String? titleOverride;
  final String Function(String code)? errorText;

  /// Texto do botão do cartão em vez de «Pagar X» (Premium grátis com
  /// cartão, migração 209: «Começar 3 meses grátis»).
  final String? actionLabel;

  /// Passo do popup quando o pagamento vem depois de outro passo (extras,
  /// menus): mostra a barra «2 DE 2» e o voltar, que fecha com `'back'`.
  final (int, int)? step;

  const PayArgs({
    required this.paymentId,
    required this.partnerName,
    required this.kind,
    required this.amount,
    this.baseAmount,
    this.onChat,
    this.create,
    this.state,
    this.methods,
    this.onPaid,
    this.titleOverride,
    this.errorText,
    this.cardFee = false,
    this.actionLabel,
    this.step,
  });

  /// Reserva (sinal ou restante) — tem regra de cancelamento.
  bool get isBooking => create == null;

  /// A parte de um convidado quando «cada um paga o seu» (190).
  bool get isGuestShare => kind == 'guest_share';

  bool get feeByCard => isBooking || cardFee;

  String get title => titleOverride ?? (kind == 'deposit' ? 'Sinal' : isGuestShare ? 'A tua parte' : 'Restante');

  Future<PaymentIntentInfo> createIntent(PayMethod method, {String? phone, String? paymentMethodId}) =>
      create != null
          ? create!(method, phone: phone, paymentMethodId: paymentMethodId)
          : createPaymentIntent(paymentId, method, phone: phone, paymentMethodId: paymentMethodId);

  Future<(String, MultibancoRef?)> currentState() => state != null ? state!() : paymentState(paymentId);

  String error(String code) => errorText?.call(code) ?? payErrorMessage(code);
}

class MultibancoRef {
  final String entity;
  final String reference;
  final DateTime? expiresAt;
  final int? amountCents;
  const MultibancoRef({required this.entity, required this.reference, this.expiresAt, this.amountCents});

  static MultibancoRef? fromJson(Object? j, {int? amountCents}) {
    if (j is! Map) return null;
    final e = j['entity']?.toString();
    final r = j['reference']?.toString();
    if (e == null || r == null) return null;
    final exp = j['expires_at'];
    return MultibancoRef(
      entity: e,
      reference: r,
      expiresAt: exp is num ? DateTime.fromMillisecondsSinceEpoch(exp.toInt() * 1000) : null,
      amountCents: (j['amount_cents'] as num?)?.toInt() ?? amountCents,
    );
  }
}

/// Resposta das funções de pagamento dentro da app (mesmo formato em todas).
PaymentIntentInfo paymentIntentInfoFromJson(Map<String, dynamic> d) {
  final cents = (d['amount_cents'] as num).toInt();
  return PaymentIntentInfo(
    status: d['status'] as String?,
    clientSecret: d['client_secret'] as String,
    publishableKey: d['publishable_key'] as String,
    amountCents: cents,
    email: d['email'] as String?,
    multibanco: MultibancoRef.fromJson(d['multibanco'], amountCents: cents),
    baseAmountCents: (d['base_amount_cents'] as num?)?.toInt(),
    cardRegion: d['card_region'] as String?,
    feeDiscountPct: (d['fee_discount_pct'] as num?)?.toDouble() ?? 0,
    feeDiscountPoints: (d['fee_discount_points'] as num?)?.toDouble() ?? 0,
    feeDiscountKind: d['fee_discount_kind'] as String?,
    feePctNow: (d['fee_pct_now'] as num?)?.toDouble(),
    feeFixedCents: (d['fee_fixed_cents'] as num?)?.toInt(),
  );
}

/// Chama uma função que devolve um PaymentIntent; erros como [CheckoutUnavailable].
Future<Map<String, dynamic>> invokePayFunction(String name, Map<String, dynamic> body) async {
  try {
    final res = await supabase.functions.invoke(name, body: body);
    return (res.data as Map).cast<String, dynamic>();
  } on FunctionException catch (e) {
    final d = e.details;
    throw CheckoutUnavailable(d is Map ? (d['error'] as String? ?? 'unknown_error') : 'unknown_error');
  }
}

/// Estado no formato do ecrã de pagamento a partir de `{state, entity, …}`.
(String, MultibancoRef?) payStateFromJson(Map<String, dynamic> d) {
  final s = d['state'] as String? ?? 'open';
  return (s, s == 'awaiting_multibanco' ? MultibancoRef.fromJson(d) : null);
}

class PaymentIntentInfo {
  final String? status;
  final String clientSecret;
  final String publishableKey;
  final int amountCents;
  final String? email;
  final MultibancoRef? multibanco;

  /// Migração 181: valor com a taxa base (cartão europeu) e região do
  /// cartão (`EEA`, `GB`, `OTHER`).
  final int? baseAmountCents;
  final String? cardRegion;

  /// 193: desconto na taxa de serviço (1.ª transação ou convites), em %.
  final double feeDiscountPct;

  /// 210: prémio de convites — pontos tirados à percentagem da taxa
  /// (4 % + 1 € → 2 % + 1 €).
  final double feeDiscountPoints;

  /// `invite` (prémio de convites, metade da taxa; migração 264) ou `welcome`.
  final String? feeDiscountKind;

  /// A taxa desta transação: percentagem (ex.: 2) e valor fixo (1 €).
  final double? feePctNow;
  final int? feeFixedCents;
  const PaymentIntentInfo({
    this.status,
    required this.clientSecret,
    required this.publishableKey,
    required this.amountCents,
    this.email,
    this.multibanco,
    this.baseAmountCents,
    this.cardRegion,
    this.feeDiscountPct = 0,
    this.feeDiscountPoints = 0,
    this.feeDiscountKind,
    this.feePctNow,
    this.feeFixedCents,
  });
}

/// `create-payment-intent`: um PaymentIntent para o método escolhido.
/// Erros legíveis chegam como [CheckoutUnavailable] (`method_unavailable`,
/// `partner_not_onboarded`, `invalid_state`, `processing`, `not_configured`).
///
/// Idempotente (2026-11-25): dois toques iguais enquanto o primeiro ainda
/// está a caminho recebem o mesmo pedido, e cada tentativa leva uma chave
/// (`idempotency_key`) para a Stripe não criar dois pagamentos.
final Map<String, Future<PaymentIntentInfo>> _inFlightIntents = {};

Future<PaymentIntentInfo> createPaymentIntent(String paymentId, PayMethod method, {String? phone, String? paymentMethodId}) {
  final k = '$paymentId|${method.code}|${phone ?? ''}|${paymentMethodId ?? ''}';
  return _inFlightIntents[k] ??= _createPaymentIntent(paymentId, method, phone: phone, paymentMethodId: paymentMethodId, key: _idemKey())
      .whenComplete(() => _inFlightIntents.remove(k));
}

String _idemKey() {
  final r = Random.secure();
  return List.generate(24, (_) => r.nextInt(16).toRadixString(16)).join();
}

Future<PaymentIntentInfo> _createPaymentIntent(String paymentId, PayMethod method, {String? phone, String? paymentMethodId, required String key}) async {
  final FunctionResponse res;
  try {
    res = await supabase.functions.invoke(
      'create-payment-intent',
      body: {
        'payment_id': paymentId,
        'method': method.code,
        'idempotency_key': key,
        if (phone != null) 'phone': phone,
        if (paymentMethodId != null) 'payment_method': paymentMethodId,
      },
    );
  } on FunctionException catch (e) {
    final d = e.details;
    final code = d is Map ? d['error'] as String? : null;
    throw CheckoutUnavailable(code ?? 'unknown_error');
  }
  final d = res.data as Map<String, dynamic>;
  final cents = (d['amount_cents'] as num).toInt();
  return PaymentIntentInfo(
    status: d['status'] as String?,
    clientSecret: d['client_secret'] as String,
    publishableKey: d['publishable_key'] as String,
    amountCents: cents,
    email: d['email'] as String?,
    multibanco: MultibancoRef.fromJson(d['multibanco'], amountCents: cents),
    baseAmountCents: (d['base_amount_cents'] as num?)?.toInt(),
    cardRegion: d['card_region'] as String?,
    feeDiscountPct: (d['fee_discount_pct'] as num?)?.toDouble() ?? 0,
    feeDiscountPoints: (d['fee_discount_points'] as num?)?.toDouble() ?? 0,
    feeDiscountKind: d['fee_discount_kind'] as String?,
    feePctNow: (d['fee_pct_now'] as num?)?.toDouble(),
    feeFixedCents: (d['fee_fixed_cents'] as num?)?.toInt(),
  );
}

/// Chave pública da Stripe (para preparar os campos do cartão e ver se há
/// Apple Pay / Google Pay antes de criar o pagamento). `null` se falhar.
///
/// Guardada em memória (2026-11-25: «demora bastante a aparecer o Apple
/// Pay»): só o 1.º pedido vai ao servidor; [prewarmPayments] pede-a antes
/// de se tocar em pagar.
Future<String?>? _pkFuture;

Future<String?> stripePublishableKey() {
  final f = _pkFuture ??= _fetchPk();
  return f.then((v) {
    if (v == null) _pkFuture = null; // falhou: tenta outra vez da próxima
    return v;
  });
}

Future<String?> _fetchPk() async {
  try {
    final res = await supabase.functions.invoke('create-payment-intent', body: {'method': 'config'});
    final d = res.data;
    return d is Map ? d['publishable_key'] as String? : null;
  } catch (_) {
    return null;
  }
}

/// Antes de abrir um pagamento (bilhetes, reservas): a chave já fica pronta.
void prewarmPayments() {
  stripePublishableKey();
}

/// Estado real de um pagamento: pergunta à Stripe (`sync-checkout-payment`,
/// confirma se já foi pago) e lê a base de dados.
/// Devolve `paid`, `processing`, `awaiting_multibanco` (com [MultibancoRef]) ou `open`.
Future<(String, MultibancoRef?)> paymentState(String paymentId) async {
  Map? state;
  try {
    final res = await supabase.functions.invoke('sync-checkout-payment', body: {
      'payment_ids': [paymentId],
    });
    final d = res.data;
    if (d is Map && d['states'] is Map) state = (d['states'] as Map)[paymentId] as Map?;
  } catch (_) {}
  try {
    final row = await supabase.from('payments').select('status').eq('id', paymentId).maybeSingle();
    if (row?['status'] == 'paid') return ('paid', null);
  } catch (_) {}
  final s = state?['state'] as String? ?? 'open';
  if (s == 'awaiting_multibanco') return (s, MultibancoRef.fromJson(state));
  return (s, null);
}

String payErrorMessage(String code) => switch (code) {
  'partner_not_onboarded' =>
    'Este parceiro ainda não ativou os pagamentos. Fica por pagar até ele concluir a configuração.',
  'invalid_state' => 'Este pagamento já está feito.',
  'processing' => 'Já há um pagamento a ser processado. Aguarda uns minutos.',
  'method_unavailable' => 'Este método ainda não está disponível. Escolhe outro.',
  'invalid_phone' => 'O número de telemóvel não é válido.',
  'declined' => 'O MB WAY recusou o pedido. Confirma o número e se tens o MB WAY ativo.',
  'not_configured' => 'Os pagamentos na app ainda estão a ser configurados.',
  'not_open_yet' => 'Este pagamento só abre 6 dias antes do prazo. Avisamos-te quando abrir.',
  'method_not_allowed' => 'Nas reservas só dá para pagar com cartão, Apple Pay ou Google Pay.',
  _ => 'Não foi possível iniciar o pagamento. Tenta novamente.',
};

const _monthsShort = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/// «7 mai»: dia e mês curtos, para prazos de pagamento.
String payDay(DateTime d) => '${d.day} ${_monthsShort[d.month - 1]}';
