import 'package:flutter/cupertino.dart' show CupertinoThemeData, CupertinoTextThemeData;
import 'package:flutter/material.dart';
import '../page_transitions.dart';

/// Implementação executável do design system documentado em
/// mobile-app/shared/design-system.md — fundo branco (creme quente
/// antes, pedido explícito do utilizador 2026-08-31: "make the bg
/// white on all pages instead of that cream") com acentos
/// verde-oliva, cards cinzento-claro sem sombra, tipografia Louis George
/// Café em toda a app (títulos a negrito, resto Regular). Escala definida
/// para um ecrã de referência de 375px.
class AppTheme {
  static Color get seedColor => accentOliveDark;

  /// Família da app — Louis George Café embutida em
  /// `assets/fonts/louis_george_cafe/` (Light 300, Regular 400, Bold 700,
  /// cada um com itálico). Pesos intermédios pedidos no código (500, 600,
  /// 800, 900) resolvem para o peso declarado mais próximo. A Roboto fica
  /// como fallback para os poucos glifos que a Louis George Café não tem.
  ///
  /// Papéis: Bold → títulos, nomes, números e botões; Regular → texto
  /// corrente; Light → texto explicativo ≥14px em [inkMuted]; Italic →
  /// citações; Bold Italic → o nome do casal no cartão do Casamento.
  static const fontFamily = 'LouisGeorgeCafe';
  static const fontFamilyFallback = ['Roboto'];

  /// Fundo de todas as páginas: branco (pedido do Rafael, 2026-11-30; antes
  /// o cinzento `#F2F2F2`).
  static const background = Color(0xFFFFFFFF);

  /// Caixas cinzentas por dentro de páginas e popups brancos (grupos,
  /// resumos dos popups, rodas, quadrado do QR) — o antigo fundo.
  static const inset = Color(0xFFF2F2F2);
  static const ink = Color(0xFF171713);

  /// Botões principais: verde-oliva da marca (pedido 2026-12-07: «muda os
  /// botões pretos para olive green»).
  static const action = Color(0xFF4C7758);

  /// Escala dos verdes à volta do verde da mascote `#4C7758` (paleta,
  /// pedido do Rafael 2026-12-13). 700 = [action].
  static const green900 = Color(0xFF263B2D); // texto sobre verde claro
  static const green800 = Color(0xFF3A5E46); // botão a carregar
  static const green100 = Color(0xFFE2EDE5); // pílulas suaves, círculos
  static const green50 = Color(0xFFF1F6F2); // caixas de destaque

  /// Estados com a versão suave (fundo claro, texto escuro da mesma cor).
  static const pendingSoft = Color(0xFFFDF1DC);
  static const pendingText = Color(0xFF8A5A00);
  static const urgentSoft = Color(0xFFF8E4DF);
  static const urgentText = Color(0xFF9A3B27);
  static const infoSoft = Color(0xFFE4EAF1);
  static const infoText = Color(0xFF2C4258);

  /// Linha fina (1 px) entre elementos da mesma secção — linhas de uma lista
  /// (pedido 2026-11-21).
  static const line = Color(0xFFE3E3E3);

  /// Linha mais grossa (2 px) entre secções diferentes (pedido 2026-11-21).
  static const sectionLine = Color(0xFFCFCFCF);

  /// Verde clarinho da barra de progresso (pedido 2026-11-21).
  static const progress = Color(0xFFA7C6B0);

  /// Contorno preto 1,5 do destaque do painel do convidado (o resumo / o
  /// agora / a tua resposta) — só aí (pedido 2026-11-21).
  static const cardBorder = Border.fromBorderSide(BorderSide(color: ink, width: 1.5));

  /// Texto secundário (legendas, descrições). Cinzento quente — antes era
  /// igual a [ink], o que deixava a app com um só nível de texto.
  static const inkMuted = Color(0xFF57534E);

  /// Cinza escuro neutro — só para o estado inativo dos ícones da
  /// navbar (Home/FloatingBottomNav/PartnerBottomNav), distinto do
  /// preto sólido usado no resto do texto.
  static const navIconMuted = Color(0xFF57534E);

  /// Verde principal da marca — cor única de acento (botões primários,
  /// estados ativos, barras de progresso). [accentOlive] e
  /// [accentOliveDark] eram dois tons; unificados num só verde.
  static const brandGreen = Color(0xFF4C7758);

