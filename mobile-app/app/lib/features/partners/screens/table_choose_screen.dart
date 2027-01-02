import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/auth/auth_controller.dart';
import '../../../core/event/event_controller.dart';
import '../../../core/home/home_providers.dart' show coupleBookingsProvider, organizerFeeForPartnerProvider;
import '../../../core/models/models.dart';
import '../../../core/partner_app/extra_layout.dart';
import '../../../core/partners/partner_providers.dart';
import '../../../core/supabase/supabase_config.dart';
import '../../../core/table/table_draft.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/guest_home/menu_prepick.dart' show clearMenuPrepick;
import '../../../shared/widgets/top_photo_row.dart';
import '../../../shared/widgets/top_fade.dart';
import '../../../shared/money.dart';
import '../../../shared/widgets/app_progress.dart' show AppProgressBar;
import '../../../shared/widgets/estrela.dart';
import '../../../shared/widgets/island_sheet.dart' show showIslandSheet;
import '../../../shared/widgets/line_tabs.dart' show LineTab, LineTabs;
import '../../../shared/widgets/press_scale.dart';
import '../../../shared/widgets/push_ask_sheet.dart' show askPushForReservation;
import '../../../shared/widgets/sized_network_image.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/step_slide.dart';
import '../../guests/widgets/invite_sheet.dart' show showInviteSheet;
import '../../payments/open_payment.dart' show openPaymentFlow;
import '../widgets/table_reserve_sheet.dart' show tableDay;

const _ink = AppTheme.ink;
const _muted = AppTheme.inkMuted;
const _g900 = Color(0xFF263B2D);
const _g100 = Color(0xFFE2EDE5);
const _g50 = Color(0xFFF1F6F2);
const _caps = TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: _muted);
const _name16 = TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: _ink);
const _meta13 = TextStyle(fontSize: 13, color: _muted, height: 1.35);
const _tab = [FontFeature.tabularFigures()];

/// «3 €», «2,50 €» (os cêntimos só quando os há).
String _eur(num v) => v == v.roundToDouble() ? euros(v) : euros(v, cents: true);

/// Contas sempre com os cêntimos («72,00 €»).
String _eurC(num v) => euros(v, cents: true);

enum _Done { none, paid, later, saved, pending }

/// Os menus abertos, o «Dividir» e o «Está tudo?» de uma reserva de mesa
/// (mockups 17, 17c, 17d, 17e, 17f, 20 e 20′; migração 274), e o fim
/// (18d, 18d′, 18d″, 18e, 18e′). Os 3 passos: Menus (um menu de cada vez,
/// com os extras só desse menu e as alergias), Dividir (só com mais do que
/// um menu) e Pagar.
class TableChooseScreen extends ConsumerStatefulWidget {
  final TableChooseArgs args;
  const TableChooseScreen({super.key, required this.args});

  @override
  ConsumerState<TableChooseScreen> createState() => _TableChooseScreenState();
}

class _TableChooseScreenState extends ConsumerState<TableChooseScreen> {
  int _step = 0; // 0 Menus, 1 Dividir, 2 Pagar
  int _menu = 0; // o menu aberto no passo Menus
  int _section = 0;
  bool _forSplit = false; // com um só menu: «Para ti» / «Para dividir»
  bool _busy = false;
  String? _error;

  /// Topo preso em lock-in (17k, 17l): ao descer 40, o menu reduz-se e as
  /// abas ficam presas; ao voltar para cima, volta ao normal.
  final _list = ScrollController();
  bool _compact = false;

  void _onList() {
    if (!_list.hasClients) return;
    final o = _list.offset;
    if (!_compact && o > 40) {
      setState(() => _compact = true);
    } else if (_compact && o < 16) {
      setState(() => _compact = false);
    }
  }
  _Done _done = _Done.none;

  TableDraft get d => widget.args.draft;

  List<ServicePackage> get _chosen => [for (final p in widget.args.menus) if ((d.menus[p.id] ?? 0) > 0) p];
  bool get _single => d.menuCount == 1;

  @override
  void initState() {
    super.initState();
    d.addListener(_changed);
    _list.addListener(_onList);
  }

  @override
  void dispose() {
    d.removeListener(_changed);
    _list.dispose();
    super.dispose();
  }

  void _changed() {
    if (mounted) setState(() {});
  }

  DateTime get _payOpens => d.date.subtract(const Duration(days: 60));
  DateTime get _payUntil => d.date.subtract(const Duration(days: 2));
  bool get _beforeOpen {
    final now = DateTime.now();
    return DateTime(now.year, now.month, now.day).isBefore(_payOpens);
  }

  bool get _pending => d.slot != 'ok';

  /// Em cima da hora (menos de 2 dias para o jantar): quem reserva paga já e
  /// a mesa fica guardada 15 min; os outros pagam até 2 h antes (274).
  bool get _short {
    final n = DateTime.now();
    return d.date.subtract(const Duration(days: 2)).isBefore(DateTime(n.year, n.month, n.day));
  }

  DateTime get _start {
    final p = d.time.split(':');
    return DateTime(d.date.year, d.date.month, d.date.day, int.tryParse(p.first) ?? 20, p.length > 1 ? int.tryParse(p[1]) ?? 0 : 0);
  }

  /// 2 h antes do jantar; reservada a menos de 2 h, 15 min depois (274).
  DateTime get _othersUntil {
    final twoH = _start.subtract(const Duration(hours: 2));
    final floor = DateTime.now().add(const Duration(minutes: 15));
    return twoH.isAfter(floor) ? twoH : floor;
  }
  DateTime get _holdUntil => d.result?.holdUntil ?? DateTime.now().add(const Duration(minutes: 15));
  bool get _under24h => DateTime.now().isAfter(_start.subtract(const Duration(hours: 24)));

  /// «até Qua 7 jan» ou, em cima da hora, «até às 18:30».
  String get _othersUntilText => _short ? 'até às ${_hm(_othersUntil)}' : 'até ${tableDay(_payUntil)}';

  DateTime get _changeUntil {
    final p = d.time.split(':');
    return DateTime(d.date.year, d.date.month, d.date.day, int.tryParse(p.first) ?? 20, int.tryParse(p.last) ?? 0)
        .subtract(const Duration(hours: 12));
  }

  String _hm(DateTime t) => '${t.hour}:${t.minute.toString().padLeft(2, '0')}';

  void _go(int step, {int menu = 0}) => setState(() {
        _compact = false;
        if (_list.hasClients) _list.jumpTo(0);
        _step = step;
        _menu = menu;
        _section = step == 1 ? 0 : _section;
        _error = null;
      });

  void _back() {
    if (_step == 2) return _go(_single ? 0 : 1, menu: _single ? 0 : _chosen.length - 1);
    if (_step == 1) return _go(0, menu: _chosen.length - 1);
    if (_menu > 0) return _go(0, menu: _menu - 1);
    Navigator.of(context).pop();
  }

  void _next() {
    if (_step == 0 && _menu < _chosen.length - 1) return _go(0, menu: _menu + 1);
    if (_step == 0 && !_single) return _go(1);
    _go(2);
  }

