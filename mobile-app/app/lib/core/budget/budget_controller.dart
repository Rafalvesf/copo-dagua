import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../models/models.dart';
import '../supabase/supabase_config.dart';
import '../event/event_controller.dart';
import '../home/home_providers.dart' show organizerFeeConfigProvider, totalWithCommission;
import '../payments/fee_config.dart' show FeeConfig;

class BudgetState {
  final bool loading;
  final Budget? budget;

  const BudgetState({this.loading = false, this.budget});

  BudgetState copyWith({bool? loading, Budget? budget}) {
    return BudgetState(
      loading: loading ?? this.loading,
      budget: budget ?? this.budget,
    );
  }
}

BudgetCategory _categoryFromRow(Map<String, dynamic> row) => BudgetCategory(
  name: row['name'] as String,
  amount: (row['amount'] as num).toDouble(),
  partnerCategory: (row['partner_category'] as String?) == null
      ? null
      : PartnerCategory.values.byName(row['partner_category'] as String),
  allocated: (row['allocated'] as num).toDouble(),
);

/// Liga-se às tabelas reais `budgets`/`budget_categories`
/// (`database/migrations/033_budget.sql`) — substitui
/// `MockBackend.getBudget/updateBudgetTotal`. `.maybeSingle()` em vez
/// de `.single()` de propósito: um casamento real recém-criado ainda
/// não tem nenhuma linha em `budgets` (o mock antigo, ao contrário,
/// tinha sempre uma pré-semeada) — sem isto, o ecrã ficava preso a
/// carregar para sempre para qualquer casamento novo (bug real
/// reportado: "a página orçamento fica a carregar infinitamente").
/// `budget == null` nunca acontece depois de carregado: um casamento
/// sem `budgets` ainda gera um [Budget] com o total semeado a partir de
/// `events.estimated_budget` (ou 0€, se também não existir) em vez de
/// ficar por resolver.
class BudgetController extends Notifier<BudgetState> {
  String? currentEventId;

  @override
  BudgetState build() {
    final event = ref.watch(eventControllerProvider.select((s) => s.event));
    currentEventId = event?.id;
    if (event != null) {
      Future.microtask(() => load(event));
    }
    return const BudgetState();
  }

  Future<void> load(Event event) async {
    state = state.copyWith(loading: true);
    // Tudo ao mesmo tempo (2026-11-09: início do organizador lento).
    final rowF = supabase.from('budgets').select().eq('wedding_id', event.id).maybeSingle().then((r) => r);
    final categoryF = supabase
        .from('budget_categories')
        .select()
        .eq('wedding_id', event.id)
        .order('position', ascending: true)
        .then((r) => r);
    final paymentsF = _appPaymentsByCategory(event.id)
        .then<Map<(String, String), double>?>((m) => m, onError: (_) => null);
    final row = await rowF;
    final categoryRows = await categoryF;

    double total;
    if (row != null) {
      total = (row['total'] as num).toDouble();
    } else {
      // Sem nenhuma linha em `budgets` ainda — semeia a partir do
      // "orçamento estimado" já dado no onboarding
      // (`events.estimated_budget`, `wedding_controller.dart#create`)
      // em vez de mostrar sempre 0€. Pedido explícito do utilizador: "o
      // orçamento foi colocado no onboarding mas não ficou atualizado
      // no orçamento dentro da app" — as duas telas mostravam o mesmo
      // conceito ("orçamento total") a partir de duas tabelas nunca
      // ligadas uma à outra.
      total = event.estimatedBudget ?? 0;
      if (total > 0) {
        await supabase.from('budgets').upsert({'wedding_id': event.id, 'total': total});
      }
    }

    final categories = categoryRows.map(_categoryFromRow).toList();
    // Pagamentos feitos na app (sinais e restantes) entram no "Gasto" —
    // pedido 2026-10-17: "o orçamento não mudou, mesmo depois de eu ter
    // pago os sinais". Antes o orçamento só somava valores escritos à mão.
    // Sem acesso aos pagamentos: fica só o que foi escrito à mão.
    final appPayments = await paymentsF;
    if (appPayments != null) _mergeAppPayments(categories, appPayments);

    state = BudgetState(
      loading: false,
      budget: Budget(
        eventId: event.id,
        total: total,
        categories: categories,
      ),
    );
  }

  /// Volta a ler (ex.: ao abrir o Orçamento depois de pagar um sinal).
  Future<void> reload() async {
    final event = ref.read(eventControllerProvider).event;
    if (event != null) await load(event);
  }

  static PartnerCategory? _enumForSlug(String slug) => switch (slug) {
        'venue' => PartnerCategory.venue,
        'catering' => PartnerCategory.catering,
        'photography' => PartnerCategory.photography,
        'music_dj' || 'bands_musicians' => PartnerCategory.music,
        'flowers_decor' => PartnerCategory.decoration,
        _ => null,
      };