  /// Cor de acento atual: o verde da marca, ou a cor escolhida pelo
  /// organizador em "Aparência do menu" (pedido 2026-10-18: "quando mudas
  /// a cor muda a cor da app toda"). Mudada por `CopoDaguaApp`.
  static Color accentOliveDark = brandGreen;
  static Color get accentOlive => accentOliveDark;

  /// Tom claro da cor de acento (fundos de chips, ícones e caixas).
  /// Acompanha [accentOliveDark] (2026-10-20: a cor escolhida no menu muda
  /// a app toda, também os tons claros).
  static Color accentTint = const Color(0xFFDDE5D3);

  /// Cor de contorno neutra e quente, partilhada por bordas subtis
  /// (chips, botões outline, separadores).
  static const borderMuted = Color(0xFFE0E0E0);

  /// Fundo geral atrás da moldura de telemóvel, em janelas largas.
  static const outerBackdrop = Color(0xFFE6E6E6);

  /// Margem lateral partilhada por todos os ecrãs principais — o
  /// conteúdo e a navbar flutuante alinham-se a esta mesma largura.
  // Margem lateral dos mockups (2026-11-12).
  static const screenMargin = 20.0;

  /// Pedido explícito do utilizador 2026-08-31: "remove shadows from
  /// boxes" — cards não têm sombra; a separação do fundo branco vem da
  /// cor [surface] (cinzento claro), não de um halo.
  ///
  /// Superfície cinzenta clara para cards/caixas — pedido explícito do
  /// utilizador 2026-08-31: "if the boxes are white turn them
  /// greyish" (depois de remover a sombra dos cards, um card branco
  /// sobre o novo fundo branco liso ficava sem nenhum contraste).
  static const surface = Color(0xFFF2F2F2);

  /// Sombra exclusiva das barras de pesquisa — pedido explícito do
  /// utilizador 2026-08-31: "only leave the shadow on the
  /// searchbar(s)" (todas as outras caixas ficaram sem sombra).
  // Mockups (2026-11-12): a pesquisa não tem sombra.
  static const searchBarShadow = <BoxShadow>[];

  /// Sombra virada para cima — para elementos ancorados ao fundo do
  /// ecrã (FloatingBottomNav/PartnerBottomNav). Uma sombra normal projeta
  /// para baixo (offset Y positivo), o que não dá nenhum contraste
  /// visível numa doca já encostada à borda inferior — a sombra ficava
  /// fora do ecrã. Pedido explícito do utilizador: "add a shadow to
  /// the navbar to add contrast" (depois de o fundo ter passado a
  /// branco liso, a doca branca deixou de se destacar sem isto).
  // Sombra da navbar dos mockups: 0 8 24 rgba(23,23,19,.12).
  static const navBarShadow = [
    BoxShadow(color: Color(0x1F171713), blurRadius: 24, offset: Offset(0, 8)),
  ];