  @override
  Widget build(BuildContext context) {
    final extras = ref.watch(partnerExtrasForProvider(d.partnerId)).value ?? const <ServiceExtra>[];
    final structure = ref.watch(partnerExtraStructureProvider(d.partnerId)).value;
    final links = ref.watch(partnerPackageLinksForProvider(d.partnerId)).value ?? const <PackageLink>[];
    final layout = ExtraLayout(extras: extras, groups: structure?.$1 ?? const [], placements: structure?.$2 ?? const []);
    final fee = ref.watch(organizerFeeForPartnerProvider(d.partnerId)).value;
    final sections = [for (final s in layout.sections(hideEmpty: true)) (s.label, s.all)];
    final chosen = _chosen;
    if (chosen.isEmpty && _done == _Done.none) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) Navigator.of(context).pop();
      });
      return const Scaffold(backgroundColor: Colors.white);
    }
    final menus = d.menusTotal(widget.args.menus);
    final ext = d.extrasTotal(widget.args.menus, extras, layout, links);
    final split = d.splitTotal(extras);
    final total = menus + ext + split;
    final feeAmount = fee == null || total <= 0 ? 0.0 : fee.feeForPayment(total, total);
    final topPad = MediaQuery.paddingOf(context).top;

    if (_done != _Done.none) return _donePage(total + feeAmount, feeAmount);

    final (header, body) = switch (_step) {
      0 => _menuStep(chosen[_menu.clamp(0, chosen.length - 1)], sections, layout, links),
      1 => _splitStep(sections),
      _ => (const <Widget>[], _payStep(chosen, extras, layout, links, total, feeAmount)),
    };
    final count = '${d.menuCount} DE ${d.people} MENUS${d.extrasCount > 0 ? ', ${d.extrasCount} ${d.extrasCount == 1 ? 'EXTRA' : 'EXTRAS'}' : ''}';
    final lastMenu = _menu >= chosen.length - 1;

    return PopScope(
      canPop: _step == 0 && _menu == 0,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop) _back();
      },
      child: Scaffold(
        backgroundColor: Colors.white,
        body: Stack(children: [
          if (_step == 2)
            Positioned.fill(
              child: ListView(
                padding: EdgeInsets.only(top: topPad + 84, bottom: MediaQuery.paddingOf(context).bottom + 150),
                children: [
                  _Steps(step: _step, skipSplit: _single),
                  StepSlide(
                    id: '$_step-$_menu',
                    order: _step * 100 + _menu,
                    child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: body),
                  ),
                ],
              ),
            )
          else
            // Os passos, o menu e as abas ficam presos; só a lista corre por
            // baixo, com o esbatido quando está presa (17k, 17l).
            Positioned.fill(
              child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                SizedBox(height: topPad + 84),
                _Steps(step: _step, skipSplit: _single),
                ColoredBox(
                  color: Colors.white,
                  child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: header),
                ),
                Expanded(
                  child: Stack(children: [
                    Positioned.fill(
                      child: ListView(
                        controller: _list,
                        // +40: ao reduzir, a lista cresce e não pode voltar a abrir sozinha.
                        padding: EdgeInsets.only(top: 4, bottom: MediaQuery.paddingOf(context).bottom + 190),
                        children: [
                          StepSlide(
                            id: '$_step-$_menu',
                            order: _step * 100 + _menu,
                            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: body),
                          ),
                        ],
                      ),
                    ),
                    Positioned(
                      left: 0,
                      right: 0,
                      top: 0,
                      child: IgnorePointer(
                        child: AnimatedOpacity(
                          opacity: _compact ? 1 : 0,
                          duration: const Duration(milliseconds: 320),
                          child: const TopFade(),
                        ),
                      ),
                    ),
                  ]),
                ),
              ]),
            ),
          Positioned(left: 0, right: 0, top: 0, child: _RestLine(draft: d, onBack: _back, onClose: _askExit, topPad: topPad)),
          if (_step < 2)
            _CountBar(
              label: count,
              value: _eur(total),
              button: _step == 0 && !lastMenu
                  ? 'Próximo menu'
                  : _step == 0 && !_single
                      ? 'Para dividir'
                      : 'Ver e pagar',
              onTap: _next,
            )
          else
            _PayBar(
              primary: _pending ? 'Enviar pedido' : (_beforeOpen ? 'Guardar e reservar' : 'Pagar'),
              secondary: _pending || _beforeOpen || _short ? null : 'Pagar mais tarde',
              note: _pending
                  ? 'A ${d.partnerName} confirma se tem mesa. Só pagas depois.'
                  : _beforeOpen
                      ? 'Pagas a partir de ${tableDay(_payOpens)}, até ${tableDay(_payUntil)}'
                      : _short
                          ? 'Guardada até às ${_hm(_holdUntil)}'
                          : null,
              busy: _busy,
              onPrimary: () => _finish(payNow: !_pending && !_beforeOpen),
              onSecondary: () => _finish(payNow: false),
            ),
        ]),
      ),
    );
  }

  // ---------- passo Menus ----------
  (List<Widget>, List<Widget>) _menuStep(ServicePackage p, List<(String, List<ServiceExtra>)> allSections, ExtraLayout layout, List<PackageLink> links) {
    final chosen = _chosen;
    // Com vários menus, as Entradas vêm para a mesa: só no passo «Dividir» (17g).
    final sections = _single ? allSections : [for (final s in allSections) if (s.$1 != 'Entradas') s];
    final n = d.menus[p.id] ?? 0;
    final sec = sections.isEmpty ? null : sections[_section.clamp(0, sections.length - 1)];
    // Com um só menu, as Entradas abrem em «Para dividir» (o normal é partilhar).
    // Em cima, presos (17k): «Menu 2 de 7», o menu (reduzido ao descer) e as abas.
    final header = <Widget>[
      Padding(
        padding: const EdgeInsets.fromLTRB(20, 10, 20, 0),
        child: Row(children: [
          Flexible(
            child: Text.rich(
              TextSpan(children: [
                TextSpan(text: 'Menu ${_menu + 1} de ${chosen.length}', style: const TextStyle(fontWeight: FontWeight.w700, color: _ink)),
                TextSpan(text: ', ${p.name.replaceFirst(RegExp(r'^Menu\s+', caseSensitive: false), '')}, $n'),
              ]),
              style: const TextStyle(fontSize: 13, color: _muted),
            ),
          ),
          _InfoI(
            label: 'Os extras de cada menu',
            onTap: () => _info(
              'Os extras de cada menu',
              'Menu ${_menu + 1} de ${chosen.length}, ${p.name.replaceFirst(RegExp(r'^Menu\s+', caseSensitive: false), '')}',
              _single
                  ? const [
                      'O que vem com o menu já está escolhido («Incluído»).',
                      '«Para ti» é só teu.',
                      '«Para dividir» vem para a mesa e divide-se por quem o escolher.',
                    ]
                  : const [
                      'O que vem com o menu já está escolhido («Incluído»).',
                      'As bebidas e sobremesas que juntas aqui são só deste menu.',
                      'As entradas vêm para a mesa: escolhes no passo «Dividir», depois dos menus.',
                    ],
            ),
          ),
          const Spacer(),
          for (var i = 0; i < chosen.length; i++) ...[
            if (i > 0) const SizedBox(width: 6),
            Container(
              width: 8,
              height: 8,
              decoration: BoxDecoration(shape: BoxShape.circle, color: i <= _menu ? AppTheme.action : const Color(0xFFE0E0E0)),
            ),
          ],
        ]),
      ),
      AnimatedCrossFade(
        duration: const Duration(milliseconds: 320),
        sizeCurve: Curves.easeInOutCubic,
        // Um sai antes de o outro entrar (nada fica por cima de nada).
        firstCurve: const Interval(0, 0.5, curve: Curves.easeOut),
        secondCurve: const Interval(0.5, 1, curve: Curves.easeIn),
        crossFadeState: _compact ? CrossFadeState.showSecond : CrossFadeState.showFirst,
        // Reduzido (17k): a foto 40, o nome e o preço numa linha de 56.
        secondChild: Padding(
          padding: const EdgeInsets.fromLTRB(20, 4, 20, 0),
          child: SizedBox(
            height: 56,
            child: Row(children: [
              _Photo(url: p.imageUrl, size: 40),
              const SizedBox(width: 12),
              Expanded(child: Text(p.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: _name16)),
              const SizedBox(width: 12),
              Text.rich(
                TextSpan(children: [
                  TextSpan(text: _eur(TableDraft.menuPrice(p, d.isGroup))),
                  const TextSpan(text: ' por pessoa', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w400, color: _muted)),
                ]),
                style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: _ink),
              ),
            ]),
          ),
        ),
        firstChild: Padding(
        padding: const EdgeInsets.fromLTRB(20, 18, 20, 0),
        child: TopPhotoRow(
          photo: _Photo(url: p.imageUrl, size: 52),
          body: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(p.name, style: _name16),
            const SizedBox(height: 2),
            Text(_includesLine(p), maxLines: 2, overflow: TextOverflow.ellipsis, style: _meta13),
          ]),
          trailing: [
            const SizedBox(width: 12),
            Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
              Text(_eur(TableDraft.menuPrice(p, d.isGroup)), style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: _ink)),
              const Text('por pessoa', style: _meta13),
            ]),
          ],
        ),
      ),
      ),
      if (sections.isNotEmpty) ...[
        SizedBox(height: _compact ? 4 : 16),
        LineTabs(
          accent: true,
          tabs: [for (final s in sections) LineTab(s.$1)],
          selected: _section.clamp(0, sections.length - 1),
          onSelect: (i) => setState(() {
            _section = i;
            if (_single) _forSplit = sections[i].$1 == 'Entradas';
          }),
        ),
        if (_single)
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 16, 20, 4),
            child: Row(children: [
              _Pill(label: 'Para ti', on: !_forSplit, onTap: () => setState(() => _forSplit = false)),
              const SizedBox(width: 8),
              _Pill(label: 'Para dividir', on: _forSplit, onTap: () => setState(() => _forSplit = true)),
            ]),
          ),
      ],
    ];
    // Por baixo corre só a lista (os extras e as alergias).
    final body = <Widget>[
      if (sec != null)
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20),
          child: Column(children: [
            for (final (i, e) in sec.$2.indexed) _extraRow(e, i == 0, p, n, layout, links),
            const Divider(height: 1, thickness: 1, color: AppTheme.line),
          ]),
        ),
      ..._allergies(),
    ];
    return (header, body);
  }

  String _includesLine(ServicePackage p) {
    final desc = p.description.trim().split('\n').first;
    return desc.isNotEmpty ? desc : p.includes.take(3).join(', ');
  }

  Widget _extraRow(ServiceExtra e, bool first, ServicePackage p, int n, ExtraLayout layout, List<PackageLink> links) {
    final mode = layout.includedMode(e.id, p.id, links, isGroup: d.isGroup);
    if (_single && _forSplit) {
      return _ExtraLine(
        extra: e,
        first: first,
        sub: _eur(e.price),
        trailing: _Stepper(value: d.split[e.id] ?? 0, onChanged: (v) => d.setSplit(e.id, v), label: e.name),
      );
    }
    if (mode != null) {
      final q = d.menuExtras[p.id]?[e.id] ?? 0;
      // Incluído: um por pessoa ou à discrição. Um por pessoa ainda deixa
      // juntar mais (pagam-se à parte).
      if (mode == 'open') {
        return _ExtraLine(extra: e, first: first, sub: 'Vem com o menu', trailing: const _SoftChip('À discrição'));
      }
      return _ExtraLine(
        extra: e,
        first: first,
        sub: q > n ? 'Vem com o menu, ${_eur(e.price)} cada a mais' : 'Vem com o menu',
        trailing: q == 0
            ? SnappyTap(
                onTap: () => d.setMenuExtra(p.id, e.id, n + 1),
                child: _SoftChip('Incluído, $n'),
              )
            : _Stepper(value: q, onChanged: (v) => d.setMenuExtra(p.id, e.id, v <= n ? 0 : v), label: e.name),
      );
    }
    return _ExtraLine(
      extra: e,
      first: first,
      sub: _eur(e.price),
      trailing: _Stepper(value: d.menuExtras[p.id]?[e.id] ?? 0, onChanged: (v) => d.setMenuExtra(p.id, e.id, v), label: e.name),
    );
  }

  /// As alergias de cada menu: o meu à parte e os outros juntos.
  List<Widget> _allergies() {
    final rows = <(String, ServicePackage, int, int)>[]; // nome, menu, primeiro, quantos
    var mine = true;
    for (final p in _chosen) {
      final n = d.menus[p.id] ?? 0;
      if (mine) {
        rows.add(('${p.name}, o teu', p, 0, 1));
        if (n > 1) rows.add(('${p.name}, ${n - 1}', p, 1, n - 1));
        mine = false;
      } else {
        rows.add((n == 1 ? p.name : '${p.name}, $n', p, 0, n));
      }
    }
    return [
      Padding(
        padding: const EdgeInsets.fromLTRB(20, 14, 8, 0),
        child: Row(children: [
          const Text('ALERGIAS OU INTOLERÂNCIAS', maxLines: 1, softWrap: false, style: _caps),
          _InfoI(
            label: 'Alergias ou intolerâncias',
            onTap: () => _info(
              'Alergias ou intolerâncias',
              'De cada menu',
              [
                'Vão com o pedido para a cozinha da ${d.partnerName}.',
                'Toca numa linha para escrever, p.ex. sem glúten. «Nenhuma» fica por omissão.',
                if (!d.eachPays && d.menuCount > 1) 'Quando os convidados entrarem, cada um vê o menu que lhe calhou, pode mudar e diz as suas.',
              ],
            ),
          ),
          const Spacer(),
        ]),
      ),
      Padding(
        padding: const EdgeInsets.symmetric(horizontal: 20),
        child: Column(children: [
          for (final (i, r) in rows.indexed)
            _AllergyRow(
              title: r.$1,
              first: i == 0,
              value: (d.allergies[r.$2.id] ?? const <String>[]).skip(r.$3).take(r.$4).firstWhere((x) => x.trim().isNotEmpty, orElse: () => ''),
              onTap: () async {
                final cur = (d.allergies[r.$2.id] ?? const <String>[]).skip(r.$3).firstOrNull ?? '';
                final v = await _askAllergy(r.$1, cur);
                if (v == null) return;
                for (var k = r.$3; k < r.$3 + r.$4; k++) {
                  d.setAllergy(r.$2.id, k, v);
                }
              },
            ),
        ]),
      ),
    ];
  }

  /// O popup do ⓘ: o título 22, a meta 13, as frases 14 e «OK».
  void _info(String title, String meta, List<String> lines) => showIslandSheet<void>(
        context: context,
        builder: (ctx) => SafeArea(
          top: false,
          child: Padding(
            padding: const EdgeInsets.fromLTRB(20, 26, 20, 16),
            child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              Text(title, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: _ink)),
              const SizedBox(height: 4),
              Text(meta, style: _meta13),
              const SizedBox(height: 16),
              // As frases numa caixa cinzenta, uma por linha (pedido 2027-01-02:
              // «dentro de uma caixa cinza como o resto dos popups»).
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
                child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                  for (final (i, l) in lines.indexed)
                    Container(
                      padding: const EdgeInsets.symmetric(vertical: 12),
                      decoration: BoxDecoration(border: i == 0 ? null : const Border(top: BorderSide(color: AppTheme.line))),
                      child: Text(l, style: const TextStyle(fontSize: 14, height: 1.4, color: _ink)),
                    ),
                ]),
              ),
              const SizedBox(height: 18),
              _GreenBtn('OK', big: true, onTap: () => Navigator.of(ctx).pop()),
            ]),
          ),
        ),
      );

  /// O «×» (17i): «Não queres continuar?» com o resumo, «Sair» e «Continuar».
  Future<void> _askExit() async {
    final extras = d.extrasCount;
    final leave = await showIslandSheet<bool>(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => SafeArea(
        top: false,
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(20, 22, 20, 16),
          child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            const Center(child: EstrelaMascot(Estrela.triste, size: 96)),
            const SizedBox(height: 12),
            const Text('Não queres continuar?', textAlign: TextAlign.center, style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: _ink)),
            const SizedBox(height: 4),
            const Text('A mesa ainda não está reservada. Se saíres, o que escolheste não fica guardado.',
                textAlign: TextAlign.center, style: _meta13),
            const SizedBox(height: 16),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
              child: Column(children: [
                for (final (i, r) in [
                  (d.partnerName, '${tableDay(d.date)} ${d.time}'),
                  ('Pessoas', '${d.people}'),
                  ('Menus escolhidos', '${d.menuCount} de ${d.people}'),
                  ('Extras', '$extras'),
                ].indexed)
                  Container(
                    height: 48,
                    decoration: BoxDecoration(border: i == 0 ? null : const Border(top: BorderSide(color: AppTheme.line))),
                    child: Row(children: [
                      Expanded(child: Text(r.$1, maxLines: 1, overflow: TextOverflow.ellipsis, style: _meta13)),
                      Text(r.$2, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: _ink)),
                    ]),
                  ),
              ]),
            ),
            const SizedBox(height: 18),
            Row(children: [
              Expanded(child: _ExitBtn(onTap: () => Navigator.of(ctx).pop(true))),
              const SizedBox(width: 10),
              Expanded(child: _GreenBtn('Continuar', big: true, onTap: () => Navigator.of(ctx).pop(false))),
            ]),
            const SizedBox(height: 12),
            const Text('Puxar para baixo ou tocar fora também continua.', textAlign: TextAlign.center, style: _meta13),
          ]),
        ),
      ),
    );
    if (leave != true || !mounted) return;
    d.cancelled = true;
    Navigator.of(context).pop();
  }

  Future<String?> _askAllergy(String title, String current) {
    final ctrl = TextEditingController(text: current);
    return showIslandSheet<String>(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => SafeArea(
        top: false,
        child: Padding(
          padding: EdgeInsets.fromLTRB(20, 26, 20, 16 + MediaQuery.viewInsetsOf(ctx).bottom),
          child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            const Text('Alergias ou intolerâncias', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: _ink)),
            const SizedBox(height: 4),
            Text(title, style: _meta13),
            const SizedBox(height: 16),
            TextField(
              controller: ctrl,
              autofocus: true,
              maxLength: 200,
              decoration: const InputDecoration(hintText: 'p.ex. sem glúten, sem lactose'),
            ),
            const SizedBox(height: 12),
            Row(children: [
              Expanded(child: _OutlineBtn('Nenhuma', onTap: () => Navigator.of(ctx).pop(''))),
              const SizedBox(width: 10),
              Expanded(child: _GreenBtn('Guardar', onTap: () => Navigator.of(ctx).pop(ctrl.text.trim()))),
            ]),
          ]),
        ),
      ),
    );
  }

  // ---------- passo Dividir ----------
  (List<Widget>, List<Widget>) _splitStep(List<(String, List<ServiceExtra>)> sections) {
    final sec = sections.isEmpty ? null : sections[_section.clamp(0, sections.length - 1)];
    // Presos em cima (17l): «Para dividir» com o ⓘ e as abas.
    final header = <Widget>[
      Padding(
        padding: const EdgeInsets.fromLTRB(20, 8, 8, 0),
        child: Row(children: [
          const Text('Para dividir', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: _ink)),
          _InfoI(
            label: 'Para dividir',
            onTap: () => _info('Para dividir', 'Entradas, bebidas e sobremesas para a mesa', const [
              'Vem para a mesa e divide-se só por quem o escolher.',
              'Quem pede fica com ele; quem o escolher depois divide contigo.',
              'O que ninguém pagar até 2 dias antes sai da reserva, sem dívida de ninguém.',
            ]),
          ),
          const Spacer(),
        ]),
      ),
      AnimatedCrossFade(
        duration: const Duration(milliseconds: 320),
        sizeCurve: Curves.easeInOutCubic,
        // Um sai antes de o outro entrar (nada fica por cima de nada).
        firstCurve: const Interval(0, 0.5, curve: Curves.easeOut),
        secondCurve: const Interval(0.5, 1, curve: Curves.easeIn),
        crossFadeState: _compact ? CrossFadeState.showSecond : CrossFadeState.showFirst,
        firstChild: const Padding(
          padding: EdgeInsets.fromLTRB(20, 0, 20, 12),
          child: Text('Vem para a mesa e divide-se só por quem o escolher.', style: _meta13),
        ),
        secondChild: const SizedBox(width: double.infinity, height: 4),
      ),
      if (sec != null)
        LineTabs(
          accent: true,
          tabs: [for (final s in sections) LineTab(s.$1)],
          selected: _section.clamp(0, sections.length - 1),
          onSelect: (i) => setState(() => _section = i),
        ),
    ];
    final body = <Widget>[
      if (sec != null) ...[
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20),
          child: Column(children: [
            for (final (i, e) in sec.$2.indexed)
              _ExtraLine(
                extra: e,
                first: i == 0,
                sub: _eur(e.price),
                trailing: _Stepper(value: d.split[e.id] ?? 0, onChanged: (v) => d.setSplit(e.id, v), label: e.name),
              ),
            const Divider(height: 1, thickness: 1, color: AppTheme.line),
          ]),
        ),
      ],
      ..._allergies(),
    ];
    return (header, body);
  }

  // ---------- passo Pagar (20 e 20′) ----------
  List<Widget> _payStep(List<ServicePackage> chosen, List<ServiceExtra> extras, ExtraLayout layout, List<PackageLink> links,
      double total, double feeAmount) {
    final lines = <(String, String?, double)>[];
    for (final p in chosen) {
      final n = d.menus[p.id] ?? 0;
      final inc = [
        for (final e in extras)
          if (layout.includedMode(e.id, p.id, links, isGroup: d.isGroup) != null) e.name,
      ];
      lines.add(('${p.name}, $n', inc.isEmpty ? null : '${_join(inc)} ${inc.length == 1 ? 'incluído' : 'incluídos'}',
          n * TableDraft.menuPrice(p, d.isGroup)));
      for (final en in (d.menuExtras[p.id] ?? const <String, int>{}).entries) {
        final e = extras.where((x) => x.id == en.key).firstOrNull;
        if (e == null || en.value <= 0) continue;
        final mode = layout.includedMode(e.id, p.id, links, isGroup: d.isGroup);
        final charge = TableDraft.extraCharge(e, en.value, n, mode);
        if (charge <= 0) continue;
        lines.add(('${e.name}, ${mode == 'per_person' ? en.value - n : en.value}', 'Por pessoa', charge));
      }
    }
    final mineTotal = lines.fold<double>(0, (a, l) => a + l.$3);
    final splits = [
      for (final en in d.split.entries)
        if (en.value > 0)
          if (extras.where((x) => x.id == en.key).firstOrNull case final e?) (e, en.value),
    ];
    final splitTotal = splits.fold<double>(0, (a, s) => a + s.$1.price * s.$2);
    return [
      // O ⓘ abre as condições da reserva (pedido 2027-01-02: em vez do texto).
      Padding(
        padding: const EdgeInsets.fromLTRB(20, 14, 8, 0),
        child: Row(children: [
          const Text('Está tudo?', style: TextStyle(fontSize: 28, fontWeight: FontWeight.w700, color: _ink)),
          _InfoI(
            label: 'Condições da reserva',
            onTap: () => _info('Condições da reserva', '${d.partnerName}, ${tableDay(d.date)} ${d.time}', [
              if (!_short) 'Podes mudar os menus até 12 h antes (${tableDay(_changeUntil)} ${_hm(_changeUntil)}).',
              if (!_under24h) 'Depois de pagares, tens 48 h para cancelar e receber tudo de volta.',
              if (!_under24h) 'Depois disso, se cancelares, 20 % ficam para ${d.partnerName} e a taxa de serviço não volta.',
              'A menos de 24 h do jantar já não há reembolso.',
              if (splits.isNotEmpty)
                'O que é para dividir fica com quem o pede. Se ninguém o pagar ${_short ? 'até às ${_hm(_othersUntil)}' : 'até ${tableDay(_payUntil)}'}, sai da reserva e podem pedi-lo à mesa.',
            ]),
          ),
          const Spacer(),
        ]),
      ),
      Padding(
        padding: const EdgeInsets.fromLTRB(20, 4, 20, 0),
        child: Text('${d.partnerName}, ${tableDay(d.date)} ${d.time}', style: _meta13),
      ),
      if (_short && !_pending)
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
          child: Container(
            padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
            decoration: BoxDecoration(color: const Color(0xFFFDF1DC), borderRadius: BorderRadius.circular(6)),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('O jantar é ${tableDay(d.date).toLowerCase()}: pagas já',
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF8A5A00))),
              const SizedBox(height: 2),
              Text('A mesa fica guardada 15 min, até às ${_hm(_holdUntil)}. Sem pagamento, fica livre.', style: _meta13),
            ]),
          ),
        ),
      const Padding(padding: EdgeInsets.fromLTRB(20, 24, 20, 4), child: Text('O TEU', style: _caps)),
      Padding(
        padding: const EdgeInsets.symmetric(horizontal: 20),
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          for (final (i, l) in lines.indexed) _MoneyLine(title: l.$1, sub: l.$2, amount: l.$3, first: i == 0),
          const Divider(height: 1, thickness: 1, color: AppTheme.line),
          _TotalLine(label: 'Total', amount: mineTotal),
          const SizedBox(height: 4),
          Align(alignment: Alignment.centerLeft, child: _OutlineBtn('Mudar', small: true, onTap: () => _go(0))),
        ]),
      ),
      if (splits.isNotEmpty) ...[
        const Padding(padding: EdgeInsets.fromLTRB(20, 24, 20, 4), child: Text('PARA DIVIDIR', style: _caps)),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 20),
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            for (final (i, s) in splits.indexed)
              _MoneyLine(
                title: s.$2 > 1 ? '${s.$1.name}, ${s.$2}' : s.$1.name,
                sub: 'Pediste tu, ${_eur(s.$1.price * s.$2)}: só tu por agora',
                amount: s.$1.price * s.$2,
                first: i == 0,
                check: true,
              ),
            const Divider(height: 1, thickness: 1, color: AppTheme.line),
            _TotalLine(label: 'Total', amount: splitTotal),
          ]),
        ),
      ],
      if (_beforeOpen && !_pending)
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
          child: Container(
            padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
            decoration: BoxDecoration(color: _g50, borderRadius: BorderRadius.circular(6), border: Border.all(color: _g100)),
            child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Padding(padding: EdgeInsets.only(top: 1), child: Icon(Hi.calendar, size: 16, color: _g900)),
              const SizedBox(width: 10),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text('Pagas a partir de ${tableDay(_payOpens)}', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: _g900)),
                  const SizedBox(height: 2),
                  const Text('O pagamento abre 60 dias antes do jantar. Os menus ficam guardados e avisamos-te nesse dia.', style: _meta13),
                ]),
              ),
            ]),
          ),
        ),
      if (_error != null)
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 12, 20, 0),
          child: Text(_error!, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFF9A3B27))),
        ),
      const Padding(
        padding: EdgeInsets.fromLTRB(20, 20, 20, 0),
        child: Divider(height: 1, thickness: 1, color: AppTheme.line),
      ),
      Padding(
        padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
        child: Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
          const Expanded(child: Text('TOTAL', style: TextStyle(fontSize: 13, color: _muted))),
          Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
            Text(_eurC(total + feeAmount),
                style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w700, color: _ink, fontFeatures: _tab)),
            if (feeAmount > 0) Text('Inclui ${_eurC(feeAmount)} de taxa de serviço', style: _meta13),
          ]),
        ]),
      ),
    ];
  }

  String _join(List<String> l) => l.length <= 1 ? l.join() : '${l.sublist(0, l.length - 1).join(', ')} e ${l.last}';

  // ---------- reservar ----------
  Future<Event> _createEvent() async {
    final ctrl = ref.read(eventControllerProvider.notifier);
    final event = await ctrl.create(
      partnerName1: 'Jantar na ${d.partnerName}',
      eventDate: d.date,
      estimatedGuests: d.people,
      eventType: EventType.other,
    );
    try {
      await ctrl.saveOnboardingExtras(eventId: event.id, eventTypes: [EventType.other]);
    } catch (_) {}
    try {
      await supabase.from('events').update({'event_format': 'fora', 'ceremony_time': d.time}).eq('id', event.id);
    } catch (_) {}
    if (ref.read(authControllerProvider).profile?.role == UserRole.guest) {
      await ref.read(authControllerProvider.notifier).becomeOrganizer();
    }
    return event;
  }

  Future<void> _finish({required bool payNow}) async {
    if (_busy) return;
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      d.event ??= await _createEvent();
      final r = await reserveTable(d, widget.args.menus);
      d.result = r;
      await clearMenuPrepick(d.partnerId);
      ref.invalidate(coupleBookingsProvider);
      if (!mounted) return;
      if (!r.confirmed) {
        setState(() => _done = _Done.pending);
      } else if (_beforeOpen) {
        setState(() => _done = _Done.saved);
      } else if ((payNow || r.payNow) && r.paymentId != null) {
        final res = await openPaymentFlow(context, ref, r.paymentId!, onPaid: (ctx) => Navigator.of(ctx).pop('paid'));
        if (!mounted) return;
        setState(() => _done = res == 'paid' ? _Done.paid : _Done.later);
      } else {
        setState(() => _done = _Done.later);
      }
      if (mounted) await askPushForReservation(context);
    } on TableReserveError catch (e) {
      if (mounted) setState(() => _error = e.message);
    } catch (_) {
      if (mounted) setState(() => _error = 'Não foi possível reservar a mesa. Tenta outra vez.');
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _payLater() async {
    final id = d.result?.paymentId;
    if (id == null) return;
    final res = await openPaymentFlow(context, ref, id, onPaid: (ctx) => Navigator.of(ctx).pop('paid'));
    if (mounted && res == 'paid') setState(() => _done = _Done.paid);
  }

  void _invite() {
    final e = d.event;
    if (e != null) showInviteSheet(context, e);
  }

  void _close() => Navigator.of(context).pop();

  void _openBookings() {
    Navigator.of(context).pop();
    context.push('/bookings');
  }

  // ---------- fim (18d, 18d′, 18d″, 18e, 18e′) ----------
  Widget _donePage(double totalWithFee, double fee) {
    final topPad = MediaQuery.paddingOf(context).top;
    final paid = _done == _Done.paid;
    final pending = _done == _Done.pending;
    final saved = _done == _Done.saved;
    final mineOnly = d.eachPays;
    final held = !paid && !pending && !saved && _short;
    final title = paid
        ? (mineOnly ? (d.menuCount == 1 ? 'O teu menu está pago' : 'Os teus menus estão pagos') : 'Mesa reservada')
        : pending
            ? 'Pedido enviado'
            : held
                ? 'Mesa guardada'
                : 'Mesa reservada';
    final line = paid
        ? (mineOnly
            ? (d.menuCount == 1 ? 'O teu. Faltam os outros convidados.' : 'O teu e os de quem trazes. Faltam os outros convidados.')
            : 'Os menus estão pagos. Agora convida quem vem.')
        : pending
            ? 'São ${d.people} pessoas: ${d.partnerName} confirma se tem mesa. Ainda não pagaste nada.'
            : saved
                ? '${d.partnerName} tem lugar: já está confirmada. Ainda não pagaste nada.'
                : held
                    ? '${d.partnerName} tem lugar. Paga até às ${_hm(_holdUntil)} para a mesa ficar tua.'
                    : '${d.partnerName} tem lugar: já está confirmada. Pagas até ${tableDay(_payUntil)}.';
    final rows = <(String, Widget)>[
      ('Evento', Text(d.eventName, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: _ink))),
      ('Quando', Text('${tableDay(d.date)} ${d.time}', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: _ink))),
      ('Pessoas', Text('${d.people}, contigo', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: _ink))),
      if (!paid || !mineOnly)
        ('Estado', pending || held ? _StatePill(held ? 'Guardada' : 'À espera', pending: true) : const _StatePill('Confirmada')),
      if (!paid || !mineOnly)
        ('Quem paga', Text(d.eachPays ? 'Cada um o seu' : 'Pagas tu', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: _ink))),
      (
        paid ? (mineOnly ? 'Pagaste' : 'Pago') : (d.eachPays ? 'A tua parte' : (saved || pending ? 'A pagar' : 'Por pagar')),
        Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
          Text(
            !paid && !saved && !pending
                ? '${_eurC(totalWithFee)}, ${held ? 'até às ${_hm(_holdUntil)}' : 'até ${tableDay(_payUntil)}'}'
                : _eurC(totalWithFee),
            style: TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w700,
                color: !paid && !saved && !pending ? const Color(0xFF8A5A00) : _ink,
                fontFeatures: _tab),
          ),
          if (fee > 0)
            Text('${paid && mineOnly ? '${d.menuCount} ${d.menuCount == 1 ? 'menu' : 'menus'}, i' : 'I'}nclui ${_eurC(fee)} de taxa de serviço',
                style: _meta13),
        ]),
      ),
    ];
    final steps = <(String, String)>[
      if (pending)
        ('${d.partnerName} responde em 24 h', 'Grupos a partir de ${d.groupThreshold} pessoas. Avisamos-te quando aceitar.'),
      ('Convida quem vem', d.eachPays ? 'Cada um escolhe o seu menu na app.' : 'Cada um vê o menu que lhe calhou e pode mudar.'),
      if (_beforeOpen) ('Pagas a partir de ${tableDay(_payOpens)}', '60 dias antes do jantar. Avisamos-te nesse dia.'),
      (_short ? 'Até às ${_hm(_othersUntil)}' : 'Até ${tableDay(_payUntil)}',
          d.eachPays ? 'Quem não pagar sai da reserva. Se ninguém pagar, a reserva cancela.' : 'Sem pagamento até lá, cancelamos a reserva.'),
    ];
    final mascot = paid ? Estrela.piscar : Estrela.contente;
    final content = <Widget>[
      const SizedBox(height: 28),
      Center(child: ExcludeSemantics(child: EstrelaMascot(mascot, size: 120))),
      const SizedBox(height: 12),
      Text(title, textAlign: TextAlign.center, style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w700, color: _ink)),
      const SizedBox(height: 6),
      Text(line, textAlign: TextAlign.center, style: const TextStyle(fontSize: 14, color: _muted, height: 1.4)),
      const SizedBox(height: 18),
      Container(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
        decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
        child: Column(children: [
          for (final (i, r) in rows.indexed)
            Container(
              constraints: const BoxConstraints(minHeight: 48),
              padding: const EdgeInsets.symmetric(vertical: 10),
              decoration: BoxDecoration(border: i == 0 ? null : const Border(top: BorderSide(color: Color(0xFFD9D9D9)))),
              child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(r.$1, style: const TextStyle(fontSize: 13, color: _muted)),
                const SizedBox(width: 12),
                Expanded(child: Align(alignment: Alignment.centerRight, child: r.$2)),
              ]),
            ),
        ]),
      ),
      if (paid && mineOnly) ...[
        const SizedBox(height: 22),
        const Text('OS OUTROS', style: _caps),
        const SizedBox(height: 8),
        Row(children: [
          Expanded(child: Text('${d.menuCount} de ${d.people} menus pagos', style: _name16)),
          Text(_othersUntilText, style: _meta13),
        ]),
        const SizedBox(height: 8),
        AppProgressBar(value: d.people == 0 ? 0 : d.menuCount / d.people),
        const SizedBox(height: 8),
        Text(
          'Faltam ${d.people - d.menuCount} convidados. Quem não pagar até lá sai da reserva; os outros vão na mesma.',
          style: _meta13,
        ),
      ],
      if (!paid && (saved || pending)) ...[
        const SizedBox(height: 22),
        const Text('E AGORA', style: _caps),
        const SizedBox(height: 4),
        for (final (i, s) in steps.indexed)
          Container(
            padding: const EdgeInsets.symmetric(vertical: 10),
            decoration: BoxDecoration(border: i == 0 ? null : const Border(top: BorderSide(color: AppTheme.line))),
            child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Container(
                width: 28,
                height: 28,
                alignment: Alignment.center,
                decoration: const BoxDecoration(color: _g100, shape: BoxShape.circle),
                child: Text('${i + 1}', style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: _g900)),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(s.$1, style: _name16),
                  const SizedBox(height: 2),
                  Text(s.$2, style: _meta13),
                ]),
              ),
            ]),
          ),
        const SizedBox(height: 8),
        const Text('Até pagares, cancelas sem custos. Depois de pagar, tens 48 h para cancelar com tudo devolvido.', style: _meta13),
      ],
      if (!paid && !saved && !pending) ...[
        const SizedBox(height: 12),
        Text(
            held
                ? 'O jantar é ${tableDay(d.date).toLowerCase()}: sem pagamento em 15 min, a mesa fica livre para outros.'
                : 'Sem pagamento até lá, cancelamos a reserva. Lembramos-te 7 dias antes, 3 dias antes e no último dia.',
            style: _meta13),
      ],
    ];
    final List<Widget> buttons = paid
        ? [_GreenBtn('Convidar', big: true, onTap: _invite), const SizedBox(height: 10), _OutlineBtn('Ver reserva', big: true, onTap: _openBookings)]
        : (saved || pending)
            ? [
                Row(children: [
                  Expanded(child: _OutlineBtn('Ver reserva', big: true, onTap: _openBookings)),
                  const SizedBox(width: 10),
                  Expanded(child: _GreenBtn('Convidar', big: true, onTap: _invite)),
                ]),
              ]
            : held
                ? [_GreenBtn('Pagar agora', big: true, onTap: _payLater)]
                : [
                _GreenBtn('Pagar agora', big: true, onTap: _payLater),
                const SizedBox(height: 10),
                _OutlineBtn('Convidar', big: true, onTap: _invite),
                const SizedBox(height: 4),
                Center(
                  child: SnappyTap(
                    onTap: _openBookings,
                    child: const Padding(
                      padding: EdgeInsets.all(10),
                      child: Text('Ver reserva', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: _muted)),
                    ),
                  ),
                ),
              ];
    return Scaffold(
      backgroundColor: Colors.white,
      body: Stack(children: [
        Positioned.fill(
          child: ListView(
            padding: EdgeInsets.fromLTRB(20, topPad + 84, 20, MediaQuery.paddingOf(context).bottom + 220),
            children: content,
          ),
        ),
        Positioned(left: 0, right: 0, top: 0, child: _RestLine(draft: d, topPad: topPad, onClose: _close)),
        Positioned(
          left: AppTheme.screenMargin,
          right: AppTheme.screenMargin,
          bottom: (MediaQuery.paddingOf(context).bottom > 20 ? MediaQuery.paddingOf(context).bottom : 20),
          child: Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(35), boxShadow: AppTheme.navBarShadow),
            child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: buttons),
          ),
        ),
      ]),
    );
  }
}