  /// Valor das reservas da app por categoria do parceiro: `(slug, rótulo) → €`.
  /// Reserva ativa (proposta aceite, paga ou concluída) conta pelo valor
  /// contratado; cancelada conta só pelo que chegou a ser pago
  /// (2026-11-01: "o orçamento não atualiza quando foi contratada na app").
  Future<Map<(String, String), double>> _appPaymentsByCategory(String eventId) async {
    final bookingRows = await supabase
        .from('bookings')
        .select('id, status, total_amount, deposit_amount, partner_profiles(partner_profile_categories(partner_categories(slug, label_pt)))')
        .eq('wedding_id', eventId);
    const active = {'awaiting_deposit', 'confirmed', 'payment_overdue', 'disputed', 'completed'};
    // Com a taxa de serviço (pedido do Rafael, 2026-12-14): o gasto é o que
    // pagam de facto, como nos cartões de pagar e nas Reservas.
    FeeConfig fee;
    try {
      fee = await ref.read(organizerFeeConfigProvider.future);
    } catch (_) {
      fee = const FeeConfig();
    }
    final categoryOf = <String, (String, String)>{};
    final totals = <(String, String), double>{};
    final cancelled = <String>[];
    for (final r in (bookingRows as List).cast<Map<String, dynamic>>()) {
      final links = ((r['partner_profiles'] as Map<String, dynamic>?)?['partner_profile_categories'] as List?) ?? const [];
      final first = links.isEmpty ? null : (links.first as Map<String, dynamic>)['partner_categories'] as Map<String, dynamic>?;
      final key = ((first?['slug'] as String?) ?? 'other', (first?['label_pt'] as String?) ?? 'Outros');
      final id = r['id'] as String;
      categoryOf[id] = key;
      if (active.contains(r['status'])) {
        final total = (r['total_amount'] as num?)?.toDouble() ?? 0;
        final deposit = (r['deposit_amount'] as num?)?.toDouble();
        totals[key] = (totals[key] ?? 0) + (total > 0 ? totalWithCommission(total, deposit, fee.effectivePct(total)) : 0);
      } else {
        cancelled.add(id);
      }
    }
    if (cancelled.isEmpty) return totals;
    final paymentRows = await supabase
        .from('payments')
        .select('booking_id, amount, refunded_amount, status')
        .inFilter('booking_id', cancelled)
        .inFilter('status', ['paid', 'refunded']);
    for (final p in (paymentRows as List).cast<Map<String, dynamic>>()) {
      final key = categoryOf[p['booking_id'] as String];
      if (key == null) continue;
      final kept = (p['amount'] as num).toDouble() - ((p['refunded_amount'] as num?)?.toDouble() ?? 0);
      if (kept > 0) totals[key] = (totals[key] ?? 0) + kept;
    }
    return totals;
  }

  /// Soma o pago na app à categoria correspondente (pela categoria de
  /// parceiro ou pelo nome); sem categoria, cria uma só de leitura.
  void _mergeAppPayments(List<BudgetCategory> categories, Map<(String, String), double> paid) {
    for (final entry in paid.entries) {
      final (slug, label) = entry.key;
      final kind = _enumForSlug(slug);
      var i = categories.indexWhere((c) => kind != null && c.partnerCategory == kind);
      if (i < 0) i = categories.indexWhere((c) => c.name.toLowerCase() == label.toLowerCase());
      if (i >= 0) {
        final c = categories[i];
        categories[i] = BudgetCategory(
          name: c.name,
          amount: c.amount + entry.value,
          partnerCategory: c.partnerCategory,
          allocated: c.allocated,
        );
      } else {
        categories.add(BudgetCategory(name: kind?.label ?? label, amount: entry.value, partnerCategory: kind));
      }
    }
  }

  /// Verba de uma categoria (`budget_categories.allocated`), pela
  /// folha de detalhe da categoria em Orçamento.
  Future<void> updateAllocated(String categoryName, double allocated) async {
    final eventId = currentEventId;
    final current = state.budget;
    if (eventId == null || current == null) return;
    final updated = await supabase
        .from('budget_categories')
        .update({'allocated': allocated})
        .eq('wedding_id', eventId)
        .eq('name', categoryName)
        .select('id');
    if ((updated as List).isEmpty) {
      // Categoria que só existia pelos pagamentos feitos na app.
      final c = current.categories.where((c) => c.name == categoryName).firstOrNull;
      await supabase.from('budget_categories').insert({
        'wedding_id': eventId,
        'name': categoryName,
        'partner_category': c?.partnerCategory?.name,
        'amount': 0,
        'allocated': allocated,
        'position': current.categories.length,
      });
    }
    state = state.copyWith(
      budget: Budget(
        eventId: eventId,
        total: current.total,
        categories: [
          for (final c in current.categories)
            c.name == categoryName
                ? BudgetCategory(
                    name: c.name,
                    amount: c.amount,
                    partnerCategory: c.partnerCategory,
                    allocated: allocated,
                  )
                : c,
        ],
      ),
    );
  }

  Future<void> updateTotal(double total) async {
    final eventId = currentEventId;
    if (eventId == null) return;
    await supabase.from('budgets').upsert({
      'wedding_id': eventId,
      'total': total,
      'updated_at': DateTime.now().toIso8601String(),
    });
    final current = state.budget;
    if (current == null) return;
    state = state.copyWith(
      budget: Budget(eventId: eventId, total: total, categories: current.categories),
    );
  }
}

final budgetControllerProvider =
    NotifierProvider<BudgetController, BudgetState>(BudgetController.new);
