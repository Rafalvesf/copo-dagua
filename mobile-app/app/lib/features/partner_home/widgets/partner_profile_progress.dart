import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:supabase_flutter/supabase_flutter.dart' show PostgrestException;

import '../../../core/auth/auth_controller.dart';
import '../../../core/partner_profile/partner_completion.dart';
import '../../../core/partner_profile/partner_profile_controller.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/hero_icons.dart';
import '../../../shared/widgets/app_progress.dart';
import '../../../shared/widgets/estrela.dart';
import '../../../shared/widgets/island_sheet.dart';
import '../../../core/supabase/supabase_config.dart';
import '../../../shared/money.dart';
import '../../../shared/widgets/line_tabs.dart' show BigTitle;
import '../../../shared/widgets/opening_hours.dart' show OpeningHours;
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/v2_kit.dart' show softShadow;
import '../../partner_onboarding/screens/partner_setup_steps.dart';

/// Início do parceiro antes de verificado (mockup «00 Início, perfil por
/// completar», 2026-12-20): o cartão «O TEU PERFIL» com a percentagem e os
/// passos, «COMO COBRAS?», «VERIFICAÇÃO» e a caixa do que vem a seguir.
class PartnerProfileProgress extends ConsumerStatefulWidget {
  final PartnerCompletion completion;
  const PartnerProfileProgress({super.key, required this.completion});

  @override
  ConsumerState<PartnerProfileProgress> createState() => _PartnerProfileProgressState();
}

class _PartnerProfileProgressState extends ConsumerState<PartnerProfileProgress> {
  bool _sending = false;

  Future<void> _open(PartnerSetupTarget target) async {
    final route = switch (target) {
      PartnerSetupTarget.businessInfo => '/partner-business-info',
      PartnerSetupTarget.profile => '/partner-profile',
      PartnerSetupTarget.portfolio => '/partner-portfolio',
      // Sem nenhum menu, abre logo «O teu primeiro menu» (mockup «08b»).
      PartnerSetupTarget.pricing => widget.completion.packagesCount == 0 ? '/partner-pricing/primeiro' : '/partner-pricing',
      PartnerSetupTarget.payout => '/partner-payments/setup',
      PartnerSetupTarget.hours => '/partner-hours',
      PartnerSetupTarget.location => '/partner-location',
    };
    if (target == PartnerSetupTarget.payout && !widget.completion.taxId) {
      // O NIF vai para `partner_verification.tax_id` (o servidor exige-o);
      // o IBAN fica na Stripe, na página a seguir.
      final saved = await showIslandSheet<bool>(context: context, isScrollControlled: true, builder: (_) => const _TaxIdSheet());
      if (saved != true || !mounted) {
        ref.invalidate(partnerCompletionProvider);
        return;
      }
    }
    if (!mounted) return;
    await context.push(route);
    ref.invalidate(partnerCompletionProvider);
  }