// ---------- peças ----------

/// O restaurante no topo (DESIGN.md §0): a seta, a foto quadrada 52, o
/// nome 16 e «dia hora, pessoas» 13; com «×» à direita nas páginas do fim.
class _RestLine extends StatelessWidget {
  final TableDraft draft;
  final double topPad;
  final VoidCallback? onBack;
  final VoidCallback? onClose;
  const _RestLine({required this.draft, required this.topPad, this.onBack, this.onClose});

  @override
  Widget build(BuildContext context) => Container(
        padding: EdgeInsets.fromLTRB(onBack == null ? 20 : 8, topPad + 10, 8, 10),
        decoration: const BoxDecoration(color: Colors.white, border: Border(bottom: BorderSide(color: AppTheme.line))),
        child: Row(children: [
          if (onBack != null)
            Semantics(
              button: true,
              label: 'Voltar',
              child: SnappyTap(
                onTap: onBack,
                child: const SizedBox(width: 44, height: 44, child: Icon(Hi.chevronLeft, size: 24, color: _ink)),
              ),
            ),
          if (onBack != null) const SizedBox(width: 4),
          _Photo(url: draft.partnerImage, size: 52),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(draft.partnerName, maxLines: 1, overflow: TextOverflow.ellipsis, style: _name16),
              const SizedBox(height: 2),
              Text('${tableDay(draft.date)} ${draft.time}, ${draft.people} ${draft.people == 1 ? 'pessoa' : 'pessoas'}',
                  maxLines: 1, overflow: TextOverflow.ellipsis, style: _meta13),
            ]),
          ),
          if (onClose != null)
            Semantics(
              button: true,
              label: 'Fechar',
              child: SnappyTap(
                onTap: onClose,
                child: const SizedBox(width: 44, height: 44, child: Icon(Hi.xMark, size: 24, color: _ink)),
              ),
            ),
        ]),
      );
}

