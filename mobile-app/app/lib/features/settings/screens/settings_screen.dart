import '../../../core/moderation/word_filter.dart';
import '../../../core/partner_app/partner_analytics.dart';
import '../../../core/partners/partner_pro.dart';
import '../../../shared/money.dart';
import '../widgets/invite_benefits_card.dart';
import '../../../shared/widgets/onb_kit.dart';
import '../../../shared/widgets/address_picker.dart' show showAddressPicker;
import '../../../shared/widgets/page_kit.dart';
import '../../../shared/widgets/premium_kit.dart';
import '../../../shared/widgets/dense_card.dart' show MiniStats;
import 'package:copo_dagua_app/shared/hero_icons.dart';
import '../../../core/exports/export_files.dart' show deliverFile;
import '../../../core/notifications/push.dart';
import 'dart:typed_data';
import 'dart:convert';
import 'package:flutter/material.dart';
import '../../../shared/text_case.dart';
import '../../../core/event/event_lifecycle.dart';
import '../../../core/event/date_format_pt.dart';
import 'package:copo_dagua_app/shared/widgets/gradient_scaffold.dart';
import '../../../core/event/organizers.dart' show myEventPermsProvider;
import '../../../core/events/events_providers.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/seating/seating_controller.dart';
import 'package:go_router/go_router.dart';
import 'package:share_plus/share_plus.dart';

import '../../../core/auth/auth_controller.dart';
import '../../../core/billing/billing_details.dart';
import '../../../core/feedback/app_feedback.dart';
import '../../../core/models/models.dart';
import '../../../core/moderation/moderation.dart';
import '../../../core/partner_profile/partner_location.dart';
import '../../../core/profile/username.dart' show myUsernameProvider;
import '../../../core/theme/app_theme.dart';
import '../../../core/event/event_controller.dart';
import '../../../shared/public_link.dart';
import '../../../shared/widgets/buttons.dart';
import '../../../shared/widgets/form_fields.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../guest_home/screens/guest_mode_screen.dart' show showGuestModeSheet;
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/first_run_tour.dart' show FirstRunTour, TourRole;
import '../../../core/supabase/supabase_config.dart';
import 'package:supabase_flutter/supabase_flutter.dart' show FunctionException;
import 'package:copo_dagua_app/shared/widgets/skeleton.dart';
import 'package:copo_dagua_app/shared/widgets/press_scale.dart';

/// Definições — uma por tipo de conta (organizadores, parceiros,
/// convidados). Redesign 2026-10-17 (canvas "Organizadores · Definições",
/// "Parceiro — definições" e "Convidado · Definições"): cartão no topo,
/// grupos com linhas e "Terminar sessão" no fundo.
class SettingsScreen extends ConsumerWidget {
  /// Presente quando aberto a partir do perfil de "Modo convidado"
  /// (conta de casal a acompanhar outro casamento) — o atalho "Ver como
  /// convidado" passa a "Ver em modo casamento".
  final bool fromGuestMode;

  const SettingsScreen({super.key, this.fromGuestMode = false});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final role = ref.watch(authControllerProvider.select((s) => s.profile?.role));
    return switch (role) {
      UserRole.partner => const _PartnerSettings(),
      UserRole.guest => const _GuestSettings(),
      _ => _CoupleSettings(fromGuestMode: fromGuestMode),
    };
  }
}

// Fundo branco e linhas soltas com divisórias, como em "Convidado ·
// Definições" — pedido 2026-10-17: "gostei destas definições, aplica no
// resto" (parceiro e organizador usam os mesmos componentes).
// Mockup "Definições (botão)" (2026-11-12): fundo creme, grupos brancos
// de cantos 22, linhas de 56 sem ícones, títulos de secção espaçados.
const _pageBackground = Color(0xFFF2F2F2);

class _SettingsPage extends StatelessWidget {
  final String title;
  final List<Widget> children;

  const _SettingsPage({required this.title, required this.children});

  @override
  Widget build(BuildContext context) => SettingsScaffold(title: title, children: children);
}

/// Página de definições com o estilo do mockup: voltar redondo branco e
/// título de 28 à esquerda. Partilhada com as Definições do Perfil.
class SettingsScaffold extends StatelessWidget {
  final String title;
  final List<Widget> children;
  const SettingsScaffold({super.key, required this.title, required this.children});

  @override
  Widget build(BuildContext context) {
    return GradientScaffold(
      gradientOverride: const LinearGradient(colors: [_pageBackground, _pageBackground]),
      body: ListView(
        padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, MediaQuery.paddingOf(context).top + 16, AppTheme.screenMargin, 60),
        children: [
          Row(children: [
            SnappyTap(
              onTap: () => Navigator.of(context).maybePop(),
              child: Container(
                width: 44,
                height: 44,
                alignment: Alignment.center,
                child: const Icon(Hi.chevronLeft, size: 24, color: AppTheme.ink),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Text(title,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            ),
          ]),
          const SizedBox(height: 6),
          ...children,
        ],
      ),
    );
  }
}

class _SectionTitle extends StatelessWidget {
  final String text;
  const _SectionTitle(this.text);

  @override
  Widget build(BuildContext context) => SettingsSectionTitle(text);
}

class SettingsSectionTitle extends StatelessWidget {
  final String text;
  const SettingsSectionTitle(this.text, {super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(4, 20, 4, 12),
      child: Text(
        text.toUpperCase(),
        style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, letterSpacing: 2, color: AppTheme.inkMuted),
      ),
    );
  }
}

class _Group extends StatelessWidget {
  final List<Widget> children;
  const _Group({required this.children});

  @override
  Widget build(BuildContext context) => SettingsGroup(children: children);
}

/// Grupo branco de cantos 22 com divisórias finas (mockup).
class SettingsGroup extends StatelessWidget {
  final List<Widget> children;
  const SettingsGroup({super.key, required this.children});

  @override
  Widget build(BuildContext context) {
    return Container(
      // Sem caixa: linhas no fundo, separadas por traços (2026-11-21).
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Column(
        children: [
          for (var i = 0; i < children.length; i++) ...[
            if (i > 0) const Divider(height: 1, thickness: 1, color: AppTheme.line),
            children[i],
          ],
        ],
      ),
    );
  }
}

class _Row extends StatelessWidget {
  // O ícone já não aparece (mockup sem ícones); fica para não mexer em
  // todas as linhas.
  final IconData icon;
  final String label;
  final String? value;
  final VoidCallback? onTap;
  final Color? color;

  const _Row({required this.icon, required this.label, this.value, this.onTap, this.color});