  Future<void> _submit() async {
    setState(() => _sending = true);
    try {
      await submitPartnerProfileForReview();
      await ref.read(partnerProfileControllerProvider.notifier).refreshReviewStatus();
    } on PostgrestException catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(
          content: Text(e.code == 'P0005'
              ? 'Ainda falta completar o perfil.'
              : 'Não foi possível pedir a verificação. Tenta novamente.'),
        ));
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Não foi possível pedir a verificação. Tenta novamente.')),
        );
      }
    } finally {
      ref.invalidate(partnerCompletionProvider);
      if (mounted) setState(() => _sending = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final c = widget.completion;
    final steps = partnerHomeSteps(c);
    final done = steps.where((s) => s.done).length;
    final pct = steps.isEmpty ? 0 : (done / steps.length * 100).round();
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      // Cartão «O TEU PERFIL» (mockup «00 Início», 2026-12-20): branco com a
      // linha fina, cantos 6 e a sombra suave.
      Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(6),
          border: Border.all(color: AppTheme.line),
          boxShadow: softShadow,
        ),
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Row(crossAxisAlignment: CrossAxisAlignment.end, children: [
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                const Text('O TEU PERFIL',
                    style: TextStyle(fontSize: 11, letterSpacing: 0.5, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
                Text('$pct %',
                    style: const TextStyle(
                        fontSize: 40,
                        height: 1.1,
                        fontWeight: FontWeight.w700,
                        color: AppTheme.ink,
                        fontFeatures: [FontFeature.tabularFigures()])),
              ]),
            ),
            Text('$done de ${steps.length} passos feitos', style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          ]),
          const SizedBox(height: 10),
          AppProgressBar(value: pct / 100),
          const SizedBox(height: 10),
          const Text('Completa o perfil a 100 % para a equipa te verificar.',
              style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          const SizedBox(height: 4),
          for (var i = 0; i < steps.length; i++)
            _StepRow(steps[i], last: i == steps.length - 1, onTap: () => _open(steps[i].target)),
        ]),
      ),
      if (!c.pricing) ...[
        const SizedBox(height: 28),
        _HowYouCharge(completion: c, onMenus: () => _open(PartnerSetupTarget.pricing)),
      ],
      const SizedBox(height: 28),
      _verification(c),
      const SizedBox(height: 24),
      // Os pedidos e os números só aparecem depois (pedido 2026-12-19).
      Container(
        padding: const EdgeInsets.fromLTRB(24, 32, 24, 32),
        decoration: BoxDecoration(color: AppTheme.green50, borderRadius: BorderRadius.circular(6)),
        child: const Column(children: [
          ExcludeSemantics(child: EstrelaMascot(Estrela.dormir, size: 96)),
          SizedBox(height: 8),
          Text('Os pedidos e os números aparecem aqui',
              textAlign: TextAlign.center, style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          SizedBox(height: 4),
          Text('Depois de juntares os teus menus ou produtos, ou de dizeres que trabalhas por orçamento e o valor mediano.',
              textAlign: TextAlign.center, style: TextStyle(fontSize: 13, height: 1.35, color: AppTheme.inkMuted)),
        ]),
      ),
    ]);
  }

  Widget _verification(PartnerCompletion c) {
    final reason = ref.watch(authControllerProvider.select((s) => s.profile?.rejectionReason)) ?? '';
    final (title, sub) = c.inReview
        ? ('Pedido enviado', 'A equipa responde em 24 h.')
        : c.status == 'suspended'
            ? ('Perfil suspenso', 'Fala com a equipa pelas Mensagens.')
            : c.canSubmit
                ? ('Já podes pedir', 'O perfil está a 100 %. A equipa responde em 24 h.')
                : c.status == 'changes_required' || c.status == 'rejected'
                    ? ('A equipa pediu alterações', 'Muda o que falta e volta a pedir.')
                    : ('Ainda não podes pedir', 'Fica disponível a 100 %. A equipa responde em 24 h.');
    final canTap = c.canSubmit && !c.inReview && c.status != 'suspended';
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      const BigTitle('Verificação'),
      const SizedBox(height: 4),
      Padding(
        padding: const EdgeInsets.symmetric(vertical: 12),
        child: Row(children: [
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              const SizedBox(height: 2),
              Text(sub, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
            ]),
          ),
          if (!c.inReview && c.status != 'suspended') ...[
            const SizedBox(width: 12),
            _sending
                ? const SizedBox(width: 32, height: 32, child: CircularProgressIndicator(strokeWidth: 2.5, color: AppTheme.action))
                : _Btn32('Pedir verificação', onTap: canTap ? _submit : null),
          ],
        ]),
      ),
      if ((c.status == 'changes_required' || c.status == 'rejected') && reason.isNotEmpty)
        Text(reason, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
    ]);
  }
}

/// O que se mostra em cada passo («Ter a dom, 12:00 às 23:00»).
String _hoursSummary(OpeningHours h) {
  const short = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  final open = h.days.keys.toList()..sort();
  if (open.isEmpty) return '';
  final same = open.every((d) => h.days[d] == h.days[open.first]);
  final contiguous = open.last - open.first + 1 == open.length;
  final (from, to) = h.days[open.first]!;
  if (same && contiguous) {
    final range = open.length == 1 ? short[open.first - 1] : '${short[open.first - 1]} a ${short[open.last - 1].toLowerCase()}';
    return '$range, $from às $to';
  }
  return '${open.length} ${open.length == 1 ? 'dia' : 'dias'} por semana';
}

