import 'package:flutter_riverpod/flutter_riverpod.dart';

/// O menu que escolhi na página do restaurante antes de reservar (pedido
/// 2026-12-19, opção 1: «Reservar com este menu»). Fica por parceiro e vem
/// já escolhido para mim quando abro «Escolher menu e pagar».
class MenuPrepick extends Notifier<Map<String, String>> {
  @override
  Map<String, String> build() => const {};

  void set(String partnerId, String packageId) => state = {...state, partnerId: packageId};

  void clear(String partnerId) => state = {...state}..remove(partnerId);
}

final menuPrepickProvider = NotifierProvider<MenuPrepick, Map<String, String>>(MenuPrepick.new);