  @override
  Widget build(BuildContext context) => SettingsRow(label: label, value: value, onTap: onTap, color: color);
}

/// Linha de 56: nome à esquerda, valor e seta à direita (mockup).
/// Dentro do painel das Definições do Perfil (pedido 2026-11-30): as linhas
/// mostram só o nome e a seta; o valor fica na página que abrem.
class SettingsPanelScope extends InheritedWidget {
  const SettingsPanelScope({super.key, required super.child});
  static bool of(BuildContext context) => context.dependOnInheritedWidgetOfExactType<SettingsPanelScope>() != null;
  @override
  bool updateShouldNotify(SettingsPanelScope oldWidget) => false;
}

/// «Terminar sessão» em texto cinzento, no fundo do painel das Definições.
class SettingsSignOutText extends ConsumerWidget {
  const SettingsSignOutText({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) => SnappyTap(
        onTap: () => ref.read(authControllerProvider.notifier).logout(),
        child: const SizedBox(
          height: 44,
          child: Center(
            child: Text('Terminar sessão', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
          ),
        ),
      );
}

class SettingsRow extends StatelessWidget {
  final String label;
  final String? value;
  final VoidCallback? onTap;
  final Color? color;

  const SettingsRow({super.key, required this.label, this.value, this.onTap, this.color});

  @override
  Widget build(BuildContext context) {
    final row = ConstrainedBox(
      constraints: const BoxConstraints(minHeight: 56),
      child: Row(
        children: [
          Expanded(
            child: Text(
              label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: color ?? AppTheme.ink),
            ),
          ),
          if (value != null && !SettingsPanelScope.of(context)) ...[
            const SizedBox(width: 12),
            ConstrainedBox(
              constraints: BoxConstraints(maxWidth: MediaQuery.sizeOf(context).width * 0.45),
              child: Text(
                value!,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                textAlign: TextAlign.right,
                style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.inkMuted),
              ),
            ),
          ],
          if (onTap != null) ...[
            const SizedBox(width: 12),
            const Icon(Hi.chevronRight, size: 16, color: AppTheme.inkMuted),
          ],
        ],
      ),
    );
    return onTap == null ? row : SnappyTap(onTap: onTap!, child: row);
  }
}

class _SignOut extends ConsumerWidget {
  const _SignOut();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return Padding(
      padding: const EdgeInsets.only(top: 20),
      child: SnappyTap(
        onTap: () => ref.read(authControllerProvider.notifier).logout(),
        child: Container(
          height: 52,
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(26),
            border: Border.all(color: AppTheme.ink, width: 1.5),
          ),
          child: const Text('Terminar sessão', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        ),
      ),
    ).withVersion();
  }
}

class _HelpGroup extends ConsumerWidget {
  const _HelpGroup();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final role = switch (ref.watch(authControllerProvider.select((s) => s.profile?.role))) {
      UserRole.partner => TourRole.partner,
      UserRole.guest => TourRole.guest,
      _ => TourRole.organizer,
    };
    return _Group(
      children: [
        // Guia da primeira entrada outra vez (2026-10-25).
        _Row(
          icon: Hi.globeEuropeAfrica,
          label: 'Ver o guia da app',
          onTap: () => FirstRunTour.replay(context, role),
        ),
        _Row(
          icon: Hi.lifebuoy,
          label: 'Falar com a equipa À Nossa!',
          onTap: () => context.push('/support'),
        ),
        _Row(
          icon: Hi.bugAnt,
          label: 'Reportar um erro',
          onTap: () => showBugReportSheet(context, ref),
        ),
        _Row(
          icon: Hi.starOutline,
          label: 'Classificar a app',
          onTap: () => RatingPrompt.show(context, ref),
        ),
        _Row(icon: Hi.documentText, label: 'Termos e Condições', onTap: () => context.push('/termos')),
        _Row(icon: Hi.shieldExclamation, label: 'Política de Privacidade', onTap: () => context.push('/privacidade')),
      ],
    );
  }
}

class _CoupleSettings extends ConsumerWidget {
  final bool fromGuestMode;
  const _CoupleSettings({required this.fromGuestMode});

  List<Widget> _sections(BuildContext context, WidgetRef ref, Event event,
      {bool help = true, bool signOut = true, List<Widget> afterOrganization = const []}) {
    return [
      // A secção "Organização" passou para "Definições deste evento", no
      // painel do evento (`wedding_details_screen.dart`, 2026-11-16), onde se
      // juntou ao "Gerir". As páginas `EditEventPage` e `PanelPage` ficam
      // aqui definidas (agora públicas) e são usadas a partir de lá.
      ...afterOrganization,
      const _InviteSection(),
      const _SectionTitle('Conta'),
      const _AccountSection(),
      if (help) ...[
        const _SectionTitle('Ajuda'),
        const _HelpGroup(),
      ],
      if (signOut) const _SignOut(),
    ];
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final event = ref.watch(eventControllerProvider).event;
    if (event == null) {
      return const SkeletonPage(carousel: false, rows: 7);
    }
    return _SettingsPage(
      title: 'Definições',
      children: [
        ..._sections(context, ref, event),
      ],
    );
  }
}

/// Conteúdo das Definições do organizador, para pôr dentro do Perfil
/// (pedido 2026-10-17: "coloca todo o conteúdo das definições de conta
/// na página do perfil").
class CoupleAccountSections extends ConsumerWidget {
  final bool help;
  final bool signOut;
  final List<Widget> afterOrganization;
  const CoupleAccountSections({super.key, this.help = true, this.signOut = true, this.afterOrganization = const []});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final event = ref.watch(eventControllerProvider).event;
    if (event == null) return const SizedBox.shrink();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: const _CoupleSettings(fromGuestMode: false)
          ._sections(context, ref, event, help: help, signOut: signOut, afterOrganization: afterOrganization),
    );
  }
}

