import 'package:flutter/widgets.dart';

import '../../core/safe_top_stub.dart' if (dart.library.js_interop) '../../core/safe_top_web.dart';

/// A app ocupa o ecrã todo, também por baixo das horas e da bateria
/// (2026-11-11: "conteúdo a passar por baixo das horas"). Na web o Flutter
/// não sabe a altura dessa barra, por isso passamo-la à mão: os topos das
/// páginas continuam a começar abaixo das horas, mas o conteúdo pode subir
/// por baixo delas ao fazer scroll.
class SafeTop extends StatelessWidget {
  final Widget child;
  const SafeTop({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    final mq = MediaQuery.of(context);
    final top = webSafeTop();
    // A barra do navegador em baixo (2026-12-26): as barras fixas, a navbar
    // e os popups usam `padding.bottom` e ficam por cima dela.
    final bottom = webSafeBottom();
    final t = top > mq.padding.top ? top : mq.padding.top;
    final b = bottom > mq.padding.bottom ? bottom : mq.padding.bottom;
    if (t == mq.padding.top && b == mq.padding.bottom) return child;
    return MediaQuery(
      data: mq.copyWith(
        padding: mq.padding.copyWith(top: t, bottom: b),
        viewPadding: mq.viewPadding.copyWith(
          top: t > mq.viewPadding.top ? t : mq.viewPadding.top,
          bottom: b > mq.viewPadding.bottom ? b : mq.viewPadding.bottom,
        ),
      ),
      child: child,
    );
  }
}