/// Os passos do Início por completar (mockup «00 Início», 2026-12-20):
/// fotos, descrição, horário, localização, como cobras e dados bancários.
/// O nome e a foto de perfil ficam feitos no registo; só aparecem se
/// faltarem (o servidor exige-os para a verificação).
List<PartnerSetupStep> partnerHomeSteps(PartnerCompletion c) {
  String unit(String u) => u == 'unit' ? 'por peça' : 'por pessoa';
  final desc = c.descriptionText.replaceAll('\n', ' ');
  final left = PartnerCompletion.minPhotos - c.photos;
  return [
    if (!c.basics)
      PartnerSetupStep('Nome e categoria', 'O nome e o que fazes',
          done: false, action: 'Juntar', target: PartnerSetupTarget.businessInfo),
    if (!c.logo)
      PartnerSetupStep('Foto de perfil', 'O teu logótipo ou uma foto tua',
          done: false, action: 'Juntar', target: PartnerSetupTarget.profile),
    PartnerSetupStep(
      'Fotos do trabalho',
      c.photosDone
          ? '${c.photos} fotos'
          : c.photos == 0
              ? 'A primeira é a capa do cartão'
              : 'Faltam $left de ${PartnerCompletion.minPhotos} fotos',
      done: c.photosDone,
      action: 'Juntar',
      target: PartnerSetupTarget.portfolio,
    ),
    PartnerSetupStep('Descrição', c.description ? (desc.length > 40 ? '${desc.substring(0, 40)}…' : desc) : 'O que fazes, em 50 letras ou mais',
        done: c.description, action: 'Juntar', target: PartnerSetupTarget.businessInfo),
    PartnerSetupStep('Horário', c.hoursDone ? _hoursSummary(c.hours!) : 'Quando estás aberto',
        done: c.hoursDone, action: 'Juntar', target: PartnerSetupTarget.hours),
    PartnerSetupStep('Localização', c.location ? (c.nationwide ? 'Todo o país' : c.city) : 'Onde trabalhas',
        done: c.location, action: 'Juntar', target: PartnerSetupTarget.location),
    PartnerSetupStep(
      'Como cobras',
      !c.pricing
          ? 'Menus, produtos ou orçamento'
          : c.pricingMode == 'packages'
              ? '${c.packagesCount} ${c.packagesCount == 1 ? 'menu' : 'menus'}'
              : 'Por orçamento, ≈ ${euros(c.averageQuotePrice ?? 0)} ${unit(c.averageQuoteUnit)}',
      done: c.pricing,
      action: 'Fazer',
      target: PartnerSetupTarget.pricing,
    ),
    PartnerSetupStep(
      'Dados bancários',
      c.payoutDone
          ? 'NIF e IBAN'
          : c.taxId
              ? 'Falta o IBAN'
              : 'NIF e IBAN',
      done: c.payoutDone,
      action: 'Juntar',
      target: PartnerSetupTarget.payout,
    ),
  ];
}

/// «COMO COBRAS?» (mockup «00 Início»): por menu ou produto (abre os
/// menus e preços) ou por orçamento, com o valor mediano por pessoa ou por
/// peça (`average_quote_price`, `average_quote_unit` da 262).
class _HowYouCharge extends ConsumerStatefulWidget {
  final PartnerCompletion completion;
  final VoidCallback onMenus;
  const _HowYouCharge({required this.completion, required this.onMenus});

  @override
  ConsumerState<_HowYouCharge> createState() => _HowYouChargeState();
}

class _HowYouChargeState extends ConsumerState<_HowYouCharge> {
  late bool _quote = widget.completion.pricingMode != 'packages';
  late String _unit = widget.completion.averageQuoteUnit;
  late final _value = TextEditingController(
      text: widget.completion.averageQuotePrice == null ? '' : widget.completion.averageQuotePrice!.toStringAsFixed(0));
  bool _saving = false;