/// Conteúdo das Definições do parceiro para o Perfil. Serviços e preços,
/// portefólio, avaliações, resultados, pagamentos, contratos e reservas
/// ficam no Painel.
class PartnerAccountSections extends ConsumerWidget {
  const PartnerAccountSections({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(authControllerProvider).profile;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        const _SectionTitle('Negócio'),
        _Group(
          children: [
            _Row(icon: Hi.buildingStorefront, label: 'Informações do negócio', onTap: () => context.push('/partner-business-info')),
            _Row(icon: Hi.calendar, label: 'Regras de cancelamento', onTap: () => context.push('/partner-cancellation')),
            _Row(
              icon: Hi.mapPin,
              label: 'Localização',
              value: ref.watch(partnerLocationProvider).maybeWhen(
                    data: (l) => l == null || l.isEmpty ? null : (l.city.isNotEmpty ? l.city : l.summary),
                    orElse: () => null,
                  ),
              onTap: () => context.push('/partner-location'),
            ),
            _Row(
              icon: Hi.calendarDays,
              label: 'Disponibilidade',
              value: profile == null ? null : (profile.acceptingRequests ? 'A aceitar pedidos' : 'Em pausa'),
              onTap: () => context.push('/partner-availability'),
            ),
            if (profile?.categoryLabels.contains('Espaço / Quinta') ?? false)
              _Row(icon: Hi.ticket, label: 'Mesas do local', onTap: () => context.push('/partner-venue-tables')),
            _Row(icon: Hi.calendarDays, label: 'Calendário e datas bloqueadas', onTap: () => context.push('/partner-calendar')),
          ],
        ),
        const _InviteSection(),
        const _SectionTitle('Conta'),
        const _AccountSection(),
        const _SectionTitle('Ajuda'),
        const _HelpGroup(),
        const _SignOut(),
      ],
    );
  }
}

/// Conteúdo das Definições do convidado para o Perfil.
class GuestAccountSections extends StatelessWidget {
  final bool help;
  final bool signOut;
  const GuestAccountSections({super.key, this.help = true, this.signOut = true});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        const _InviteSection(),
        const _SectionTitle('Conta'),
        const _AccountSection(),
        const _SectionTitle('Eventos'),
        _Group(
          children: [
            _Row(icon: Hi.sparkles, label: 'Os teus eventos', onTap: () => context.go('/meus-eventos')),
            _Row(icon: Hi.key, label: 'Juntar-me a outro evento', onTap: () => showGuestModeSheet(context)),
          ],
        ),
        if (help) ...[
          const _SectionTitle('Ajuda'),
          const _HelpGroup(),
        ],
        if (signOut) const _SignOut(),
      ],
    );
  }
}

class EditEventPage extends ConsumerStatefulWidget {
  final Event event;
  const EditEventPage({required this.event});

  @override
  ConsumerState<EditEventPage> createState() => _EditEventPageState();
}

class _EditEventPageState extends ConsumerState<EditEventPage> {
  // Nome do evento (até 40) — o que aparece em todo o lado.
  late final _name = TextEditingController(text: widget.event.displayNames);
  late EventType _type = widget.event.eventType;
  late final _location = TextEditingController(text: widget.event.location ?? '');
  late final _venue = TextEditingController(text: widget.event.venue ?? '');
  late final _quote = TextEditingController(text: widget.event.quote ?? '');
  late DateTime? _date = widget.event.eventDate;
  late CeremonyType _ceremonyType = widget.event.ceremonyType;
  late final _typeName = TextEditingController(text: widget.event.eventTypeOther ?? '');

  @override
  void dispose() {
    _name.dispose();
    _location.dispose();
    _venue.dispose();
    _quote.dispose();
    _typeName.dispose();
    super.dispose();
  }

  /// Grava o que está nos campos (cada linha grava ao mudar).
  Future<void> _save() async {
    final messenger = ScaffoldMessenger.of(context);
    final name = _name.text.trim();
    if (name.isEmpty || !WordFilter.allowed(name) || !WordFilter.allowed(_typeName.text)) {
      messenger.showSnackBar(SnackBar(content: Text(name.isEmpty ? 'Escreve o nome do evento.' : WordFilter.message)));
      return;
    }
    final w = ref.read(eventControllerProvider).event ?? widget.event;
    // Nome igual ao de antes: mantém os dois nomes do casal.
    final same = name == w.displayNames;
    try {
      await ref.read(eventControllerProvider.notifier).update(
            w.copyWith(
              partnerName1: same ? w.partnerName1 : name,
              partnerName2: same ? (w.partnerName2 ?? '') : '',
              location: _location.text.trim(),
              venue: _venue.text.trim(),
              quote: _quote.text.trim(),
              eventDate: _date,
              ceremonyType: _ceremonyType,
            ),
          );
      if (_type != w.eventType || (_type == EventType.other && _typeName.text.trim() != (w.eventTypeOther ?? ''))) {
        await ref.read(eventControllerProvider.notifier).setEventType(_type, otherLabel: _typeName.text);
      }
    } catch (e) {
      messenger.showSnackBar(SnackBar(content: Text(WordFilter.serverMessage(e) ?? 'Não foi possível guardar.')));
      return;
    }
    messenger.showSnackBar(const SnackBar(content: Text('Evento atualizado.')));
  }