  static ThemeData get light {
    final colorScheme = ColorScheme.fromSeed(
      seedColor: seedColor,
      brightness: Brightness.light,
    ).copyWith(surface: background);

    final baseText = ThemeData.light().textTheme.apply(
      fontFamily: fontFamily,
      fontFamilyFallback: fontFamilyFallback,
    );
    final buttonText = AppTypography.buttonLabel.copyWith(
      fontFamily: fontFamily,
      fontFamilyFallback: fontFamilyFallback,
    );

    // Mockups (2026-11-12): nenhum texto fino — o corpo é semi-negrito
    // (w600, que na Louis George Café é o Bold) e os títulos negrito.
    TextStyle? heavy(TextStyle? t) {
      if (t == null) return null;
      final w = t.fontWeight ?? FontWeight.w600;
      return t.copyWith(fontWeight: w.value < 600 ? FontWeight.w600 : w);
    }

    // Títulos (cartões, listas, ecrãs) sempre a negrito (pedido
    // 2026-11-12: "os cartões precisam de um título a negrito").
    TextStyle? bold(TextStyle? t) => t?.copyWith(fontWeight: FontWeight.w700);

    final theme = ThemeData(
      useMaterial3: true,
      // Páginas abertas por botões descem de cima, com sombra
      // (`page_transitions.dart`).
      pageTransitionsTheme: topDownPageTransitions,
      // A mesma letra em toda a app (2026-11-26): as rodas das horas e datas
      // (CupertinoPicker) usavam a letra do sistema da Apple.
      cupertinoOverrideTheme: const CupertinoThemeData(
        textTheme: CupertinoTextThemeData(
          textStyle: TextStyle(fontFamily: fontFamily, fontFamilyFallback: fontFamilyFallback, color: ink),
          pickerTextStyle: TextStyle(fontFamily: fontFamily, fontFamilyFallback: fontFamilyFallback, fontSize: 20, color: ink),
          dateTimePickerTextStyle: TextStyle(fontFamily: fontFamily, fontFamilyFallback: fontFamilyFallback, fontSize: 20, color: ink),
        ),
      ),
      fontFamily: fontFamily,
      fontFamilyFallback: fontFamilyFallback,
      colorScheme: colorScheme,
      scaffoldBackgroundColor: background,
      textTheme: baseText.copyWith(
        // Saudação (headline) — Louis George Café a negrito, forte e direta.
        headlineMedium: baseText.headlineMedium?.copyWith(
          fontSize: AppFontSize.hero,
          height: 40 / 34,
          fontWeight: FontWeight.w900,
          letterSpacing: 0,
          color: ink,
        ),
        headlineSmall: baseText.headlineSmall?.copyWith(
          fontWeight: FontWeight.w900,
          color: ink,
          height: 1.15,
        ),
        // Título do card principal
        titleLarge: baseText.titleLarge?.copyWith(
          fontSize: AppFontSize.h3,
          height: 28 / 22,
          fontWeight: FontWeight.w600,
          letterSpacing: 0,
          color: ink,
        ),
        // Títulos dos módulos
        titleMedium: baseText.titleMedium?.copyWith(
          fontSize: AppFontSize.xl,
          height: 24 / 18,
          fontWeight: FontWeight.w600,
          letterSpacing: 0,
          color: ink,
        ),
        bodyLarge: baseText.bodyLarge?.copyWith(letterSpacing: 0, color: ink),
        // Subtítulo do card / descrições dos módulos
        bodyMedium: baseText.bodyMedium?.copyWith(
          fontSize: AppFontSize.base,
          height: 20 / 14,
          fontWeight: FontWeight.w600,
          letterSpacing: 0,
          color: inkMuted,
        ),
        bodySmall: baseText.bodySmall?.copyWith(
          letterSpacing: 0,
          color: inkMuted,
        ),
        // Texto do botão "Ver mais"
        labelLarge: baseText.labelLarge?.copyWith(
          fontSize: AppFontSize.lg,
          height: 24 / 16,
          fontWeight: FontWeight.w600,
          letterSpacing: 0,
          color: ink,
        ),
      ),
      appBarTheme: AppBarTheme(
        backgroundColor: Colors.transparent,
        foregroundColor: ink,
        elevation: 0,
        centerTitle: false,
        titleTextStyle: const TextStyle(
          fontFamily: fontFamily,
          fontFamilyFallback: fontFamilyFallback,
          color: ink,
          fontSize: AppFontSize.h3,
          height: 28 / 22,
          fontWeight: FontWeight.w700,
        ),
      ),
      // Campos, diálogos, folhas e avisos no estilo novo em toda a app —
      // revisão 2026-10-17: muitas folhas e diálogos abertos por botões
      // ainda tinham o aspeto Material por omissão.
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        // Branco no fundo #F2F0EB das páginas (antes era da cor do fundo e
        // as caixas não se viam). Nas folhas brancas passa a #F2F0EB
        // (showIslandSheet).
        fillColor: Colors.white,
        hintStyle: const TextStyle(color: Color(0xFF6E6A63)),
        labelStyle: const TextStyle(color: inkMuted),
        floatingLabelStyle: TextStyle(color: accentOliveDark, fontWeight: FontWeight.w700),
        // Caixas de escrever: brancas com a linha preta 1,5 (pedido
        // 2026-11-28: «em vez de um fundo cinzento, uma linha preta»).
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(AppRadius.lg),
          borderSide: const BorderSide(color: ink, width: 1.5),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(AppRadius.lg),
          borderSide: const BorderSide(color: ink, width: 1.5),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(AppRadius.lg),
          borderSide: const BorderSide(color: ink, width: 2),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(AppRadius.lg),
          borderSide: const BorderSide(color: Color(0xFFB4232C)),
        ),
        focusedErrorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(AppRadius.lg),
          borderSide: const BorderSide(color: Color(0xFFB4232C), width: 1.5),
        ),
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 18,
          vertical: 16,
        ),
      ),
      dialogTheme: DialogThemeData(
        backgroundColor: Colors.white,
        surfaceTintColor: Colors.transparent,
        elevation: 0,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(28)),
        titleTextStyle: const TextStyle(
          fontFamily: fontFamily,
          fontFamilyFallback: fontFamilyFallback,
          fontSize: AppFontSize.xl,
          fontWeight: FontWeight.w700,
          color: ink,
        ),
        contentTextStyle: const TextStyle(
          fontFamily: fontFamily,
          fontFamilyFallback: fontFamilyFallback,
          fontSize: AppFontSize.base,
          height: 1.45,
          color: inkMuted,
        ),
        actionsPadding: const EdgeInsets.fromLTRB(20, 0, 20, 18),
      ),
      bottomSheetTheme: const BottomSheetThemeData(
        backgroundColor: Colors.white,
        surfaceTintColor: Colors.transparent,
        modalBackgroundColor: Colors.white,
        elevation: 0,
        showDragHandle: false,
        dragHandleColor: borderMuted,
        dragHandleSize: Size(40, 4),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(28))),
      ),
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          // Botões de texto a preto (deep fix 2026-11-11); o verde fica
          // para seleção, progresso e etiquetas.
          foregroundColor: ink,
          textStyle: const TextStyle(
            fontFamily: fontFamily,
            fontFamilyFallback: fontFamilyFallback,
            fontSize: AppFontSize.base,
            fontWeight: FontWeight.w700,
          ),
        ),
      ),
      snackBarTheme: SnackBarThemeData(
        behavior: SnackBarBehavior.floating,
        // A mesma largura das caixas de conteúdo, da navbar e dos popups
        // (DESIGN.md §4, pedido 2026-11-20).
        insetPadding: const EdgeInsets.fromLTRB(screenMargin, 5, screenMargin, 10),
        backgroundColor: ink,
        contentTextStyle: const TextStyle(
          fontFamily: fontFamily,
          fontFamilyFallback: fontFamilyFallback,
          fontSize: AppFontSize.base,
          color: Colors.white,
        ),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppRadius.lg)),
      ),
      listTileTheme: const ListTileThemeData(
        iconColor: inkMuted,
        contentPadding: EdgeInsets.symmetric(horizontal: 24),
        titleTextStyle: TextStyle(
          fontFamily: fontFamily,
          fontFamilyFallback: fontFamilyFallback,
          fontSize: AppFontSize.base + 1,
          fontWeight: FontWeight.w700,
          color: ink,
        ),
        subtitleTextStyle: TextStyle(
          fontFamily: fontFamily,
          fontFamilyFallback: fontFamilyFallback,
          fontSize: AppFontSize.sm,
          color: inkMuted,
        ),
      ),
      switchTheme: SwitchThemeData(
        thumbColor: WidgetStateProperty.resolveWith((s) => Colors.white),
        trackColor: WidgetStateProperty.resolveWith(
          (s) => s.contains(WidgetState.selected) ? accentOliveDark : const Color(0xFFD9D4C9),
        ),
        trackOutlineColor: WidgetStateProperty.all(Colors.transparent),
      ),
      checkboxTheme: CheckboxThemeData(
        fillColor: WidgetStateProperty.resolveWith(
          (s) => s.contains(WidgetState.selected) ? accentOliveDark : Colors.transparent,
        ),
        side: const BorderSide(color: Color(0xFFCFC8B8), width: 1.5),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
      ),
      popupMenuTheme: PopupMenuThemeData(
        color: Colors.white,
        surfaceTintColor: Colors.transparent,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppRadius.lg)),
        textStyle: const TextStyle(
          fontFamily: fontFamily,
          fontFamilyFallback: fontFamilyFallback,
          fontSize: AppFontSize.base,
          color: ink,
        ),
      ),
      // Seletores de data e hora como "ilhas" do redesign (2026-10-18):
      // cartão branco, verde da app, botões em pílula.
      datePickerTheme: DatePickerThemeData(
        backgroundColor: Colors.white,
        surfaceTintColor: Colors.transparent,
        elevation: 0,
        headerBackgroundColor: accentOliveDark,
        headerForegroundColor: Colors.white,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(28)),
        dayShape: WidgetStateProperty.all(const CircleBorder()),
        dayForegroundColor: WidgetStateProperty.resolveWith(
          (s) => s.contains(WidgetState.selected) ? Colors.white : (s.contains(WidgetState.disabled) ? const Color(0xFFBDB8AE) : ink),
        ),
        dayBackgroundColor: WidgetStateProperty.resolveWith(
          (s) => s.contains(WidgetState.selected) ? accentOliveDark : Colors.transparent,
        ),
        todayForegroundColor: WidgetStateProperty.resolveWith(
          (s) => s.contains(WidgetState.selected) ? Colors.white : accentOliveDark,
        ),
        todayBackgroundColor: WidgetStateProperty.resolveWith(
          (s) => s.contains(WidgetState.selected) ? accentOliveDark : Colors.transparent,
        ),
        todayBorder: BorderSide(color: accentOliveDark, width: 1.5),
        yearForegroundColor: WidgetStateProperty.resolveWith(
          (s) => s.contains(WidgetState.selected) ? Colors.white : ink,
        ),
        yearBackgroundColor: WidgetStateProperty.resolveWith(
          (s) => s.contains(WidgetState.selected) ? accentOliveDark : Colors.transparent,
        ),
        confirmButtonStyle: FilledButton.styleFrom(
          backgroundColor: accentOliveDark,
          foregroundColor: Colors.white,
          shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
          padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 12),
        ),
        cancelButtonStyle: TextButton.styleFrom(
          foregroundColor: ink,
          backgroundColor: const Color(0xFFF2F2F2),
          shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
          padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 12),
        ),
      ),
      timePickerTheme: TimePickerThemeData(
        backgroundColor: Colors.white,
        elevation: 0,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(28)),
        hourMinuteShape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
        hourMinuteColor: WidgetStateColor.resolveWith(
          (s) => s.contains(WidgetState.selected) ? accentOliveDark.withValues(alpha: 0.14) : const Color(0xFFF2F2F2),
        ),
        hourMinuteTextColor: WidgetStateColor.resolveWith(
          (s) => s.contains(WidgetState.selected) ? accentOliveDark : ink,
        ),
        dialBackgroundColor: const Color(0xFFF2F2F2),
        dialHandColor: accentOliveDark,
        dialTextColor: WidgetStateColor.resolveWith(
          (s) => s.contains(WidgetState.selected) ? Colors.white : ink,
        ),
        dayPeriodShape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
        dayPeriodColor: WidgetStateColor.resolveWith(
          (s) => s.contains(WidgetState.selected) ? accentOliveDark.withValues(alpha: 0.14) : Colors.transparent,
        ),
        dayPeriodTextColor: WidgetStateColor.resolveWith(
          (s) => s.contains(WidgetState.selected) ? accentOliveDark : inkMuted,
        ),
        dayPeriodBorderSide: const BorderSide(color: Color(0xFFE0E0E0)),
        entryModeIconColor: accentOliveDark,
        helpTextStyle: const TextStyle(
          fontFamily: fontFamily,
          fontFamilyFallback: fontFamilyFallback,
          fontSize: AppFontSize.sm,
          fontWeight: FontWeight.w700,
          letterSpacing: 1,
          color: inkMuted,
        ),
        confirmButtonStyle: FilledButton.styleFrom(
          backgroundColor: accentOliveDark,
          foregroundColor: Colors.white,
          shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
          padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 12),
        ),
        cancelButtonStyle: TextButton.styleFrom(
          foregroundColor: ink,
          backgroundColor: const Color(0xFFF2F2F2),
          shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
          padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 12),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          minimumSize: const Size.fromHeight(52),
          backgroundColor: action,
          foregroundColor: Colors.white,
          shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
          textStyle: buttonText,
        ),
      ),
      filledButtonTheme: FilledButtonThemeData(
        style: FilledButton.styleFrom(
          minimumSize: const Size.fromHeight(52),
          backgroundColor: action,
          foregroundColor: Colors.white,
          shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
          textStyle: buttonText,
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          minimumSize: const Size.fromHeight(52),
          foregroundColor: ink,
          side: BorderSide(color: ink),
          shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
          textStyle: buttonText,
        ),
      ),
      cardTheme: CardThemeData(
        elevation: 0,
        color: Colors.white,
        surfaceTintColor: Colors.transparent,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppRadius.xl)),
      ),
      // Spinners (52 `CircularProgressIndicator` na app) no verde da
      // marca em vez do tom derivado do seed pelo ColorScheme.
      progressIndicatorTheme: ProgressIndicatorThemeData(
        color: accentOliveDark,
        linearTrackColor: borderMuted,
      ),
      chipTheme: ChipThemeData(
        backgroundColor: surface,
        selectedColor: AppColors.green,
        // Sem linhas nas etiquetas (mockups).
        side: BorderSide.none,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppRadius.pill)),
      ),
    );
    final tt = theme.textTheme;
    return theme.copyWith(
      textTheme: tt.copyWith(
        displayLarge: bold(tt.displayLarge),
        displayMedium: bold(tt.displayMedium),
        displaySmall: bold(tt.displaySmall),
        headlineLarge: bold(tt.headlineLarge),
        headlineMedium: bold(tt.headlineMedium),
        headlineSmall: bold(tt.headlineSmall),
        titleLarge: bold(tt.titleLarge),
        titleMedium: bold(tt.titleMedium),
        titleSmall: bold(tt.titleSmall),
        bodyLarge: heavy(tt.bodyLarge),
        bodyMedium: heavy(tt.bodyMedium),
        bodySmall: heavy(tt.bodySmall),
        labelLarge: heavy(tt.labelLarge),
        labelMedium: heavy(tt.labelMedium),
        labelSmall: heavy(tt.labelSmall),
      ),
    );
  }
}