  @override
  void dispose() {
    _value.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    final v = double.tryParse(_value.text.replaceAll(',', '.').replaceAll('€', '').trim());
    if (v == null || v <= 0) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Escreve o valor mediano.')));
      return;
    }
    final id = ref.read(authControllerProvider).profile?.id;
    if (id == null) return;
    setState(() => _saving = true);
    try {
      try {
        await supabase.from('partner_profiles').update({
          'pricing_mode': 'quote_only',
          'average_quote_price': v,
          'average_quote_unit': _unit,
        }).eq('id', id);
      } on PostgrestException {
        // Antes da 262 (sem `average_quote_unit`).
        await supabase.from('partner_profiles').update({'pricing_mode': 'quote_only', 'average_quote_price': v}).eq('id', id);
      }
      ref.invalidate(partnerCompletionProvider);
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível guardar. Tenta novamente.')));
      }
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final v = _value.text.trim().isEmpty ? '25' : _value.text.trim();
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      const BigTitle('Como cobras?'),
      const SizedBox(height: 4),
      const Text('É o que os clientes veem no teu cartão e o que precisamos para te mandar pedidos.',
          style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
      const SizedBox(height: 12),
      _Choice(
        title: 'Por menu ou produto',
        sub: 'Cada um com o seu preço, por pessoa ou por peça',
        on: !_quote,
        onTap: () {
          setState(() => _quote = false);
          widget.onMenus();
        },
      ),
      const SizedBox(height: 10),
      _Choice(
        title: 'Por orçamento',
        sub: 'O cliente pede e tu envias a proposta',
        on: _quote,
        onTap: () => setState(() => _quote = true),
      ),
      if (_quote) ...[
        const SizedBox(height: 16),
        const Text('VALOR MEDIANO',
            style: TextStyle(fontSize: 11, letterSpacing: 0.5, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
        const SizedBox(height: 6),
        Row(children: [
          Expanded(
            child: Container(
              height: 52,
              padding: const EdgeInsets.symmetric(horizontal: 14),
              alignment: Alignment.centerLeft,
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(6),
                border: Border.all(color: AppTheme.ink, width: 1.5),
              ),
              child: TextField(
                controller: _value,
                keyboardType: const TextInputType.numberWithOptions(decimal: true),
                onChanged: (_) => setState(() {}),
                style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.ink),
                decoration: const InputDecoration(
                  isCollapsed: true,
                  filled: false,
                  border: InputBorder.none,
                  enabledBorder: InputBorder.none,
                  focusedBorder: InputBorder.none,
                  hintText: '25',
                  suffixText: '€',
                ),
              ),
            ),
          ),
          const SizedBox(width: 8),
          Container(
            padding: const EdgeInsets.all(4),
            decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
            child: Row(children: [
              _UnitPill('por pessoa', on: _unit == 'person', onTap: () => setState(() => _unit = 'person')),
              const SizedBox(width: 4),
              _UnitPill('por peça', on: _unit == 'unit', onTap: () => setState(() => _unit = 'unit')),
            ]),
          ),
        ]),
        const SizedBox(height: 6),
        Text('Aparece como «Referência ≈ $v € ${_unit == 'unit' ? 'por peça' : 'por pessoa'}» na tua página.',
            style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
        const SizedBox(height: 16),
        SnappyTap(
          onTap: _saving ? null : _save,
          semanticLabel: 'Guardar',
          child: Container(
            height: 52,
            alignment: Alignment.center,
            decoration: const ShapeDecoration(
                color: AppTheme.action,
                shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)))),
            child: _saving
                ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2.5, color: Colors.white))
                : const Text('Guardar', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Colors.white)),
          ),
        ),
      ],
    ]);
  }
}

class _Choice extends StatelessWidget {
  final String title;
  final String sub;
  final bool on;
  final VoidCallback onTap;
  const _Choice({required this.title, required this.sub, required this.on, required this.onTap});

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        child: Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: on ? AppTheme.green50 : Colors.white,
            borderRadius: BorderRadius.circular(6),
            border: Border.all(color: on ? AppTheme.action : AppTheme.line, width: on ? 2 : 1),
          ),
          child: Row(children: [
            Container(
              width: 22,
              height: 22,
              decoration: BoxDecoration(
                color: on ? AppTheme.action : null,
                shape: BoxShape.circle,
                border: on ? null : Border.all(color: AppTheme.sectionLine, width: 2),
              ),
              alignment: Alignment.center,
              child: on ? const Icon(Hi.check, size: 14, color: Colors.white) : null,
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                const SizedBox(height: 2),
                Text(sub, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              ]),
            ),
          ]),
        ),
      );
}

class _UnitPill extends StatelessWidget {
  final String label;
  final bool on;
  final VoidCallback onTap;
  const _UnitPill(this.label, {required this.on, required this.onTap});

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        child: Container(
          height: 44,
          padding: const EdgeInsets.symmetric(horizontal: 12),
          alignment: Alignment.center,
          decoration: BoxDecoration(color: on ? AppTheme.action : null, borderRadius: BorderRadius.circular(6)),
          child: Text(label, style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: on ? Colors.white : AppTheme.ink)),
        ),
      );
}

/// Botão verde 32 com cantos 6 (apagado sem [onTap]).
class _Btn32 extends StatelessWidget {
  final String label;
  final VoidCallback? onTap;
  const _Btn32(this.label, {this.onTap});

  @override
  Widget build(BuildContext context) => Semantics(
        button: true,
        enabled: onTap != null,
        label: label,
        excludeSemantics: true,
        child: SnappyTap(
          onTap: onTap,
          child: Container(
            height: 32,
            padding: const EdgeInsets.symmetric(horizontal: 12),
            alignment: Alignment.center,
            decoration: BoxDecoration(
                color: onTap == null ? AppTheme.sectionLine : AppTheme.action, borderRadius: BorderRadius.circular(6)),
            child: Text(label,
                style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: onTap == null ? AppTheme.inkMuted : Colors.white)),
          ),
        ),
      );
}