  /// Folha com uma caixa de texto; grava ao tocar em «Guardar».
  Future<void> _editText(String title, TextEditingController c, {int? maxLength, String? hint}) async {
    final tmp = TextEditingController(text: c.text);
    final ok = await showIslandSheet<bool>(
      context: context,
      isScrollControlled: true,
      builder: (sheet) => StatefulBuilder(
        builder: (sheet, setSheet) => Padding(
          padding: EdgeInsets.fromLTRB(20, 22, 20, 20 + MediaQuery.viewInsetsOf(sheet).bottom),
          child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Text(title, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            const SizedBox(height: 14),
            OnbField(
              controller: tmp,
              hint: hint,
              maxLength: maxLength,
              autofocus: true,
              error: WordFilter.allowed(tmp.text) ? null : WordFilter.message,
              onChanged: (_) => setSheet(() {}),
            ),
            const SizedBox(height: 16),
            PressScale(child: FilledButton(
              onPressed: () => Navigator.of(sheet).pop(true),
              style: FilledButton.styleFrom(
                backgroundColor: AppTheme.action,
                foregroundColor: Colors.white,
                minimumSize: const Size.fromHeight(52),
                shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
                textStyle: const TextStyle(fontFamily: AppTheme.fontFamily, fontFamilyFallback: AppTheme.fontFamilyFallback, fontSize: 15, fontWeight: FontWeight.w700),
              ),
              child: const Text('Guardar'),
            )),
          ]),
        ),
      ),
    );
    if (ok != true || !mounted) return;
    setState(() => c.text = tmp.text.trim());
    await _save();
  }

  @override
  Widget build(BuildContext context) {
    final isWedding = widget.event.eventType == EventType.wedding;
    String dmy(DateTime d) => '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}/${d.year}';
    String? v(TextEditingController c) => c.text.trim().isEmpty ? 'Adicionar' : c.text.trim();
    // Mockup «Páginas do evento» → Detalhes do evento (2026-11-14): a
    // grelha do criar evento e as linhas do evento; cada uma grava logo.
    return _SettingsPage(
      title: 'Detalhes do evento',
      children: [
        const SizedBox(height: 20),
        const OnbGroupLabel('Tipo de evento'),
        const SizedBox(height: 8),
        OnbTypeGrid(
          selected: _type,
          onTap: (t) async {
            setState(() => _type = t);
            if (t == EventType.other) {
              await _editText('Que evento é?', _typeName, maxLength: 24, hint: 'Ex.: Despedida de solteira');
            } else {
              await _save();
            }
          },
        ),
        const SizedBox(height: 24),
        const OnbGroupLabel('O evento'),
        const SizedBox(height: 8),
        KitGroup([
          KitSetRow(label: 'Nome', value: v(_name), onTap: () => _editText('Nome do evento', _name, maxLength: 40)),
          KitSetRow(
            label: 'Data',
            value: _date == null ? 'Adicionar' : dmy(_date!),
            onTap: () async {
              final now = DateTime.now();
              final d = await showOnbDateSheet(
                context,
                initial: _date,
                first: DateTime(now.year - 1),
                last: DateTime(now.year + 10),
              );
              if (d == null || !mounted) return;
              setState(() => _date = d);
              await _save();
            },
          ),
          KitSetRow(
            label: 'Região',
            value: v(_location),
            onTap: () async {
              final place = await showOnbPlaceSheet(context, current: _location.text);
              if (place == null || !mounted) return;
              setState(() => _location.text = place);
              await _save();
            },
          ),
          KitSetRow(
            label: 'Local',
            value: v(_venue),
            // Seletor de moradas com o Google (2026-11-20).
            onTap: () async {
              final picked = await showAddressPicker(
                context,
                title: 'Onde é o evento?',
                initialQuery: _venue.text.trim().isEmpty ? null : _venue.text.trim(),
              );
              if (picked == null || !mounted) return;
              setState(() {
                _venue.text = picked.name;
                if (_location.text.trim().isEmpty && picked.city.isNotEmpty) _location.text = picked.city;
              });
              await _save();
            },
          ),
          KitSetRow(label: 'Frase', value: v(_quote), onTap: () => _editText('Frase de destaque', _quote)),
          if (isWedding)
            KitSetRow(
              label: 'Cerimónia',
              value: switch (_ceremonyType) {
                CeremonyType.civil => 'Civil',
                CeremonyType.religious => 'Religiosa',
                _ => 'Ambas',
              },
              onTap: () async {
                final c = await showIslandSheet<CeremonyType>(
                  context: context,
                  builder: (sheet) => SafeArea(
                    child: Column(mainAxisSize: MainAxisSize.min, children: [
                      for (final (t, l) in const [
                        (CeremonyType.civil, 'Civil'),
                        (CeremonyType.religious, 'Religiosa'),
                        (CeremonyType.both, 'Ambas'),
                      ])
                        ListTile(title: Text(l), onTap: () => Navigator.of(sheet).pop(t)),
                    ]),
                  ),
                );
                if (c == null || !mounted) return;
                setState(() => _ceremonyType = c);
                await _save();
              },
            ),
        ]),
      ],
    );
  }
}

/// Definições → Painel do evento: o organizador escolhe o que aparece no
/// painel (2026-11-11). Esconder não apaga nada.
class PanelPage extends ConsumerWidget {
  const PanelPage();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final w = ref.watch(eventControllerProvider).event;
    if (w == null) return const SizedBox.shrink();
    final c = ref.read(eventControllerProvider.notifier);
    final fourth = switch (w.eventType) {
      EventType.wedding || EventType.vowRenewal || EventType.baptism || EventType.communion || EventType.corporate => 'Mesas',
      EventType.graduation || EventType.party || EventType.nightlife || EventType.concert || EventType.festival => 'Bilhetes',
      _ => 'Presentes',
    };
    Widget tile(String key, String label, String sub, {bool indent = false}) => SwitchListTile(
          contentPadding: EdgeInsets.only(left: indent ? 32 : 4, right: 4),
          title: Text(label, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          subtitle: Text(sub, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          value: w.panelShows(key),
          onChanged: (v) => c.setPanelShown(key, v),
        );
    // Só mesas e presentes se podem desligar; mesas só aparecem com mais
    // de uma mesa (2026-11-11).
    final tables = ref.watch(seatingControllerProvider).tables.length;
    final canFourth = fourth == 'Presentes' || (fourth == 'Mesas' && tables > 1);
    return _SettingsPage(
      title: 'Painel do evento',
      children: [
        const Text('Escolhe o que aparece no painel. Esconder não apaga nada.',
            style: TextStyle(fontSize: 14, color: AppTheme.inkMuted)),
        const SizedBox(height: 8),
        tile('countdown', 'Contagem decrescente', 'Dias, horas, minutos e segundos'),
        if (canFourth)
          tile('stat_fourth', fourth, fourth == 'Mesas' ? 'Pessoas sentadas, nos números do painel' : 'Já oferecidos, nos números do painel'),
      ],
    );
  }
}

/// «Convidar» (193): link de convite, «1 de 5» e descontos. Para todos.
class _InviteSection extends StatelessWidget {
  const _InviteSection();

  @override
  Widget build(BuildContext context) => const Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [_SectionTitle('Convidar'), InviteBenefitsCard()],
      );
}

/// «Plano Pro» do parceiro: a mensalidade e o que poupou na taxa este
/// mês (antes no Painel; pedido 2026-11-16).
class _ProSection extends ConsumerWidget {
  const _ProSection();

  static String _pts(double v) => v == v.roundToDouble() ? v.toStringAsFixed(0) : v.toStringAsFixed(1).replaceAll('.', ',');

