import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../theme_color/theme_color.dart';

import '../../core/theme/app_theme.dart';
import 'scrolling_header.dart' show PinnedBackFrame;

/// Qual tratamento de fundo em gradiente um ecrã deve usar — ver
/// AppGradients para os valores concretos de cada um.
/// [cream]: creme liso #F2F0EB dos mockups (Perfil, Mensagens, Definições).
enum AppBackground { hero, feed, subtle, mood, cream }

/// Scaffold com fundo em gradiente. ThemeData.scaffoldBackgroundColor só
/// aceita uma Color sólida, por isso este widget pinta o gradiente num
/// Container e embrulha um Scaffold transparente por cima — substitui
/// Scaffold(...) diretamente, sem alterar mais nada no ecrã.
class GradientScaffold extends StatelessWidget {
  const GradientScaffold({
    super.key,
    this.background = AppBackground.subtle,
    this.gradientOverride,
    this.appBar,
    required this.body,
    this.extendBodyBehindAppBar = true,
    this.floatingActionButton,
    this.bottomNavigationBar,
    this.resizeToAvoidBottomInset,
  });

  final AppBackground background;

  /// Escape hatch para ecrãs com um gradiente próprio (ex: cards de
  /// destaque que já definem o seu gradiente localmente).
  final Gradient? gradientOverride;

  final PreferredSizeWidget? appBar;
  final Widget body;
  final bool extendBodyBehindAppBar;
  final Widget? floatingActionButton;
  final Widget? bottomNavigationBar;
  final bool? resizeToAvoidBottomInset;

  Gradient? get _gradient {
    if (gradientOverride != null) return gradientOverride;
    switch (background) {
      case AppBackground.hero:
        return AppGradients.hero;
      case AppBackground.feed:
        return AppGradients.feed;
      case AppBackground.subtle:
        return AppGradients.subtle;
      case AppBackground.mood:
        return null;
      case AppBackground.cream:
        return const LinearGradient(colors: [AppTheme.background, AppTheme.background]);
    }
  }

  Color? get _flatColor =>
      background == AppBackground.mood ? AppGradients.moodSolid : null;

  /// Cor no topo do ecrã — a primeira do gradiente, ou a cor sólida.
  Color get _topColor =>
      _flatColor ?? _gradient?.colors.first ?? AppTheme.background;

  /// Pedido do utilizador (2026-10-16): "passa [a barra do topo] para a
  /// cor que a app tem nesse momento". No browser, isto atualiza o
  /// `<meta name="theme-color">` (barra de estado/endereço do telemóvel);
  /// nas apps nativas, a cor da app no seletor de apps. Só o ecrã da
  /// rota visível muda a cor.
  void _syncTopColor(BuildContext context) {
    final color = _topColor;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!context.mounted) return;
      // Durante a abertura/brinde a barra está presa ao verde; na web
      // `setApplicationSwitcherDescription` também muda o theme-color e
      // deixava a barra branca por cima do brinde (2026-10-18).
      // A cor fica associada a esta página: ao voltar a ela (ou quando a
      // abertura/brinde soltar a barra) é esta que aparece.
      setRouteBarColor(ModalRoute.of(context), color);
      if (barColorLocked || kIsWeb) return;
      SystemChrome.setApplicationSwitcherDescription(
        ApplicationSwitcherDescription(
          label: 'À Nossa!',
          primaryColor: color.toARGB32(),
        ),
      );
    });
  }

  @override
  Widget build(BuildContext context) {
    _syncTopColor(context);
    return Container(
      decoration: BoxDecoration(gradient: _gradient, color: _flatColor),
      child: Scaffold(
        backgroundColor: Colors.transparent,
        extendBodyBehindAppBar: extendBodyBehindAppBar,
        appBar: appBar,
        // Nevoeiro no topo (2026-11-11, "como no Claude"): o conteúdo que
        // sobe com o scroll desvanece por baixo das horas e da bateria,
        // em vez de ser cortado a direito.
        // Sem o nevoeiro branco no topo (pedido 2026-11-23): as páginas
        // têm a barra do topo bloqueada.
        // A seta de voltar do PageHeader fica fixa no topo (2026-11-23).
        body: appBar == null ? PinnedBackFrame(child: body) : body,
        floatingActionButton: floatingActionButton,
        bottomNavigationBar: bottomNavigationBar,
        resizeToAvoidBottomInset: resizeToAvoidBottomInset,
      ),
    );
  }
}

