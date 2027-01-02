import 'package:flutter/foundation.dart';
import 'package:supabase_flutter/supabase_flutter.dart' show PostgrestException;

import '../models/models.dart';
import '../partner_app/extra_layout.dart';
import '../supabase/supabase_config.dart';

/// Reservar mesa num restaurante (mockups 18, 16b, 17–17f e 20; migração
/// 274): o dia e a hora, as pessoas e quem paga, os menus por quantidade,
/// os extras de cada menu e o «Para dividir». Fica tudo aqui até ao fim
/// (Pagar, Pagar mais tarde ou Guardar e reservar), que reserva de uma vez.
class TableDraft extends ChangeNotifier {
  final String partnerId;
  final String partnerName;
  final String? partnerImage;

  DateTime date;
  String time;
  int people;
  bool eachPays;

  /// O evento que já tenho (21), ou um novo «Jantar na …».
  Event? event;

  /// 'ok' | 'group' | 'request' — da `table_slot_status`.
  String slot;
  int groupThreshold;

  /// «Grupos só com menu de grupo» (P4).
  bool groupMenusOnly;

  /// Depois de reservar (20): o que a `reserve_table` devolveu.
  TableReserveResult? result;

  /// Saiu do fluxo pelo «×» (17i): a página do restaurante volta ao normal.
  bool cancelled = false;

  /// Menus por quantidade, pela ordem dos menus do restaurante.
  final Map<String, int> menus = {};

  /// Extras de cada menu (o que se junta a esse menu).
  final Map<String, Map<String, int>> menuExtras = {};

  /// Alergias de cada menu, uma por unidade (a 1.ª do 1.º menu é a minha).
  final Map<String, List<String>> allergies = {};

  /// «Para dividir»: vem para a mesa e divide-se por quem o escolhe.
  final Map<String, int> split = {};

  TableDraft({
    required this.partnerId,
    required this.partnerName,
    this.partnerImage,
    required this.date,
    required this.time,
    required this.people,
    required this.eachPays,
    this.event,
    this.slot = 'ok',
    this.groupThreshold = 9,
    this.groupMenusOnly = false,
  });

  bool get isGroup => people >= groupThreshold;
  String get eventName => event?.displayNames ?? 'Jantar na $partnerName';

  int get menuCount => menus.values.fold(0, (a, b) => a + b);
  int get extrasCount =>
      menuExtras.values.fold<int>(0, (a, m) => a + m.values.fold(0, (x, y) => x + y)) + split.values.fold(0, (a, b) => a + b);

  void setMenu(String packageId, int qty) {
    if (qty <= 0) {
      menus.remove(packageId);
      menuExtras.remove(packageId);
      allergies.remove(packageId);
    } else {
      menus[packageId] = qty;
    }
    notifyListeners();
  }

  void setMenuExtra(String packageId, String extraId, int qty) {
    final m = menuExtras.putIfAbsent(packageId, () => {});
    if (qty <= 0) {
      m.remove(extraId);
    } else {
      m[extraId] = qty;
    }
    notifyListeners();
  }

  void setSplit(String extraId, int qty) {
    if (qty <= 0) {
      split.remove(extraId);
    } else {
      split[extraId] = qty;
    }
    notifyListeners();
  }

  void setAllergy(String packageId, int index, String text) {
    final l = allergies.putIfAbsent(packageId, () => []);
    while (l.length <= index) {
      l.add('');
    }
    l[index] = text;
    notifyListeners();
  }

  void touch() => notifyListeners();

  /// O preço de um menu nesta reserva (o de grupo nos grupos, 269).
  static double menuPrice(ServicePackage p, bool group) => p.isGroup && group && p.groupPrice != null ? p.groupPrice! : p.price;

  /// Quanto se paga por um extra de um menu: o que vem incluído não se paga
  /// (um por pessoa, ou à discrição) — a mesma conta da `_apply_table_draft`.
  static double extraCharge(ServiceExtra e, int qty, int menus, String? mode) => switch (mode) {
        'open' => 0,
        'per_person' => (qty - menus).clamp(0, 999) * e.price,
        _ => qty * e.price,
      };

  double menusTotal(List<ServicePackage> packages) {
    var t = 0.0;
    for (final p in packages) {
      t += (menus[p.id] ?? 0) * menuPrice(p, isGroup);
    }
    return t;
  }

  double extrasTotal(List<ServicePackage> packages, List<ServiceExtra> extras, ExtraLayout layout, List<PackageLink> links) {
    var t = 0.0;
    for (final p in packages) {
      final n = menus[p.id] ?? 0;
      if (n == 0) continue;
      for (final en in (menuExtras[p.id] ?? const <String, int>{}).entries) {
        final e = extras.where((x) => x.id == en.key).firstOrNull;
        if (e == null) continue;
        t += extraCharge(e, en.value, n, layout.includedMode(e.id, p.id, links, isGroup: isGroup));
      }
    }
    return t;
  }

  double splitTotal(List<ServiceExtra> extras) {
    var t = 0.0;
    for (final en in split.entries) {
      final e = extras.where((x) => x.id == en.key).firstOrNull;
      if (e != null) t += en.value * e.price;
    }
    return t;
  }