  /// O Premium em destaque, no topo das Definições do parceiro (mockups
  /// «Definições · Pagamentos e Premium», 2026-11-21; DESIGN.md §6.3).
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final pro = ref.watch(myPartnerProProvider).value;
    if (pro == null || (!pro.active && !pro.enabled)) return const SizedBox.shrink();
    const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    String d(DateTime t) => '${t.day} ${months[t.month - 1]}';
    void open() => context.push('/partner-pro');
    final Widget card;
    if (pro.active) {
      final stats = ref.watch(partnerAnalyticsProvider(AnalyticsPeriod.month)).value;
      final saving = stats == null ? null : stats.revenue * pro.feeDiscount / 100;
      final until = pro.until;
      final price = pro.interval == 'year' ? '${euros(pro.priceYearly)}/ano' : '${euros(pro.priceMonthly)}/mês';
      card = FeaturedCard(
        tag: until == null
            ? 'Ativo'
            : pro.interval == 'gift'
                ? 'Oferta até ${d(until)}'
                : pro.hasSubscription
                    ? 'Renova a ${d(until)}'
                    : 'Até ${d(until)}',
        title: 'És Premium',
        meta: pro.interval == 'gift' ? 'Oferta da À Nossa!.' : pro.hasSubscription ? 'Depois $price, até cancelares.' : 'Não é renovado.',
        children: [
          if (saving != null)
            NumberCard(label: 'Poupaste este mês', number: euros(saving), unit: 'na taxa de serviço', color: AppTheme.inset),
          PillButton('Gerir subscrição', outlined: true, height: 44, onPressed: open),
        ],
      );
    } else {
      final trial = pro.trialAvailable;
      final m = pro.trialMonths;
      card = FeaturedCard(
        tag: trial ? '$m ${m == 1 ? 'mês' : 'meses'} grátis' : '${euros(pro.priceMonthly)}/mês',
        title: 'À Nossa! Premium',
        meta: 'Pagas menos taxa, apareces primeiro e sabes mais.',
        children: [
          MiniStats([
            ('−${_pts(pro.feeDiscount)} %', 'taxa'),
            ('+${_pts(pro.proPromotionExtraPct)} %', 'destaque'),
            ('Sem limite', 'produtos'),
          ]),
          PillButton(trial ? 'Experimentar $m ${m == 1 ? 'mês' : 'meses'} grátis' : 'Ser Premium', height: 44, onPressed: open),
        ],
      );
    }
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      const _SectionTitle('Premium'),
      card,
    ]);
  }
}

// ───────────────────────── Parceiros ─────────────────────────

class _PartnerSettings extends ConsumerWidget {
  const _PartnerSettings();

  static const _months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

  /// Um popup com linhas (Dados pessoais, Email e palavra-passe, Termos).
  void _rows(BuildContext context, String title, List<Widget> rows) => showIslandSheet<void>(
        context: context,
        builder: (c) => Padding(
          padding: const EdgeInsets.fromLTRB(20, 24, 20, 20),
          child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Text(title, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            const SizedBox(height: 8),
            SettingsGroup(children: rows),
          ]),
        ),
      );

  // Mockup «11 Definições» (2026-12-20).
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(authControllerProvider).profile;
    if (profile == null) return const SizedBox.shrink();
    final name = (profile.businessName?.isEmpty ?? true) ? profile.fullName : profile.businessName!;
    final handle = ref.watch(myUsernameProvider).value?.username;
    final pro = ref.watch(myPartnerProProvider).value;
    final account = const _AccountSection();
    final blocked = ref.watch(blockedProfilesProvider).value ?? const <String>{};

    final String proTitle;
    final String proMeta;
    if (pro != null && pro.active) {
      final until = pro.until;
      final price = pro.interval == 'year' ? '${euros(pro.priceYearly)} por ano' : '${euros(pro.priceMonthly)} por mês';
      proTitle = 'Premium ativo';
      proMeta = pro.interval == 'gift'
          ? 'Oferta da À Nossa!${until == null ? '' : ' até ${until.day} ${_months[until.month - 1]}'}'
          : until == null
              ? price
              : pro.hasSubscription
                  ? '$price, renova a ${until.day} ${_months[until.month - 1]}'
                  : 'Até ${until.day} ${_months[until.month - 1]}, não é renovado';
    } else {
      proTitle = 'Premium';
      proMeta = pro != null && pro.trialAvailable
          ? '${pro.trialMonths} ${pro.trialMonths == 1 ? 'mês grátis' : 'meses grátis'}, depois ${euros(pro.priceMonthly)} por mês'
          : 'Menos taxa em cada reserva';
    }

    return GradientScaffold(
      gradientOverride: const LinearGradient(colors: [Colors.white, Colors.white]),
      body: Column(children: [
        Expanded(
          child: ListView(
            padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, MediaQuery.paddingOf(context).top + 16, AppTheme.screenMargin, 24),
            children: [
              Align(
                alignment: Alignment.centerLeft,
                child: SnappyTap(
                  onTap: () => Navigator.of(context).maybePop(),
                  child: Container(
                    width: 44,
                    height: 44,
                    alignment: Alignment.centerLeft,
                    child: const Icon(Hi.chevronLeft, size: 24, color: AppTheme.ink),
                  ),
                ),
              ),
              const SizedBox(height: 8),
              const Text('Definições', style: TextStyle(fontSize: 28, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              const SizedBox(height: 2),
              Text([name, if (handle != null && handle.isNotEmpty) '@$handle'].join(', '),
                  style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.inkMuted)),
              const SizedBox(height: 20),
              if (pro == null || pro.active || pro.enabled)
                SnappyTap(
                  onTap: () => context.push('/partner-pro'),
                  child: Container(
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(
                      color: AppTheme.green50,
                      borderRadius: BorderRadius.circular(6),
                      border: Border.all(color: AppTheme.green100),
                    ),
                    child: Row(children: [
                      Container(
                        width: 52,
                        height: 52,
                        decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(6)),
                        child: const Icon(Hi.star, size: 24, color: Colors.white),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text(proTitle, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                          const SizedBox(height: 2),
                          Text(proMeta, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.inkMuted)),
                        ]),
                      ),
                      const Icon(Hi.chevronRight, size: 16, color: AppTheme.inkMuted),
                    ]),
                  ),
                ),
              const SettingsSectionTitle('Conta'),
              SettingsGroup(children: [
                SettingsRow(
                  label: 'Dados pessoais',
                  onTap: () => _rows(context, 'Dados pessoais', [
                    SettingsRow(label: 'Nome', value: profile.fullName, onTap: () => account._editName(context, ref, profile.fullName)),
                    if (blocked.isNotEmpty)
                      SettingsRow(label: 'Pessoas bloqueadas', value: '${blocked.length}', onTap: () => account._blockedList(context, ref)),
                    SettingsRow(label: 'Descarregar os meus dados', onTap: () => _exportData(context)),
                  ]),
                ),
                SettingsRow(
                  label: 'Email e palavra-passe',
                  onTap: () => _rows(context, 'Email e palavra-passe', [
                    SettingsRow(label: 'Email', value: profile.email),
                    SettingsRow(label: 'Mudar a palavra-passe', onTap: () => account._resetPassword(context, ref, profile.email)),
                  ]),
                ),
                SettingsRow(
                  label: 'Notificações',
                  onTap: () => _rows(context, 'Notificações', const [_PushRow()]),
                ),
              ]),
              const SettingsSectionTitle('O negócio'),
              SettingsGroup(children: [
                SettingsRow(label: 'Dados do negócio', onTap: () => context.push('/partner-business-info')),
                SettingsRow(label: 'Menus e preços', onTap: () => context.push('/partner-pricing')),
                SettingsRow(label: 'Horário e disponibilidade', onTap: () => context.push('/partner-availability')),
                SettingsRow(label: 'Localização', onTap: () => context.push('/partner-location')),
                SettingsRow(label: 'Cancelamento', onTap: () => context.push('/partner-cancellation')),
              ]),
              const SettingsSectionTitle('Pagamentos'),
              SettingsGroup(children: [
                SettingsRow(label: 'NIF e IBAN', onTap: () => context.push('/partner-payments/setup')),
                SettingsRow(label: 'Premium', onTap: () => context.push('/partner-pro')),
              ]),
              const SettingsSectionTitle('Ajuda'),
              SettingsGroup(children: [
                SettingsRow(label: 'Falar com a equipa', onTap: () => context.push('/support')),
                SettingsRow(label: 'Reportar um erro', onTap: () => showBugReportSheet(context, ref)),
                SettingsRow(label: 'Classificar a app', onTap: () => RatingPrompt.show(context, ref)),
                SettingsRow(
                  label: 'Termos e privacidade',
                  onTap: () => _rows(context, 'Termos e privacidade', [
                    SettingsRow(label: 'Termos', onTap: () => context.push('/termos')),
                    SettingsRow(label: 'Privacidade', onTap: () => context.push('/privacidade')),
                  ]),
                ),
                SettingsRow(label: 'Apagar a conta', color: const Color(0xFF9A3B27), onTap: () => account._deleteAccount(context, ref)),
              ]),
            ],
          ),
        ),
        Padding(
          padding: EdgeInsets.only(bottom: MediaQuery.paddingOf(context).bottom + 24),
          child: const SettingsSignOutText(),
        ),
      ]),
    );
  }
}