/// Escala tipográfica definida pelo utilizador (ecrã de referência 375px).
/// Espelha os tokens acima como TextStyle prontos, para usar em widgets
/// com texto sobre fundos coloridos (onde a cor tem de ser explícita e
/// não pode vir do tema, ex: texto branco sobre um botão preto).
class AppTypography {
  static const cardTitle = TextStyle(
    fontSize: AppFontSize.h3,
    height: 28 / 22,
    fontWeight: FontWeight.w700,
  );
  static const cardSubtitle = TextStyle(
    fontSize: AppFontSize.base,
    height: 20 / 14,
    fontWeight: FontWeight.w600,
  );
  static const buttonLabel = TextStyle(
    fontSize: 15,
    height: 20 / 15,
    fontWeight: FontWeight.w700,
  );
  static const moduleTitle = TextStyle(
    fontSize: AppFontSize.xl,
    height: 24 / 18,
    fontWeight: FontWeight.w700,
  );
  static const moduleDescription = TextStyle(
    fontSize: AppFontSize.base,
    height: 20 / 14,
    fontWeight: FontWeight.w600,
  );
  static const iconSize = 24.0;

  /// Título em Louis George Café (negrito) para usar fora do textTheme, onde a cor tem
  /// de ser explícita (ex: texto sobre um gradiente). Mantém o nome
  /// histórico `displaySerif` (já usado em dezenas de ecrãs) mesmo não
  /// sendo serifado — só a família/peso mudaram.
  static TextStyle displaySerif({
    double fontSize = AppFontSize.h1,
    FontWeight fontWeight = FontWeight.w900,
    Color? color,
  }) => TextStyle(
    fontFamily: AppTheme.fontFamily,
    fontFamilyFallback: AppTheme.fontFamilyFallback,
    fontSize: fontSize,
    height: 1.2,
    fontWeight: fontWeight,
    color: color,
  );
}