/// Os 3 passos: Menus, Dividir e Pagar (traço 4 e o nome 11).
class _Steps extends StatelessWidget {
  final int step;
  final bool skipSplit;
  const _Steps({required this.step, required this.skipSplit});

  @override
  Widget build(BuildContext context) {
    const names = ['Menus', 'Dividir', 'Pagar'];
    return Padding(
      padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
      child: Row(children: [
        for (var i = 0; i < 3; i++) ...[
          if (i > 0) const SizedBox(width: 6),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              AnimatedContainer(
                duration: const Duration(milliseconds: 220),
                height: 4,
                decoration: BoxDecoration(
                  color: i <= step || (skipSplit && i == 1 && step >= 1) ? AppTheme.action : const Color(0xFFE0E0E0),
                  borderRadius: BorderRadius.circular(2),
                ),
              ),
              const SizedBox(height: 6),
              Text(names[i],
                  style: TextStyle(
                      fontSize: 11, fontWeight: FontWeight.w700, color: i < step || i == step ? AppTheme.action : _ink)),
            ]),
          ),
        ],
      ]),
    );
  }
}

class _Photo extends StatelessWidget {
  final String? url;
  final double size;
  const _Photo({required this.url, required this.size});
  @override
  Widget build(BuildContext context) => Container(
        width: size,
        height: size,
        clipBehavior: Clip.antiAlias,
        decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6), boxShadow: AppTheme.photoShadow),
        child: url == null ? null : SizedNetworkImage(url!, fit: BoxFit.cover),
      );
}