// ───────────────────────── Convidados ─────────────────────────

class _GuestSettings extends StatelessWidget {
  const _GuestSettings();

  @override
  Widget build(BuildContext context) {
    return _SettingsPage(
      title: 'Definições',
      children: [
        const _InviteSection(),
        const _SectionTitle('Conta'),
        const _AccountSection(),
        const _SectionTitle('Eventos'),
        _Group(
          children: [
            _Row(icon: Hi.sparkles, label: 'Os teus eventos', onTap: () => context.go('/meus-eventos')),
            _Row(icon: Hi.key, label: 'Juntar-me a outro evento', onTap: () => showGuestModeSheet(context)),
          ],
        ),
        const _SectionTitle('Ajuda'),
        const _HelpGroup(),
        const _SignOut(),
      ],
    );
  }
}

/// "Conta" — nome, email e alterar password. Igual para todos os tipos
/// de conta.
class _AccountSection extends ConsumerWidget {
  const _AccountSection();

  Future<void> _editName(BuildContext context, WidgetRef ref, String current) async {
    final controller = TextEditingController(text: current);
    final result = await showIslandDialog<String>(
      context: context,
      builder: (context) => IslandAlert(
        title: const Text('O teu nome'),
        content: TextField(controller: controller, autofocus: true),
        actions: [
          PressScale(child: TextButton(onPressed: () => Navigator.of(context).pop(), child: const Text('Cancelar'))),
          PressScale(child: FilledButton(
            onPressed: () => Navigator.of(context).pop(controller.text.trim()),
            child: const Text('Guardar'),
          )),
        ],
      ),
    );
    if (result == null || result.isEmpty) return;
    try {
      await ref.read(authControllerProvider.notifier).updateFullName(result);
    } catch (_) {
      if (context.mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Não foi possível guardar o nome.')),
        );
      }
    }
  }

  Future<void> _resetPassword(BuildContext context, WidgetRef ref, String email) async {
    var message = 'Enviámos um email para $email com o link para mudar a password.';
    try {
      await ref.read(authControllerProvider.notifier).requestPasswordReset(email);
    } catch (_) {
      message = 'Não foi possível enviar o email. Tenta daqui a uns minutos.';
    }
    if (context.mounted) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(message)));
    }
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(authControllerProvider).profile;
    if (profile == null) return const SizedBox.shrink();
    return _Group(
      children: [
        _Row(
          icon: Hi.user,
          label: 'Nome',
          value: profile.fullName,
          onTap: () => _editName(context, ref, profile.fullName),
        ),
        _Row(icon: Hi.envelope, label: 'Email', value: profile.email),
        _Row(
          icon: Hi.lockClosed,
          label: 'Mudar password',
          onTap: () => _resetPassword(context, ref, profile.email),
        ),
        // NIF opcional nas faturas da taxa de serviço (migração 132).
        // Organizadores e convidados (cada um o seu NIF). Parceiros: NIF da verificação.
        if (profile.role != UserRole.partner)
          _Row(
            icon: Hi.documentText,
            label: 'Dados de faturação',
            value: ref.watch(billingDetailsProvider).value?.nif ?? 'Consumidor final',
            onTap: () => _editBilling(context, ref),
          ),
        // Pessoas bloqueadas (migração 130, exigência das lojas).
        if ((ref.watch(blockedProfilesProvider).value ?? const <String>{}).isNotEmpty)
          _Row(
            icon: Hi.noSymbol,
            label: 'Pessoas bloqueadas',
            value: '${ref.watch(blockedProfilesProvider).value!.length}',
            onTap: () => _blockedList(context, ref),
          ),
        // Notificações no telemóvel (lista de conformidade, 2026-11-08).
        const _PushRow(),
        // Direito de acesso e portabilidade (RGPD, migração 167).
        _Row(
          icon: Hi.arrowDownTray,
          label: 'Descarregar os meus dados',
          onTap: () => _exportData(context),
        ),
        // Direito ao apagamento (RGPD, 2026-10-25).
        _Row(
          icon: Hi.trash,
          label: 'Apagar conta',
          color: const Color(0xFFA3412E),
          onTap: () => _deleteAccount(context, ref),
        ),
      ],
    );
  }

  Future<void> _editBilling(BuildContext context, WidgetRef ref) async {
    final current = ref.read(billingDetailsProvider).value ?? const BillingDetails();
    final nif = TextEditingController(text: current.nif ?? '');
    final name = TextEditingController(text: current.name ?? '');
    String? error;
    final ok = await showIslandDialog<bool>(
      context: context,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setState) => IslandAlert(
          title: const Text('Dados de faturação'),
          content: Column(mainAxisSize: MainAxisSize.min, children: [
            const Text(
              'Opcional. Aparecem nas faturas da taxa de serviço. Sem NIF, a fatura sai como consumidor final.',
              style: TextStyle(fontSize: 13, color: AppTheme.inkMuted, height: 1.35),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: nif,
              keyboardType: TextInputType.number,
              maxLength: 9,
              decoration: InputDecoration(labelText: 'NIF', errorText: error, counterText: ''),
            ),
            TextField(controller: name, decoration: const InputDecoration(labelText: 'Nome na fatura (opcional)')),
          ]),
          actions: [
            PressScale(child: TextButton(onPressed: () => Navigator.of(ctx).pop(false), child: const Text('Cancelar'))),
            PressScale(child: FilledButton(
              onPressed: () {
                final v = nif.text.trim();
                if (v.isNotEmpty && !isValidNif(v)) {
                  setState(() => error = 'NIF inválido');
                  return;
                }
                Navigator.of(ctx).pop(true);
              },
              child: const Text('Guardar'),
            )),
          ],
        ),
      ),
    );
    if (ok != true) return;
    try {
      await saveBillingDetails(ref, nif: nif.text, name: name.text);
    } catch (_) {
      if (context.mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível guardar.')));
      }
    }
  }

  Future<void> _blockedList(BuildContext context, WidgetRef ref) async {
    final ids = (ref.read(blockedProfilesProvider).value ?? const <String>{}).toList();
    final names = <String, String>{};
    try {
      final rows = await supabase.from('profiles').select('id, full_name').inFilter('id', ids) as List;
      for (final r in rows) {
        names[(r as Map)['id'] as String] = (r['full_name'] as String?) ?? '';
      }
    } catch (_) {}
    if (!context.mounted) return;
    await showIslandSheet<void>(
      context: context,
      builder: (ctx) => Consumer(builder: (ctx, ref, _) {
        final current = ref.watch(blockedProfilesProvider).value ?? const <String>{};
        return SafeArea(
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 12),
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              const Padding(
                padding: EdgeInsets.fromLTRB(20, 4, 20, 8),
                child: Text('Pessoas bloqueadas', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
              ),
              if (current.isEmpty)
                const Padding(padding: EdgeInsets.all(20), child: Text('Não tens ninguém bloqueado.')),
              for (final id in current)
                ListTile(
                  title: Text((names[id] ?? '').isEmpty ? 'Pessoa bloqueada' : names[id]!),
                  trailing: PressScale(child: TextButton(
                    onPressed: () => unblockProfile(ref, id),
                    child: const Text('Desbloquear'),
                  )),
                ),
            ]),
          ),
        );
      }),
    );
  }

  Future<void> _deleteAccount(BuildContext context, WidgetRef ref) async {
    final controller = TextEditingController();
    final ok = await showIslandDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setState) => IslandAlert(
          title: const Text('Apagar a conta?'),
          content: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: [
            const Text(
              'Apagamos o teu perfil, os teus eventos (convidados, tarefas, galeria, mesas e orçamento), as tuas fotos, '
              'mensagens de grupo e notificações. Não dá para voltar atrás.\n\n'
              'Por lei, guardamos o registo dos pagamentos já feitos, sem o teu nome. '
              'Se tiveres reservas ativas, tens de as cancelar ou esperar que o evento passe.',
              style: TextStyle(fontSize: AppFontSize.md, height: 1.45, color: AppTheme.ink),
            ),
            const SizedBox(height: 14),
            const Text('Escreve APAGAR para confirmar.', style: TextStyle(fontSize: AppFontSize.md, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            const SizedBox(height: 6),
            TextField(
              controller: controller,
              autocorrect: false,
              textCapitalization: TextCapitalization.characters,
              onChanged: (_) => setState(() {}),
            ),
          ]),
          actions: [
            PressScale(child: TextButton(onPressed: () => Navigator.of(context).pop(false), child: const Text('Cancelar'))),
            PressScale(child: FilledButton(
              style: FilledButton.styleFrom(backgroundColor: const Color(0xFFA3412E)),
              onPressed: controller.text.trim().toUpperCase() == 'APAGAR' ? () => Navigator.of(context).pop(true) : null,
              child: const Text('Apagar conta'),
            )),
          ],
        ),
      ),
    );
    if (ok != true || !context.mounted) return;
    final messenger = ScaffoldMessenger.of(context);
    try {
      await supabase.functions.invoke('delete-account', body: {'confirm': true});
      messenger.showSnackBar(const SnackBar(content: Text('A tua conta foi apagada.')));
      await ref.read(authControllerProvider.notifier).logout();
    } on FunctionException catch (e) {
      final d = e.details;
      final code = d is Map ? d['error'] : null;
      final count = d is Map ? d['count'] : null;
      messenger.showSnackBar(SnackBar(
        content: Text(code == 'active_bookings'
            ? 'Tens ${count ?? 'algumas'} reservas ativas. Cancela-as ou espera que o evento passe para apagares a conta.'
            : 'Não foi possível apagar a conta. Tenta outra vez ou fala com a equipa.'),
      ));
    } catch (_) {
      messenger.showSnackBar(const SnackBar(content: Text('Não foi possível apagar a conta. Verifica a ligação.')));
    }
  }
}