/// Escala tipográfica — os únicos tamanhos de letra permitidos na app.
/// Substitui os ~25 valores soltos que existiam (12.5, 13.5, 11.5, …):
/// cada meio-ponto foi arredondado para baixo, para nunca aumentar texto
/// em sítios apertados (badges, navbar, chips). Um tamanho novo entra
/// aqui, nunca como literal num ecrã.
class AppFontSize {
  static const double xxxs = 9; // micro-labels (navbar, avatares agrupados)
  static const double xxs = 10;
  static const double xs = 11; // badges, meta-info
  static const double sm = 12;
  static const double md = 13; // texto secundário
  static const double base = 14; // corpo
  static const double lg = 16; // nomes, botões
  static const double xl = 18; // títulos de módulo
  static const double xxl = 20;
  static const double h3 = 22; // título de card/ecrã
  static const double h2 = 22; // mockups 2026-11-12: sem 24
  static const double h1 = 28;
  static const double display = 30;
  static const double displayLg = 36;
  static const double hero = 40; // saudação (headlineMedium)
}

/// Raios de canto — os únicos valores de `BorderRadius.circular` a usar.
/// Grelha de 4px que consolida os 14 valores soltos anteriores (10, 11,
/// 12, 13, 14, 16, 18, 20, 22, …): 10–13 → [sm], 14 → [md], 18 → [lg],
/// 22 → [xl].
class AppRadius {
  static const double xs = 4; // barras de progresso, indicadores finos
  static const double sm = 12; // chips pequenos, thumbnails, badges
  static const double md = 16; // botões, campos compactos, tiles
  static const double lg = 20; // inputs, cards secundários
  static const double xl = 24; // cards principais
  static const double xxl = 28; // sheets, cards hero
  static const double pill = 999; // pílulas e círculos
  /// Botões (pedido 2026-12-14): cantos contínuos 14 (`RoundedSuperellipseBorder`).
  static const double button = 14;
}