class _ExtraLine extends StatelessWidget {
  final ServiceExtra extra;
  final bool first;
  final String sub;
  final Widget trailing;
  const _ExtraLine({required this.extra, required this.first, required this.sub, required this.trailing});

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(vertical: 12),
        decoration: BoxDecoration(border: first ? null : const Border(top: BorderSide(color: AppTheme.line))),
        child: TopPhotoRow(
          photo: _Photo(url: extra.imageUrl, size: 40),
          body: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(extra.name, style: _name16),
            const SizedBox(height: 2),
            Text(sub, style: _meta13),
          ]),
          trailing: [const SizedBox(width: 8), trailing],
        ),
      );
}

class _SoftChip extends StatelessWidget {
  final String label;
  const _SoftChip(this.label);
  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
        decoration: BoxDecoration(color: _g100, borderRadius: BorderRadius.circular(6)),
        child: Text(label, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: _g900)),
      );
}

class _Stepper extends StatelessWidget {
  final int value;
  final ValueChanged<int> onChanged;
  final String label;
  const _Stepper({required this.value, required this.onChanged, required this.label});

  Widget _round(IconData icon, String l, VoidCallback? on) => Semantics(
        button: true,
        label: l,
        child: SnappyTap(
          onTap: on,
          child: Opacity(
            opacity: on == null ? 0.35 : 1,
            child: Container(
              width: 32,
              height: 32,
              decoration: const BoxDecoration(color: AppTheme.inset, shape: BoxShape.circle),
              child: Icon(icon, size: 16, color: _ink),
            ),
          ),
        ),
      );