  String get hhmm => time;

  Map<String, dynamic> toJson(List<ServicePackage> order) => {
        'menus': [
          for (final p in order)
            if ((menus[p.id] ?? 0) > 0)
              {
                'package_id': p.id,
                'qty': menus[p.id],
                'allergies': allergies[p.id] ?? const <String>[],
                'extras': [
                  for (final e in (menuExtras[p.id] ?? const <String, int>{}).entries)
                    if (e.value > 0) {'extra_id': e.key, 'qty': e.value},
                ],
              },
        ],
        'split': [
          for (final e in split.entries)
            if (e.value > 0) {'extra_id': e.key, 'qty': e.value},
        ],
      };
}

/// O que a página dos menus abertos (17–20) recebe.
class TableChooseArgs {
  final TableDraft draft;
  final List<ServicePackage> menus;
  const TableChooseArgs({required this.draft, required this.menus});
}

/// O que a `reserve_table` devolve.
class TableReserveResult {
  final String status; // 'confirmed' | 'pending'
  final String? bookingId;
  final String? quoteId;
  final String? paymentId;
  final double amount;
  final DateTime? payOpensOn;
  final DateTime? payUntil;
  /// Em cima da hora (menos de 2 dias): paga-se já.
  final bool payNow;
  /// Até quando a mesa fica guardada à espera do pagamento (15 min).
  final DateTime? holdUntil;
  const TableReserveResult({
    required this.status,
    this.bookingId,
    this.quoteId,
    this.paymentId,
    this.amount = 0,
    this.payOpensOn,
    this.payUntil,
    this.payNow = false,
    this.holdUntil,
  });

  bool get confirmed => status == 'confirmed';
}

class TableReserveError implements Exception {
  final String message;
  const TableReserveError(this.message);
  @override
  String toString() => message;
}

String _ymd(DateTime d) => '${d.year.toString().padLeft(4, '0')}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';

/// Há lugar? 'ok', 'group', 'request' ou 'no_room' (274). Antes da
/// migração, 'request'.
Future<({String status, int threshold, bool groupMenusOnly})> tableSlotStatus(
    String partnerId, DateTime date, String time, int people) async {
  try {
    final r = await supabase.rpc('table_slot_status', params: {
      'p_partner_id': partnerId,
      'p_date': _ymd(date),
      'p_time': time,
      'p_people': people,
    });
    if (r is Map) {
      return (
        status: r['status'] as String? ?? 'request',
        threshold: (r['threshold'] as num?)?.toInt() ?? 9,
        groupMenusOnly: r['group_menus_only'] == true,
      );
    }
  } catch (_) {}
  return (status: 'request', threshold: 9, groupMenusOnly: false);
}

/// Reserva a mesa com tudo o que se escolheu (274). Repetir atualiza a
/// mesma reserva.
Future<TableReserveResult> reserveTable(TableDraft d, List<ServicePackage> order) async {
  final e = d.event;
  if (e == null) throw const TableReserveError('Falta o evento.');
  try {
    final r = await supabase.rpc('reserve_table', params: {
      'p_partner_id': d.partnerId,
      'p_wedding_id': e.id,
      'p_event_date': _ymd(d.date),
      'p_time': d.time,
      'p_people': d.people,
      'p_payer_mode': d.eachPays ? 'each' : 'organizer',
      'p_draft': d.toJson(order),
    });
    if (r is! Map) throw const TableReserveError('Não foi possível reservar a mesa.');
    return TableReserveResult(
      status: r['status'] as String? ?? 'pending',
      bookingId: r['booking_id'] as String?,
      quoteId: r['quote_id'] as String?,
      paymentId: r['payment_id'] as String?,
      amount: (r['amount'] as num?)?.toDouble() ?? 0,
      payOpensOn: DateTime.tryParse('${r['pay_opens_on'] ?? ''}'),
      payUntil: DateTime.tryParse('${r['pay_until'] ?? ''}')?.toLocal(),
      payNow: r['pay_now'] == true,
      holdUntil: DateTime.tryParse('${r['hold_until'] ?? ''}')?.toLocal(),
    );
  } on PostgrestException catch (x) {
    throw TableReserveError(switch (x.message) {
      'no_room' => 'Já não há lugar a essa hora. Escolhe outra.',
      'too_late' => 'Reserva-se até 30 min antes. Escolhe outra hora.',
      'closed' => 'Os menus desta reserva já fecharam.',
      'group_only' => 'Há um menu só para grupos.',
      'too_many_menus' => 'Há mais menus do que pessoas.',
      'needs_request' => 'Com essas pessoas, a ${d.partnerName} tem de aceitar. Cancela e faz um pedido novo.',
      'already_paid' => 'Já há pagamentos nesta reserva: o dia e as pessoas mudam-se na conversa.',
      'no_menus' => 'Este restaurante ainda não tem menus.',
      'partner_unavailable' => 'Este restaurante não está disponível.',
      _ => x.code == 'PGRST202' || x.code == '42883'
          ? 'Falta atualizar a base de dados (migração 274).'
          : 'Não foi possível reservar a mesa. Tenta outra vez.',
    });
  }
}