/// Versão publicada (commit), para saber se o telemóvel já tem a última.
const _appVersion = String.fromEnvironment('APP_VERSION', defaultValue: 'local');

extension on Widget {
  Widget withVersion() => Column(children: [
        this,
        Padding(
          padding: const EdgeInsets.only(top: 6),
          child: Text('Versão $_appVersion',
              style: const TextStyle(fontSize: AppFontSize.xs, color: AppTheme.inkMuted)),
        ),
      ]);
}

/// Descarrega os dados pessoais da conta num ficheiro JSON (migração 167).
Future<void> _exportData(BuildContext context) async {
  final messenger = ScaffoldMessenger.of(context);
  messenger.showSnackBar(const SnackBar(content: Text('A preparar os teus dados…')));
  try {
    final data = await supabase.rpc('export_my_data');
    final json = const JsonEncoder.withIndent('  ').convert(data);
    final now = DateTime.now();
    final stamp = '${now.year}${now.month.toString().padLeft(2, '0')}${now.day.toString().padLeft(2, '0')}';
    await deliverFile(Uint8List.fromList(utf8.encode(json)), 'a-nossa-os-meus-dados-$stamp.json', 'application/json');
  } catch (_) {
    messenger.showSnackBar(const SnackBar(content: Text('Não foi possível preparar os dados. Tenta outra vez ou fala com a equipa.')));
  }
}

