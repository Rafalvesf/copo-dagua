import 'package:flutter/foundation.dart';

/// Pede ao painel do organizador para abrir uma aba (0 Resumo, 1
/// Convidados, 2 Reservas). O Orçamento passou para a aba Reservas
/// (pedido 2026-12-14): `/budget` e o «Orçamento» dos Números abrem-na.
final orgPanelRequest = ValueNotifier<int?>(null);
