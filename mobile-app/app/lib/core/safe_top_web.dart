import 'dart:js_interop';

@JS('tchinSafeTop')
external JSNumber? get _safeTop;

/// Altura da barra das horas no telemóvel (CSS safe-area-inset-top),
/// lida pelo index.html.
double webSafeTop() => _safeTop?.toDartDouble ?? 0;

@JS('tchinSafeBottom')
external JSNumber? get _safeBottom;

/// Altura da barra do navegador em baixo (e da área segura de baixo), lida
/// pelo index.html: as barras fixas de baixo ficam sempre por cima dela.
double webSafeBottom() => _safeBottom?.toDartDouble ?? 0;