/// Ligar/desligar as notificações neste dispositivo.
class _PushRow extends StatefulWidget {
  const _PushRow();
  @override
  State<_PushRow> createState() => _PushRowState();
}

class _PushRowState extends State<_PushRow> {
  PushStatus _status = PushNotifications.status();
  bool _off = false;
  bool _busy = false;

  @override
  void initState() {
    super.initState();
    PushNotifications.isOff().then((v) {
      if (mounted) setState(() => _off = v);
    });
  }

  Future<void> _toggle(bool on) async {
    setState(() => _busy = true);
    if (on) {
      final st = await PushNotifications.enable();
      if (mounted) setState(() {
        _status = st;
        _off = st != PushStatus.enabled;
      });
      if (st == PushStatus.denied && mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
          content: Text('As notificações estão bloqueadas nas definições do telemóvel para esta app.'),
        ));
      }
    } else {
      await PushNotifications.turnOff();
      if (mounted) setState(() => _off = true);
    }
    if (mounted) setState(() => _busy = false);
  }

  @override
  Widget build(BuildContext context) {
    if (_status == PushStatus.unsupported) return const SizedBox.shrink();
    final on = _status == PushStatus.enabled && !_off;
    final sub = switch (_status) {
      PushStatus.iosInstall => 'Adiciona a app ao ecrã principal para as receber',
      PushStatus.denied => 'Bloqueadas nas definições do telemóvel',
      _ => on ? 'Mensagens, pedidos e lembretes' : 'Desligadas neste dispositivo',
    };
    return ConstrainedBox(
      constraints: const BoxConstraints(minHeight: 56),
      child: Row(children: [
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
            const Text('Notificações', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            Text(sub, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
          ]),
        ),
        Switch.adaptive(
          value: on,
          activeTrackColor: AppTheme.accentOliveDark,
          onChanged: _busy || _status == PushStatus.iosInstall || _status == PushStatus.denied ? null : _toggle,
        ),
      ]),
    );
  }
}


/// Definições → "Eventos arquivados e apagados" (migração 185).
class HiddenEventsScreen extends ConsumerWidget {
  const HiddenEventsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final list = ref.watch(hiddenEventsProvider).value ?? const <HiddenEvent>[];
    final archived = list.where((e) => !e.deleted).toList();
    final deleted = list.where((e) => e.deleted).toList();
    return SettingsScaffold(
      title: 'Arquivados e apagados',
      children: [
        if (list.isEmpty)
          const Padding(
            padding: EdgeInsets.only(top: 20),
            child: Text('Não tens eventos arquivados nem apagados.',
                style: TextStyle(fontSize: 14, color: AppTheme.inkMuted)),
          ),
        if (archived.isNotEmpty) ...[
          const SettingsSectionTitle('Arquivados'),
          SettingsGroup(children: [for (final e in archived) _HiddenEventRow(e)]),
        ],
        if (deleted.isNotEmpty) ...[
          const SettingsSectionTitle('Apagados'),
          SettingsGroup(children: [for (final e in deleted) _HiddenEventRow(e)]),
          const Padding(
            padding: EdgeInsets.fromLTRB(4, 10, 4, 0),
            child: Text(
              'Os apagados não aparecem a ninguém. Restaura-os quando quiseres, ou apaga-os de vez se não tiverem pedidos a parceiros, bilhetes ou presentes.',
              style: TextStyle(fontSize: 13, height: 1.4, color: AppTheme.inkMuted),
            ),
          ),
        ],
      ],
    );
  }
}

class _HiddenEventRow extends ConsumerStatefulWidget {
  final HiddenEvent event;
  const _HiddenEventRow(this.event);

  @override
  ConsumerState<_HiddenEventRow> createState() => _HiddenEventRowState();
}

class _HiddenEventRowState extends ConsumerState<_HiddenEventRow> {
  bool _busy = false;
  bool _confirmPurge = false;

  Future<void> _run(Future<void> Function() action, String ok) async {
    setState(() => _busy = true);
    final messenger = ScaffoldMessenger.of(context);
    try {
      await action();
      final me = ref.read(authControllerProvider).profile?.id;
      if (me != null) await ref.read(eventControllerProvider.notifier).load(me);
      ref.invalidate(hiddenEventsProvider);
      messenger.showSnackBar(SnackBar(content: Text(ok)));
    } catch (e) {
      messenger.showSnackBar(SnackBar(content: Text(eventActionError(e))));
    } finally {
      if (mounted) {
        setState(() {
          _busy = false;
          _confirmPurge = false;
        });
      }
    }
  }

  Widget _pill(String text, {bool dark = false, VoidCallback? onTap}) => SnappyTap(
        onTap: _busy ? null : onTap,
        child: Container(
          height: 36,
          padding: const EdgeInsets.symmetric(horizontal: 14),
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: dark ? AppTheme.ink : Colors.white,
            borderRadius: BorderRadius.circular(18),
            border: dark ? null : Border.all(color: AppTheme.ink, width: 1.5),
          ),
          child: Text(text, style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: dark ? Colors.white : AppTheme.ink)),
        ),
      );

  @override
  Widget build(BuildContext context) {
    final e = widget.event;
    final date = e.date == null ? null : formatEventDateCaps(e.date!);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 12),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Row(children: [
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(e.name.isEmpty ? 'Evento' : capFirst(e.name),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              if (date != null) Text(date, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
            ]),
          ),
          const SizedBox(width: 10),
          _pill('Restaurar', dark: true, onTap: () => _run(() => restoreEvent(e.id), 'Evento restaurado.')),
        ]),
        if (e.deleted && e.mine) ...[
          const SizedBox(height: 10),
          if (!_confirmPurge)
            Align(
              alignment: Alignment.centerLeft,
              child: SnappyTap(
                onTap: _busy ? null : () => setState(() => _confirmPurge = true),
                child: const Text('Apagar de vez',
                    style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppStatusColors.declined)),
              ),
            )
          else
            Row(children: [
              const Expanded(
                child: Text('Apagar de vez? Não dá para desfazer.',
                    style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppStatusColors.declined)),
              ),
              _pill('Não', onTap: () => setState(() => _confirmPurge = false)),
              const SizedBox(width: 6),
              _pill('Apagar', dark: true, onTap: () => _run(() => purgeEvent(e.id), 'Evento apagado de vez.')),
            ]),
        ],
      ]),
    );
  }
}