class _StepRow extends StatelessWidget {
  final PartnerSetupStep step;
  final bool last;
  final VoidCallback onTap;
  const _StepRow(this.step, {required this.last, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final row = Container(
      padding: const EdgeInsets.symmetric(vertical: 12),
      decoration: BoxDecoration(
        border: last ? null : const Border(bottom: BorderSide(color: AppTheme.line)),
      ),
      child: Row(children: [
        Container(
          width: 28,
          height: 28,
          decoration: BoxDecoration(
            color: step.done ? AppTheme.action : null,
            shape: BoxShape.circle,
            border: step.done ? null : Border.all(color: AppTheme.sectionLine, width: 2),
          ),
          alignment: Alignment.center,
          child: step.done ? const Icon(Hi.check, size: 16, color: Colors.white) : null,
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(step.title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            const SizedBox(height: 2),
            Text(step.sub, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          ]),
        ),
        if (!step.done) ...[
          const SizedBox(width: 8),
          _Btn32(step.action, onTap: onTap),
        ],
      ]),
    );
    return step.done ? row : SnappyTap(onTap: onTap, child: row);
  }
}

/// Popup do NIF (molde do §6.3), antes de ir pôr o IBAN.
class _TaxIdSheet extends ConsumerStatefulWidget {
  const _TaxIdSheet();

  @override
  ConsumerState<_TaxIdSheet> createState() => _TaxIdSheetState();
}

class _TaxIdSheetState extends ConsumerState<_TaxIdSheet> {
  final _nif = TextEditingController();
  String? _error;
  bool _saving = false;

  @override
  void dispose() {
    _nif.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    final v = _nif.text.trim();
    if (!RegExp(r'^\d{9}$').hasMatch(v)) {
      setState(() => _error = 'O NIF tem 9 algarismos.');
      return;
    }
    setState(() {
      _saving = true;
      _error = null;
    });
    try {
      await ref.read(partnerProfileControllerProvider.notifier).updateTaxId(v);
      if (mounted) Navigator.of(context).pop(true);
    } catch (e) {
      if (mounted) {
        setState(() => _error = e is PostgrestException && e.code == '23505'
            ? 'Este NIF já está registado noutra conta.'
            : 'Não foi possível guardar. Tenta novamente.');
      }
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    const red = Color(0xFFC8553D);
    return Padding(
      padding: const EdgeInsets.all(20),
      child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          const Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text('Dados bancários', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              SizedBox(height: 2),
              Text('Primeiro o NIF do negócio. A seguir, o IBAN.', style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
            ]),
          ),
          const SizedBox.shrink(),
        ]),
        const SizedBox(height: 16),
        const Text('NIF',
            style: TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
        const SizedBox(height: 8),
        Container(
          height: 52,
          padding: const EdgeInsets.symmetric(horizontal: 18),
          alignment: Alignment.centerLeft,
          decoration: ShapeDecoration(
            color: Colors.white,
            shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)), side: BorderSide(color: _error != null ? red : AppTheme.ink, width: 1.5)),
          ),
          child: TextField(
            controller: _nif,
            autofocus: true,
            keyboardType: TextInputType.number,
            inputFormatters: [FilteringTextInputFormatter.digitsOnly, LengthLimitingTextInputFormatter(9)],
            onChanged: (_) {
              if (_error != null) setState(() => _error = null);
            },
            onSubmitted: (_) => _save(),
            style: const TextStyle(fontSize: 15, color: AppTheme.ink),
            decoration: const InputDecoration(
              isCollapsed: true,
              filled: false,
              border: InputBorder.none,
              enabledBorder: InputBorder.none,
              focusedBorder: InputBorder.none,
              hintText: '9 algarismos',
            ),
          ),
        ),
        if (_error != null) ...[
          const SizedBox(height: 8),
          Row(children: [
            Container(width: 8, height: 8, decoration: const BoxDecoration(color: red, shape: BoxShape.circle)),
            const SizedBox(width: 8),
            Expanded(child: Text(_error!, style: const TextStyle(fontSize: 13, color: red))),
          ]),
        ],
        const SizedBox(height: 16),
        SnappyTap(
          onTap: _saving ? null : _save,
          semanticLabel: 'Continuar',
          child: Container(
            height: 52,
            alignment: Alignment.center,
            decoration: const ShapeDecoration(color: AppTheme.action, shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)))),
            child: _saving
                ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2.5, color: Colors.white))
                : const Text('Continuar', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Colors.white)),
          ),
        ),
      ]),
    );
  }
}