  @override
  Widget build(BuildContext context) => Row(mainAxisSize: MainAxisSize.min, children: [
        _round(Hi.minus, 'Menos $label', value > 0 ? () => onChanged(value - 1) : null),
        SizedBox(
          width: 32,
          child: Text('$value',
              textAlign: TextAlign.center,
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: _ink, fontFeatures: _tab)),
        ),
        _round(Hi.plus, 'Mais $label', value < 99 ? () => onChanged(value + 1) : null),
      ]);
}

class _AllergyRow extends StatelessWidget {
  final String title;
  final bool first;
  final String value;
  final VoidCallback onTap;
  const _AllergyRow({required this.title, required this.first, required this.value, required this.onTap});

  @override
  Widget build(BuildContext context) => Semantics(
        button: true,
        child: SnappyTap(
          onTap: onTap,
          child: Container(
            padding: const EdgeInsets.symmetric(vertical: 10),
            decoration: BoxDecoration(border: first ? null : const Border(top: BorderSide(color: AppTheme.line))),
            child: Row(children: [
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(title, style: _name16),
                  const SizedBox(height: 2),
                  const Text('Toca para escrever, p.ex. sem glúten', style: _meta13),
                ]),
              ),
              const SizedBox(width: 8),
              ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 140),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
                  decoration: BoxDecoration(
                    color: value.isEmpty ? _g100 : const Color(0xFFFDF1DC),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: Text(value.isEmpty ? 'Nenhuma' : value,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: value.isEmpty ? _g900 : const Color(0xFF8A5A00))),
                ),
              ),
            ]),
          ),
        ),
      );
}

