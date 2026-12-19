import 'package:shared_preferences/shared_preferences.dart';

/// O menu que escolhi na página do restaurante antes de reservar (pedido
/// 2026-12-19, opção 1: «Reservar com este menu»). Fica guardado no
/// telemóvel (também depois de recarregar), por restaurante, e vem já
/// escolhido para mim quando abro «Escolher menu e pagar».
String _key(String partnerId) => 'menu_prepick_$partnerId';

Future<void> saveMenuPrepick(String partnerId, String packageId) async {
  try {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_key(partnerId), packageId);
  } catch (_) {}
}

Future<String?> readMenuPrepick(String partnerId) async {
  try {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString(_key(partnerId));
  } catch (_) {
    return null;
  }
}

Future<void> clearMenuPrepick(String partnerId) async {
  try {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_key(partnerId));
  } catch (_) {}
}