/// Paleta extraída dos mockups de referência — superfícies pastel
/// quentes para os cartões de destaque, pensadas para funcionar sobre
/// os novos fundos em gradiente.
class AppColors {
  /// Areia — era azul (`#DCE3EF`); trocado no redesign 2026-10 para
  /// manter só pastéis quentes. Nome mantido para não mexer nos usos.
  static const blue = Color(0xFFD9D9D9);
  static const green = Color(0xFFDDE5D3);
  static const yellow = Color(0xFFF7EACA);
  static const pink = Color(0xFFF3DEE0);
  static const gray = Color(0xFFEEF2E9);
  /// Pêssego — era lilás (`#DCD9EA`), ver nota em [blue].
  static const purple = Color(0xFFF4E1D2);

  static const muted = Color(0xFFEEF2E9);

  /// Verde-oliva escuro de destaque forte — usar com moderação (cards
  /// de destaque, progresso importante, botões primários, estado ativo
  /// da navbar), nunca como cor de base. Hierarquia: [green] (normal) →
  /// [AppStatusColors.confirmed] (ativo/confirmado) → [greenDark]
  /// (destaque forte). Alias de [AppTheme.accentOliveDark].
  static Color get greenDark => AppTheme.accentOliveDark;
}

/// Gradientes de fundo — a linguagem visual principal do redesign.
/// Aplicados através de GradientScaffold, nunca diretamente num
/// Scaffold (que só aceita uma Color sólida).
class AppGradients {
  /// Fundo da app toda (pedido 2026-10-25): cinzento claro em cima,
  /// branco em baixo. A barra do telemóvel fica com o cinzento do topo.
  // Mockups (2026-11-12): creme liso #F2F0EB em todas as páginas.
  static const appTop = Color(0xFFFFFFFF);
  static const appBackground = LinearGradient(
    begin: Alignment.topCenter,
    end: Alignment.bottomCenter,
    colors: [appTop, appTop],
  );

  /// Verde-sálvia → branco, diagonal (creme antes, ver nota em
  /// [AppTheme]). Ecrãs de primeira impressão / emoção (boas-vindas,
  /// onboarding).
  static const hero = appBackground;

  /// Branco sólido. Ecrãs de lista/dashboard.
  static const feed = appBackground;

  /// Branco sólido. Ecrãs de formulário/detalhe.
  static const subtle = appBackground;

  /// Sálvia sólido — momento único e celebratório (ex: fim do
  /// onboarding).
  static const moodSolid = Color(0xFFDCE3C8);
}

/// Cores semânticas de estado (ex: RSVP) — usadas em vez de emojis para
/// comunicar estado, mantendo a app livre de emojis decorativos.
class AppStatusColors {
  static const confirmed = Color(0xFF3F8A5A);
  static const pending = Color(0xFFF2A01B);
  static const declined = Color(0xFFC8553D);
}