class _Pill extends StatelessWidget {
  final String label;
  final bool on;
  final VoidCallback onTap;
  const _Pill({required this.label, required this.on, required this.onTap});

  @override
  Widget build(BuildContext context) => Expanded(
        child: Semantics(
          button: true,
          selected: on,
          child: SnappyTap(
            onTap: onTap,
            child: AnimatedContainer(
              duration: const Duration(milliseconds: 160),
              height: 38,
              alignment: Alignment.center,
              decoration: BoxDecoration(color: on ? AppTheme.action : AppTheme.inset, borderRadius: BorderRadius.circular(6)),
              child: Text(label, style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: on ? Colors.white : _ink)),
            ),
          ),
        ),
      );
}

class _MoneyLine extends StatelessWidget {
  final String title;
  final String? sub;
  final double amount;
  final bool first;
  final bool check;
  const _MoneyLine({required this.title, this.sub, required this.amount, required this.first, this.check = false});

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(vertical: 10),
        decoration: BoxDecoration(border: first ? null : const Border(top: BorderSide(color: AppTheme.line))),
        child: Row(children: [
          if (check) ...[
            Container(
              width: 24,
              height: 24,
              decoration: const BoxDecoration(color: AppTheme.action, shape: BoxShape.circle),
              child: const Icon(Hi.check, size: 14, color: Colors.white),
            ),
            const SizedBox(width: 12),
          ],
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(title, style: _name16),
              if (sub != null) ...[const SizedBox(height: 2), Text(sub!, style: _meta13)],
            ]),
          ),
          const SizedBox(width: 12),
          Text(_eurC(amount), style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: _ink, fontFeatures: _tab)),
        ]),
      );
}

class _TotalLine extends StatelessWidget {
  final String label;
  final double amount;
  const _TotalLine({required this.label, required this.amount});
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 12),
        child: Row(children: [
          Expanded(child: Text(label, style: const TextStyle(fontSize: 13, color: _muted))),
          Text(_eurC(amount), style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: _ink, fontFeatures: _tab)),
        ]),
      );
}

class _StatePill extends StatelessWidget {
  final String label;
  final bool pending;
  const _StatePill(this.label, {this.pending = false});
  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
        decoration: BoxDecoration(color: pending ? const Color(0xFFFDF1DC) : _g100, borderRadius: BorderRadius.circular(4)),
        child: Text(label,
            style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: pending ? const Color(0xFF8A5A00) : _g900)),
      );
}

class _GreenBtn extends StatelessWidget {
  final String label;
  final VoidCallback? onTap;
  final bool big;
  const _GreenBtn(this.label, {this.onTap, this.big = false});
  @override
  Widget build(BuildContext context) => SizedBox(
        height: big ? 52 : 44,
        child: PressScale(
          child: FilledButton(
            onPressed: onTap,
            style: FilledButton.styleFrom(
              backgroundColor: AppTheme.action,
              foregroundColor: Colors.white,
              minimumSize: const Size(0, 0),
              padding: const EdgeInsets.symmetric(horizontal: 24),
              shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.circular(big ? 23 : AppRadius.button)),
              textStyle: const TextStyle(
                  fontFamily: AppTheme.fontFamily, fontFamilyFallback: AppTheme.fontFamilyFallback, fontSize: 15, fontWeight: FontWeight.w700),
            ),
            child: Text(label),
          ),
        ),
      );
}

class _OutlineBtn extends StatelessWidget {
  final String label;
  final VoidCallback? onTap;
  final bool big;
  final bool small;
  const _OutlineBtn(this.label, {this.onTap, this.big = false, this.small = false});
  @override
  Widget build(BuildContext context) => SizedBox(
        height: small ? 32 : (big ? 52 : 44),
        child: PressScale(
          child: OutlinedButton(
            onPressed: onTap,
            style: OutlinedButton.styleFrom(
              foregroundColor: _ink,
              side: const BorderSide(color: _ink, width: 1.5),
              minimumSize: const Size(0, 0),
              padding: EdgeInsets.symmetric(horizontal: small ? 14 : 18),
              shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.circular(small ? 6 : (big ? 23 : AppRadius.button))),
              textStyle: TextStyle(
                  fontFamily: AppTheme.fontFamily,
                  fontFamilyFallback: AppTheme.fontFamilyFallback,
                  fontSize: small ? 13 : 15,
                  fontWeight: FontWeight.w700),
            ),
            child: Text(label),
          ),
        ),
      );
}

/// Barra fixa dos passos Menus e Dividir: «6 DE 6 MENUS, 2 EXTRAS», o total
/// e o botão.
class _CountBar extends StatelessWidget {
  final String label;
  final String value;
  final String button;
  final VoidCallback onTap;
  const _CountBar({required this.label, required this.value, required this.button, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final b = MediaQuery.paddingOf(context).bottom;
    return Positioned(
      left: AppTheme.screenMargin,
      right: AppTheme.screenMargin,
      bottom: b > 20 ? b : 20,
      child: Container(
        height: 76,
        padding: const EdgeInsets.fromLTRB(22, 0, 12, 0),
        decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(35), boxShadow: AppTheme.navBarShadow),
        child: Row(children: [
          Expanded(
            child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(label,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 11, letterSpacing: 0.5, fontWeight: FontWeight.w700, color: _muted)),
              Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: _ink, fontFeatures: _tab)),
            ]),
          ),
          const SizedBox(width: 12),
          _GreenBtn(button, big: true, onTap: onTap),
        ]),
      ),
    );
  }
}

/// Barra fixa do «Está tudo?»: «Pagar» e «Pagar mais tarde» (20), ou
/// «Guardar e reservar» antes dos 60 dias (20′), ou «Enviar pedido» nos
/// grupos.
class _PayBar extends StatelessWidget {
  final String primary;
  final String? secondary;
  final String? note;
  final bool busy;
  final VoidCallback onPrimary;
  final VoidCallback onSecondary;
  const _PayBar({
    required this.primary,
    required this.secondary,
    required this.note,
    required this.busy,
    required this.onPrimary,
    required this.onSecondary,
  });

  @override
  Widget build(BuildContext context) {
    final b = MediaQuery.paddingOf(context).bottom;
    return Positioned(
      left: AppTheme.screenMargin,
      right: AppTheme.screenMargin,
      bottom: b > 20 ? b : 20,
      child: Container(
        padding: const EdgeInsets.fromLTRB(12, 12, 12, 8),
        decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(35), boxShadow: AppTheme.navBarShadow),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          _GreenBtn(busy ? 'Um momento…' : primary, big: true, onTap: busy ? null : onPrimary),
          if (secondary != null)
            SnappyTap(
              onTap: busy ? null : onSecondary,
              child: Padding(
                padding: const EdgeInsets.all(10),
                child: Text(secondary!,
                    textAlign: TextAlign.center,
                    style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFFA19D98))),
              ),
            ),
          if (note != null)
            Padding(
              padding: const EdgeInsets.fromLTRB(8, 8, 8, 4),
              child: Text(note!, textAlign: TextAlign.center, style: _meta13),
            ),
        ]),
      ),
    );
  }
}


/// O ⓘ (Heroicons de traço, #57534E 20, área de toque 44).
class _InfoI extends StatelessWidget {
  final String label;
  final VoidCallback onTap;
  const _InfoI({required this.label, required this.onTap});

  @override
  Widget build(BuildContext context) => Semantics(
        button: true,
        label: 'Saber mais: $label',
        child: SnappyTap(
          onTap: onTap,
          child: const SizedBox(width: 44, height: 44, child: Icon(Hi.informationCircleOutline, size: 20, color: _muted)),
        ),
      );
}

/// «Sair» do 17i: contorno e texto vermelho escuro.
class _ExitBtn extends StatelessWidget {
  final VoidCallback onTap;
  const _ExitBtn({required this.onTap});

  @override
  Widget build(BuildContext context) => SizedBox(
        height: 52,
        child: PressScale(
          child: OutlinedButton(
            onPressed: onTap,
            style: OutlinedButton.styleFrom(
              foregroundColor: const Color(0xFF9A3B27),
              side: const BorderSide(color: Color(0xFF9A3B27), width: 1.5),
              minimumSize: const Size(0, 0),
              shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.circular(23)),
              textStyle: const TextStyle(
                  fontFamily: AppTheme.fontFamily, fontFamilyFallback: AppTheme.fontFamilyFallback, fontSize: 15, fontWeight: FontWeight.w700),
            ),
            child: const Text('Sair'),
          ),
        ),
      );
}
