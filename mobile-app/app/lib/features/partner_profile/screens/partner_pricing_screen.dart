import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import '../../../shared/widgets/sized_network_image.dart';
import '../../../shared/widgets/page_kit.dart';
import '../../../shared/widgets/vat_confirm.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../../shared/widgets/premium_kit.dart' show PillButton, StickyActionBar;

import '../../../core/models/models.dart';
import '../../../core/partner_app/partner_app_providers.dart';
import '../../../core/partner_profile/partner_completion.dart';
import '../../../core/partner_profile/partner_profile_controller.dart';
import '../../../core/supabase/supabase_config.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/feedback.dart';
import '../../../shared/money.dart';
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/onb_kit.dart';
import 'package:copo_dagua_app/shared/widgets/press_scale.dart';

const _maxPackages = 3;

/// Serviços e preços real — liga-se a `partner_profiles.pricing_mode` +
/// `partner_service_packages` (`database/migrations/028_partner_service_packages.sql`).
/// Um parceiro escolhe UM dos dois modos (pedido explícito do
/// utilizador: "up to 3 options or por orcamento only. partner can
/// choose"), nunca os dois: até 3 pacotes fixos, ou só orçamento à
/// medida sem nenhum pacote.
class PartnerPricingScreen extends ConsumerStatefulWidget {
  const PartnerPricingScreen({super.key});

  @override
  ConsumerState<PartnerPricingScreen> createState() =>
      _PartnerPricingScreenState();
}

class _PartnerPricingScreenState extends ConsumerState<PartnerPricingScreen> {
  bool _busy = false;

  Future<void> _withBusy(Future<void> Function() action) async {
    setState(() => _busy = true);
    try {
      await action();
      ref.invalidate(partnerPricingProvider);
      await ref.read(partnerProfileControllerProvider.notifier).refreshReviewStatus();
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Não foi possível guardar. Tenta novamente.')),
        );
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _setMode(String mode) => _withBusy(() => setPartnerPricingMode(mode));

  Future<void> _saveAveragePrice(double? price, String note) => _withBusy(() => setAverageQuotePrice(price, note: note));

  Future<void> _addPackage(int currentCount) async {
    final result = await showEditPackageSheet(context);
    if (result == null) return;
    await _withBusy(() => addServicePackage(
          name: result.name,
          description: result.description,
          price: result.price,
          isStartingPrice: result.isStartingPrice,
          position: currentCount,
          includes: result.includes,
          excludes: result.excludes,
          priceUnit: result.priceUnit,
          minPeople: result.minPeople,
          maxPeople: result.maxPeople,
          imageUrl: result.imageUrl,
        ));
  }

  Future<void> _editPackage(ServicePackage pkg) async {
    final result = await showEditPackageSheet(
      context,
      name: pkg.name,
      description: pkg.description,
      price: pkg.price,
      isStartingPrice: pkg.isStartingPrice,
      includes: pkg.includes,
      excludes: pkg.excludes,
      priceUnit: pkg.priceUnit,
      minPeople: pkg.minPeople,
      maxPeople: pkg.maxPeople,
      imageUrl: pkg.imageUrl,
      canDelete: true,
    );
    if (result == null) return;
    if (result.delete) {
      await _removePackage(pkg);
      return;
    }
    await _withBusy(() => editServicePackage(
          pkg.id,
          name: result.name,
          description: result.description,
          price: result.price,
          isStartingPrice: result.isStartingPrice,
          includes: result.includes,
          excludes: result.excludes,
          priceUnit: result.priceUnit,
          minPeople: result.minPeople,
          maxPeople: result.maxPeople,
          imageUrl: result.imageUrl,
        ));
  }

  Future<void> _removePackage(ServicePackage pkg) => _withBusy(() => removeServicePackage(pkg.id));

  Future<void> _editExtra(List<ServicePackage> packages, List<ServiceExtra> extras, [ServiceExtra? extra]) async {
    final result = await showIslandSheet<_ExtraResult>(
      context: context,
      isScrollControlled: true,
      builder: (context) => _EditExtraSheet(extra: extra, packages: packages, section: extra?.section ?? 'other'),
    );
    if (result == null) return;
    if (result.delete) {
      if (extra != null) await _removeExtra(extra);
      return;
    }
    await _withBusy(() => saveServiceExtra(
          id: extra?.id,
          name: result.name,
          details: result.details,
          price: result.price,
          priceUnit: result.priceUnit,
          packageIds: result.packageIds,
          position: extra?.position ?? extras.length,
          section: result.section,
          imageUrl: result.imageUrl,
        ));
    ref.invalidate(partnerOwnExtrasProvider);
  }

  Future<void> _removeExtra(ServiceExtra e) async {
    await _withBusy(() => removeServiceExtra(e.id));
    ref.invalidate(partnerOwnExtrasProvider);
  }

  Future<void> _addExtra(List<ServicePackage> packages, List<ServiceExtra> extras, String section) async {
    final result = await showIslandSheet<_ExtraResult>(
      context: context,
      isScrollControlled: true,
      builder: (context) => _EditExtraSheet(extra: null, packages: packages, section: section),
    );
    if (result == null) return;
    if (result.delete) return;
    await _withBusy(() => saveServiceExtra(
          name: result.name,
          details: result.details,
          price: result.price,
          priceUnit: result.priceUnit,
          packageIds: result.packageIds,
          position: extras.length,
          section: result.section,
          imageUrl: result.imageUrl,
        ));
    ref.invalidate(partnerOwnExtrasProvider);
  }

  @override
  Widget build(BuildContext context) {
    final pricingAsync = ref.watch(partnerPricingProvider);
    final me = supabase.auth.currentUser?.id;

    // Mockup «08 Menus e preços» (2026-12-20).
    final List<Widget> content = pricingAsync.when(
      loading: () => const [Padding(padding: EdgeInsets.only(top: 40), child: Center(child: CircularProgressIndicator(strokeWidth: 2)))],
      error: (err, st) => [AsyncErrorView(onRetry: () => ref.invalidate(partnerPricingProvider))],
      data: (pricing) {
        final packages = pricing.packages;
        final isPackages = pricing.pricingMode == 'packages';
        final extras = ref.watch(partnerOwnExtrasProvider).value ?? const <ServiceExtra>[];
        final completion = ref.watch(partnerCompletionProvider).value;
        return [
          // Mockup «08d» (2026-12-20): depois do primeiro menu, enquanto o
          // perfil não estiver completo.
          if (isPackages && packages.isNotEmpty && completion != null && !completion.complete) ...[
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: AppTheme.green50,
                border: Border.all(color: AppTheme.green100),
                borderRadius: BorderRadius.circular(6),
              ),
              child: Row(children: [
                Container(
                  width: 36,
                  height: 36,
                  decoration: const BoxDecoration(color: AppTheme.action, shape: BoxShape.circle),
                  child: const Icon(Hi.check, size: 18, color: Colors.white),
                ),
                const SizedBox(width: 12),
                const Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text('Primeiro menu guardado', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                    SizedBox(height: 2),
                    Text('Falta pouco para apareceres aos clientes.', style: _meta),
                  ]),
                ),
                const SizedBox(width: 8),
                SnappyTap(
                  onTap: () => context.go('/partner-home'),
                  semanticLabel: 'Ver o que falta',
                  child: Container(
                    height: 32,
                    padding: const EdgeInsets.symmetric(horizontal: 12),
                    alignment: Alignment.center,
                    decoration: const ShapeDecoration(
                      color: AppTheme.action,
                      shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button))),
                    ),
                    child: const Text('Ver o que falta', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Colors.white)),
                  ),
                ),
              ]),
            ),
            const SizedBox(height: 20),
          ],
          const _GroupCaps('Como cobras', top: 0),
          const SizedBox(height: 8),
          Row(children: [
            Expanded(child: _ModePill('Menus e produtos', on: isPackages, onTap: _busy ? null : () => _setMode('packages'))),
            const SizedBox(width: 8),
            Expanded(child: _ModePill('Por orçamento', on: !isPackages, onTap: _busy ? null : () => _setMode('quote_only'))),
          ]),
          if (!isPackages) ...[
            const _BigCaps('Quanto pode custar'),
            const Text('Os clientes pedem-te um orçamento à medida, sem menus com preço.', style: _meta),
            const SizedBox(height: 16),
            _AverageQuoteField(
              initialValue: pricing.averageQuotePrice,
              initialNote: pricing.referenceNote,
              busy: _busy,
              onSave: _saveAveragePrice,
            ),
          ] else ...[
            const _BigCaps('Menus'),
            for (var i = 0; i < packages.length; i++)
              _ItemRow(
                photo: packages[i].imageUrl,
                size: 52,
                title: packages[i].name,
                sub: packages[i].includes.isNotEmpty ? packages[i].includes.join(', ') : packages[i].description,
                price: '${packages[i].isStartingPrice ? 'Desde ' : ''}${euros(packages[i].price)}',
                unit: switch (packages[i].priceUnit) { 'person' => 'por pessoa', 'unit' => 'por peça', _ => null },
                last: i == packages.length - 1,
                onTap: _busy ? null : () => _editPackage(packages[i]),
              ),
            if (packages.length < _maxPackages) ...[
              const SizedBox(height: 14),
              _Outline('+ Adicionar menu', height: 44, onTap: _busy ? null : () => _addPackage(packages.length)),
            ],
            const SizedBox(height: 8),
            const Text('Cada pessoa escolhe um menu depois de reservar. Toca num menu para mudar o preço, a foto ou o que inclui.', style: _meta),
            if (packages.isNotEmpty) ...[
              const _BigCaps('Extras'),
              const Padding(padding: EdgeInsets.only(top: 2), child: Text('Aparecem depois dos menus, para a mesa ou para cada um.', style: _meta)),
              for (final (key, label) in kExtraSections) ...[
                Builder(builder: (context) {
                  final list = extras.where((e) => (kExtraSections.any((x) => x.$1 == e.section) ? e.section : 'other') == key).toList();
                  return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                    const SizedBox(height: 18),
                    Row(children: [
                      Expanded(child: _GroupCaps('$label (${list.length})', top: 0)),
                      _Outline('+ Juntar', height: 32, onTap: _busy ? null : () => _addExtra(packages, extras, key)),
                    ]),
                    if (list.isEmpty)
                      Padding(padding: const EdgeInsets.only(top: 6), child: Text('Ainda sem ${label.toLowerCase()}.', style: _meta)),
                    for (var i = 0; i < list.length; i++)
                      _ItemRow(
                        photo: list[i].imageUrl,
                        size: 40,
                        title: list[i].name,
                        price: '${euros(list[i].price)}${list[i].priceUnit == 'person' ? ' p/ pessoa' : ''}',
                        last: i == list.length - 1,
                        onTap: _busy ? null : () => _editExtra(packages, extras, list[i]),
                      ),
                  ]);
                }),
              ],
            ],
          ],
          const SizedBox(height: 24),
          const _FinalPaymentDaysCard(),
        ];
      },
    );

    return GradientScaffold(
      background: AppBackground.feed,
      body: Stack(children: [
        KitPage(
          pinnedBack: true,
          bottom: 160,
          children: [
            const KitHeader(),
            const KitTitle('Menus e preços', subtitle: 'O que os clientes veem e escolhem depois de reservar'),
            const SizedBox(height: 20),
            ...content,
          ],
        ),
        if (me != null)
          StickyActionBar(
            button: PillButton('Ver como os clientes', outlined: true, onPressed: () => context.push('/parceiro/$me')),
            note: 'As mudanças aparecem logo na tua página',
          ),
      ]),
    );
  }
}

const _meta = TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppTheme.inkMuted, height: 1.35);

/// Título 16 negrito em maiúsculas (28 acima).
class _BigCaps extends StatelessWidget {
  final String text;
  const _BigCaps(this.text);
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(top: 28),
        child: Text(text.toUpperCase(), style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
      );
}

/// Rótulo 12 em maiúsculas com espaçamento 2.
class _GroupCaps extends StatelessWidget {
  final String text;
  final double top;
  const _GroupCaps(this.text, {this.top = 18});
  @override
  Widget build(BuildContext context) => Padding(
        padding: EdgeInsets.only(top: top),
        child: Text(text.toUpperCase(), style: const TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
      );
}

class _ModePill extends StatelessWidget {
  final String label;
  final bool on;
  final VoidCallback? onTap;
  const _ModePill(this.label, {required this.on, required this.onTap});
  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap ?? () {},
        child: Container(
          height: 38,
          alignment: Alignment.center,
          decoration: BoxDecoration(color: on ? AppTheme.action : AppTheme.inset, borderRadius: BorderRadius.circular(6)),
          child: Text(label, style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: on ? Colors.white : AppTheme.ink)),
        ),
      );
}

class _Outline extends StatelessWidget {
  final String label;
  final double height;
  final VoidCallback? onTap;
  const _Outline(this.label, {required this.height, required this.onTap});
  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap ?? () {},
        child: Container(
          height: height,
          padding: const EdgeInsets.symmetric(horizontal: 14),
          alignment: Alignment.center,
          decoration: const ShapeDecoration(
            color: Colors.white,
            shape: RoundedSuperellipseBorder(
              borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)),
              side: BorderSide(color: AppTheme.ink, width: 1.5),
            ),
          ),
          child: Text(label, style: TextStyle(fontSize: height >= 44 ? 14 : 13, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        ),
      );
}

/// Linha de um menu (foto 52) ou extra (foto 40): foto quadrada reta (ou
/// «Foto» cinzenta), nome 16, o que inclui 13, o preço à direita e a seta.
class _ItemRow extends StatelessWidget {
  final String? photo;
  final double size;
  final String title;
  final String? sub;
  final String price;
  final String? unit;
  final bool last;
  final VoidCallback? onTap;
  const _ItemRow({required this.photo, required this.size, required this.title, this.sub, required this.price, this.unit, required this.last, required this.onTap});

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap ?? () {},
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 12),
          decoration: BoxDecoration(color: Colors.white, border: last ? null : const Border(bottom: BorderSide(color: AppTheme.line))),
          child: Row(children: [
            SizedBox(
              width: size,
              height: size,
              child: photo == null || photo!.isEmpty
                  ? Container(
                      color: AppTheme.inset,
                      alignment: Alignment.center,
                      child: const Text('Foto', style: TextStyle(fontSize: 10, color: AppTheme.inkMuted)),
                    )
                  : SizedNetworkImage(photo!, width: size, height: size, fit: BoxFit.cover),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(title, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                if (sub != null && sub!.trim().isNotEmpty) ...[
                  const SizedBox(height: 2),
                  Text(sub!, maxLines: 2, overflow: TextOverflow.ellipsis, style: _meta),
                ],
              ]),
            ),
            const SizedBox(width: 8),
            Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
              Text(price, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              if (unit != null) Text(unit!, style: _meta),
            ]),
            const SizedBox(width: 4),
            const Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted),
          ]),
        ),
      );
}

class _SegmentButton extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback? onTap;

  const _SegmentButton({
    required this.label,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return SnappyTap(
      onTap: onTap ?? () {},
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 10),
        decoration: BoxDecoration(
          color: selected ? AppTheme.accentOliveDark : Colors.transparent,
          borderRadius: BorderRadius.circular(AppRadius.pill),
        ),
        child: Text(
          label,
          style: TextStyle(
            color: selected ? Colors.white : AppTheme.ink,
            fontWeight: FontWeight.w700,
            fontSize: AppFontSize.md,
          ),
        ),
      ),
    );
  }
}

/// Valor médio dos orçamentos que o parceiro costuma fazer — pedido
/// explícito do utilizador (2026-09-04): "os parceiros quando colocam a
/// opção orçamento devem colocar um valor médio... para o casal ter uma
/// ideia de quanto lhes pode ficar este parceiro". Mostrado ao casal em
/// `partner_detail_screen.dart` quando não há pacotes fixos. Guarda em
/// `partner_profiles.average_quote_price`
/// (`database/migrations/049_partner_average_quote_price.sql`).
class _AverageQuoteField extends StatefulWidget {
  final double? initialValue;
  final String? initialNote;
  final bool busy;
  final void Function(double? price, String note) onSave;

  const _AverageQuoteField({
    required this.initialValue,
    this.initialNote,
    required this.busy,
    required this.onSave,
  });

  @override
  State<_AverageQuoteField> createState() => _AverageQuoteFieldState();
}

class _AverageQuoteFieldState extends State<_AverageQuoteField> {
  late final _price = TextEditingController(
    text: widget.initialValue == null ? '' : widget.initialValue!.toStringAsFixed(0),
  );
  late final _note = TextEditingController(text: widget.initialNote ?? '');

  @override
  void dispose() {
    _price.dispose();
    _note.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    // Valor de referência (pedido do Rafael, 2026-11-20): aparece aos
    // clientes em «Quanto pode custar», na barra de baixo e no popup
    // «Pedir orçamento», com a nota a dizer para que é.
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      TextField(
        controller: _note,
        maxLength: 80,
        decoration: const InputDecoration(
          labelText: 'Para quê',
          hintText: 'Ex.: bolo de 3 andares para 100 pessoas',
        ),
      ),
      const SizedBox(height: 8),
      Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Expanded(
          child: TextField(
            controller: _price,
            keyboardType: const TextInputType.numberWithOptions(decimal: true),
            decoration: const InputDecoration(labelText: 'Valor de referência (€)'),
          ),
        ),
        const SizedBox(width: 12),
        Padding(
          padding: const EdgeInsets.only(top: 6),
          child: PressScale(child: FilledButton(
            onPressed: widget.busy
                ? null
                : () async {
                    final v = double.tryParse(_price.text.trim().replaceAll(',', '.'));
                    if (v != null && v > 0 && !await confirmVatIncluded(context, v)) return;
                    if (!mounted) return;
                    widget.onSave(v, _note.text);
                  },
            child: const Text('Guardar'),
          )),
        ),
      ],
      ),
    ]);
  }
}

class _PackageCard extends StatelessWidget {
  final ServicePackage pkg;
  final VoidCallback? onEdit;
  final VoidCallback? onDelete;

  const _PackageCard({required this.pkg, required this.onEdit, required this.onDelete});

  @override
  Widget build(BuildContext context) {
    final priceLabel = '${pkg.isStartingPrice ? "A partir de " : ""}${euros(pkg.price)}';
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppTheme.surface,
        borderRadius: BorderRadius.circular(AppRadius.lg),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              // Nome numa linha e o preço por baixo (antes partia a meio).
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      pkg.name,
                      style: const TextStyle(fontWeight: FontWeight.w700, fontSize: AppFontSize.lg, color: AppTheme.ink),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      priceLabel,
                      style: TextStyle(fontWeight: FontWeight.w700, fontSize: AppFontSize.base, color: AppTheme.accentOliveDark),
                    ),
                  ],
                ),
              ),
              SnappyTap(
                onTap: onEdit ?? () {},
                child: const Padding(
                  padding: EdgeInsets.all(4),
                  child: Icon(Hi.pencil, size: 18, color: AppTheme.inkMuted),
                ),
              ),
              const SizedBox(width: 4),
              SnappyTap(
                onTap: onDelete ?? () {},
                child: const Padding(
                  padding: EdgeInsets.all(4),
                  child: Icon(Hi.trash, size: 18, color: AppTheme.inkMuted),
                ),
              ),
            ],
          ),
          if (pkg.description.isNotEmpty) ...[
            const SizedBox(height: 8),
            Text(
              pkg.description,
              style: const TextStyle(color: AppTheme.inkMuted, fontSize: AppFontSize.md),
            ),
          ],
        ],
      ),
    );
  }
}


class EditPackageResult {
  final String name;
  final String description;
  final double price;
  final bool isStartingPrice;
  final List<String> includes;
  final String? excludes;
  final String priceUnit;
  final int? minPeople;
  final int? maxPeople;
  final String? imageUrl;
  final bool delete;

  const EditPackageResult({
    required this.name,
    required this.description,
    required this.price,
    required this.isStartingPrice,
    this.includes = const [],
    this.excludes,
    this.priceUnit = 'total',
    this.minPeople,
    this.maxPeople,
    this.imageUrl,
    this.delete = false,
  });
}

Future<EditPackageResult?> showEditPackageSheet(
  BuildContext context, {
  String name = '',
  String description = '',
  double price = 0,
  bool isStartingPrice = false,
  List<String> includes = const [],
  String? excludes,
  String priceUnit = 'total',
  int? minPeople,
  int? maxPeople,
  String? imageUrl,
  bool canDelete = false,
}) {
  return showIslandSheet<EditPackageResult>(
    context: context,
    isScrollControlled: true,
    builder: (context) => _EditPackageSheet(
      canDelete: canDelete,
      name: name,
      description: description,
      price: price,
      isStartingPrice: isStartingPrice,
      includes: includes,
      excludes: excludes,
      priceUnit: priceUnit,
      minPeople: minPeople,
      maxPeople: maxPeople,
      imageUrl: imageUrl,
    ),
  );
}

/// Linha vaga (2026-11-15: «pede ao parceiro para ser específico»): sem
/// um número nem uma unidade (horas, pessoas, unidades…).
bool isVagueLine(String line) {
  final t = line.trim().toLowerCase();
  if (t.isEmpty) return false;
  if (RegExp(r'\d').hasMatch(t)) return false;
  const units = ['hora', 'pessoa', 'unidade', 'minuto', 'dia', 'noite', 'página', 'foto', 'garrafa', 'prato', 'convidado'];
  final hasNumberWord = RegExp(r'\b(um|uma|dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez|meio|meia)\b').hasMatch(t);
  return !(hasNumberWord && units.any(t.contains));
}

/// Folha do pacote (mockup «Perfis dos parceiros» → Novo menu / pacote,
/// 2026-11-15): nome, preço e unidade, «O que inclui» uma linha por
/// coisa (as vagas ficam a vermelho), «Não inclui» e nº de pessoas.
class _EditPackageSheet extends StatefulWidget {
  final String name;
  final String description;
  final double price;
  final bool isStartingPrice;
  final List<String> includes;
  final String? excludes;
  final String priceUnit;
  final int? minPeople;
  final int? maxPeople;
  final String? imageUrl;
  final bool canDelete;

  const _EditPackageSheet({
    required this.canDelete,
    required this.name,
    required this.description,
    required this.price,
    required this.isStartingPrice,
    required this.includes,
    required this.excludes,
    required this.priceUnit,
    required this.minPeople,
    required this.maxPeople,
    required this.imageUrl,
  });

  @override
  State<_EditPackageSheet> createState() => _EditPackageSheetState();
}

class _EditPackageSheetState extends State<_EditPackageSheet> {
  late final _name = TextEditingController(text: widget.name);
  late final _description = TextEditingController(text: widget.description);
  late final _price = TextEditingController(text: widget.price == 0 ? '' : widget.price.toStringAsFixed(0));
  late final _excludes = TextEditingController(text: widget.excludes ?? '');
  late final _min = TextEditingController(text: widget.minPeople?.toString() ?? '');
  late final _max = TextEditingController(text: widget.maxPeople?.toString() ?? '');
  late final List<TextEditingController> _lines = [
    for (final l in widget.includes) TextEditingController(text: l),
    if (widget.includes.isEmpty) TextEditingController(),
  ];
  // 'total' | 'person' | 'from' (desde)
  late String _unit = widget.name.isEmpty ? 'person' : widget.priceUnit;
  late String? _image = widget.imageUrl;
  bool _tried = false;

  @override
  void dispose() {
    for (final c in [_name, _description, _price, _excludes, _min, _max, ..._lines]) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _save() async {
    setState(() => _tried = true);
    if (_name.text.trim().isEmpty) return;
    final price = double.tryParse(_price.text.trim().replaceAll(',', '.')) ?? 0;
    final includes = [for (final c in _lines) if (c.text.trim().isNotEmpty) c.text.trim()];
    if (includes.isEmpty) return;
    if (includes.any(isVagueLine)) {
      final go = await showIslandDialog<bool>(
        context: context,
        builder: (d) => IslandAlert(
          title: const Text('Algumas linhas não dizem quantidades'),
          content: const Text('Os clientes escolhem melhor quando sabem quantos, quantas horas ou para quantas pessoas. Guardar mesmo assim?'),
          actions: [
            PressScale(child: TextButton(onPressed: () => Navigator.of(d).pop(false), child: const Text('Corrigir'))),
            PressScale(child: FilledButton(onPressed: () => Navigator.of(d).pop(true), child: const Text('Guardar'))),
          ],
        ),
      );
      if (go != true || !mounted) return;
    }
    if (price > 0 && !await confirmVatIncluded(context, price)) return;
    if (!mounted) return;
    Navigator.of(context).pop(
      EditPackageResult(
        name: _name.text.trim(),
        description: _description.text.trim(),
        price: price,
        isStartingPrice: widget.isStartingPrice,
        includes: includes,
        excludes: _excludes.text.trim().isEmpty ? null : _excludes.text.trim(),
        priceUnit: _unit,
        minPeople: int.tryParse(_min.text.trim()),
        maxPeople: int.tryParse(_max.text.trim()),
        imageUrl: _image,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    const red = Color(0xFFC8553D);
    final noIncludes = _tried && _lines.every((c) => c.text.trim().isEmpty);
    final filled = _lines.where((c) => c.text.trim().isNotEmpty).length;
    // Mockup «09 Editar menu» (2026-12-20).
    return Padding(
      padding: EdgeInsets.only(bottom: MediaQuery.of(context).viewInsets.bottom),
      child: ConstrainedBox(
        constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * 0.9),
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(20, 20, 20, 24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(widget.name.isEmpty ? 'Novo menu' : widget.name,
                  style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 22, color: AppTheme.ink)),
              const SizedBox(height: 4),
              const Text('Toca para mudar. Os clientes veem logo.', style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              const SizedBox(height: 16),
              ItemPhotoPicker(
                url: _image,
                size: 76,
                label: _image == null ? 'Juntar foto' : 'Mudar foto',
                sub: 'Quadrada, aparece com 52 na lista',
                onChanged: (u) => setState(() => _image = u),
              ),
              const SizedBox(height: 18),
              const _SheetCaps('Nome'),
              OnbField(controller: _name, maxLength: 40, error: _tried && _name.text.trim().isEmpty ? 'Dá um nome ao menu.' : null),
              const SizedBox(height: 14),
              Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                    const _SheetCaps('Preço'),
                    OnbField(controller: _price, hint: '€', keyboardType: TextInputType.number),
                  ]),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                    const _SheetCaps('Por'),
                    Row(children: [
                      Expanded(child: _ModePill('pessoa', on: _unit == 'person', onTap: () => setState(() => _unit = 'person'))),
                      const SizedBox(width: 6),
                      Expanded(child: _ModePill('peça', on: _unit == 'unit', onTap: () => setState(() => _unit = 'unit'))),
                    ]),
                  ]),
                ),
              ]),
              const SizedBox(height: 18),
              _SheetCaps('Inclui ($filled)'),
              for (final c in _lines) ...[
                OnbField(controller: c, hint: 'Ex.: Prato do dia', onChanged: (_) => setState(() {})),
                const SizedBox(height: 8),
              ],
              if (noIncludes)
                const Padding(
                  padding: EdgeInsets.only(bottom: 8),
                  child: Text('Escreve pelo menos uma coisa que o menu inclui.', style: TextStyle(fontSize: 13, color: red)),
                ),
              Align(
                alignment: Alignment.centerLeft,
                child: _Outline('+ Juntar linha', height: 36, onTap: _lines.length >= 12 ? null : () => setState(() => _lines.add(TextEditingController()))),
              ),
              const SizedBox(height: 18),
              const _SheetCaps('Não inclui'),
              OnbField(controller: _excludes, hint: 'Ex.: Sobremesa e entradas'),
              const SizedBox(height: 24),
              Row(children: [
                if (widget.canDelete) ...[
                  Expanded(
                    child: PillButton('Apagar menu', outlined: true, onPressed: () => Navigator.of(context).pop(const EditPackageResult(
                          name: '', description: '', price: 0, isStartingPrice: false, delete: true))),
                  ),
                  const SizedBox(width: 10),
                ],
                Expanded(child: PillButton('Guardar', onPressed: _save)),
              ]),
            ],
          ),
        ),
      ),
    );
  }
}

class _SheetCaps extends StatelessWidget {
  final String text;
  const _SheetCaps(this.text);
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(bottom: 8),
        child: Text(text.toUpperCase(), style: const TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
      );
}

class _ExtraResult {
  final String name;
  final List<String> details;
  final double price;
  final String priceUnit;
  final List<String> packageIds;
  final String section;
  final String? imageUrl;
  final bool delete;
  const _ExtraResult(this.name, this.details, this.price, this.priceUnit, this.packageIds, this.section, this.imageUrl, {this.delete = false});
}

/// Novo extra (mockup «10 Novo extra», 2026-12-20): a foto (opcional), a
/// secção, o nome e o preço. O resto do extra (o que é, a unidade e depois
/// de que menus aparece) fica como estava.
class _EditExtraSheet extends StatefulWidget {
  final ServiceExtra? extra;
  final List<ServicePackage> packages;
  final String section;
  const _EditExtraSheet({required this.extra, required this.packages, required this.section});

  @override
  State<_EditExtraSheet> createState() => _EditExtraSheetState();
}

class _EditExtraSheetState extends State<_EditExtraSheet> {
  late final _name = TextEditingController(text: widget.extra?.name ?? '');
  late final _price = TextEditingController(
      text: widget.extra == null ? '' : widget.extra!.price.toStringAsFixed(widget.extra!.price == widget.extra!.price.roundToDouble() ? 0 : 2).replaceAll('.', ','));
  late String _section = widget.section;
  late String? _image = widget.extra?.imageUrl;
  bool _tried = false;

  @override
  void dispose() {
    _name.dispose();
    _price.dispose();
    super.dispose();
  }

  void _save() {
    setState(() => _tried = true);
    final price = double.tryParse(_price.text.trim().replaceAll(',', '.'));
    if (_name.text.trim().isEmpty || price == null) return;
    final e = widget.extra;
    Navigator.of(context).pop(_ExtraResult(
      _name.text.trim(),
      e?.details ?? const [],
      price,
      e?.priceUnit ?? 'total',
      e?.packageIds ?? const [],
      _section,
      _image,
    ));
  }

  @override
  Widget build(BuildContext context) {
    final editing = widget.extra != null;
    return Padding(
      padding: EdgeInsets.only(bottom: MediaQuery.of(context).viewInsets.bottom),
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 20, 20, 24),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Text(editing ? widget.extra!.name : 'Novo extra', style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 22, color: AppTheme.ink)),
          const SizedBox(height: 4),
          const Text('Aparece aos clientes depois de escolherem os menus.', style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          const SizedBox(height: 16),
          ItemPhotoPicker(url: _image, size: 76, label: _image == null ? 'Juntar foto' : 'Mudar foto', sub: 'Opcional', onChanged: (u) => setState(() => _image = u)),
          const SizedBox(height: 18),
          const _SheetCaps('Secção'),
          Row(children: [
            for (final (k, label) in kExtraSections) ...[
              if (k != kExtraSections.first.$1) const SizedBox(width: 6),
              Expanded(child: _ModePill(label, on: _section == k, onTap: () => setState(() => _section = k))),
            ],
          ]),
          const SizedBox(height: 18),
          const _SheetCaps('Nome'),
          OnbField(controller: _name, maxLength: 40, hint: 'Ex.: Jarro de sangria', error: _tried && _name.text.trim().isEmpty ? 'Dá um nome ao extra.' : null),
          const SizedBox(height: 14),
          const _SheetCaps('Preço'),
          OnbField(
            controller: _price,
            hint: '€',
            keyboardType: const TextInputType.numberWithOptions(decimal: true),
            error: _tried && double.tryParse(_price.text.trim().replaceAll(',', '.')) == null ? 'Indica o preço.' : null,
          ),
          const SizedBox(height: 24),
          Row(children: [
            if (editing) ...[
              Expanded(
                child: PillButton('Apagar extra', outlined: true,
                    onPressed: () => Navigator.of(context).pop(const _ExtraResult('', [], 0, 'total', [], 'other', null, delete: true))),
              ),
              const SizedBox(width: 10),
            ],
            Expanded(child: PillButton(editing ? 'Guardar' : 'Juntar extra', onPressed: _save)),
          ]),
        ]),
      ),
    );
  }
}

/// Prazo do resto (migrações 204/205): até quantos dias antes do evento o
/// cliente tem de pagar o resto — 14 por defeito, pode baixar até 1. O
/// pagamento abre 6 dias antes desse prazo. Pedido do Rafael, 2026-11-20.
final _finalPaymentDaysProvider = FutureProvider.autoDispose<int?>((ref) async {
  final id = supabase.auth.currentUser?.id;
  if (id == null) return null;
  try {
    final row = await supabase.from('partner_profiles').select('final_payment_days').eq('id', id).maybeSingle();
    return (row?['final_payment_days'] as num?)?.toInt() ?? 14;
  } catch (_) {
    return null; // migração 205 por correr
  }
});

class _FinalPaymentDaysCard extends ConsumerStatefulWidget {
  const _FinalPaymentDaysCard();

  @override
  ConsumerState<_FinalPaymentDaysCard> createState() => _FinalPaymentDaysCardState();
}

class _FinalPaymentDaysCardState extends ConsumerState<_FinalPaymentDaysCard> {
  int? _days;

  Future<void> _set(int days) async {
    final id = supabase.auth.currentUser?.id;
    if (id == null) return;
    setState(() => _days = days);
    try {
      await supabase.from('partner_profiles').update({'final_payment_days': days}).eq('id', id);
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Não foi possível guardar. Tenta novamente.')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final loaded = ref.watch(_finalPaymentDaysProvider).value;
    if (loaded == null && _days == null) return const SizedBox.shrink();
    final days = _days ?? loaded!;
    Widget step(IconData icon, String label, int? to) => Semantics(
          button: true,
          label: label,
          child: SnappyTap(
            onTap: to == null ? null : () => _set(to),
            child: Container(
              width: 36,
              height: 36,
              // Botão redondo preto, ícone branco (DESIGN.md §2); sem ação fica esbatido.
              decoration: BoxDecoration(
                  color: to == null ? AppTheme.ink.withValues(alpha: 0.25) : AppTheme.ink, shape: BoxShape.circle),
              child: Icon(icon, size: 16, color: Colors.white),
            ),
          ),
        );
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(22), border: Border.all(color: AppTheme.line)),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Row(children: [
          const Expanded(
            child: Text('Prazo para pagar o resto',
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          ),
          step(Hi.minus, 'Menos um dia', days > 1 ? days - 1 : null),
          SizedBox(
            width: 72,
            child: Text('$days ${days == 1 ? 'dia' : 'dias'}',
                textAlign: TextAlign.center,
                style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          ),
          step(Hi.plus, 'Mais um dia', days < 14 ? days + 1 : null),
        ]),
        const SizedBox(height: 6),
        Text(
          'O cliente paga o resto (ou o valor todo, se não houver sinal) até $days ${days == 1 ? 'dia (24 h)' : 'dias'} antes do evento — 14 por defeito. '
          'O pagamento abre 6 dias antes desse prazo e, sem pagamento, a reserva é cancelada. '
          'O sinal paga-se até 30 dias antes e não se ajusta.',
          style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted, height: 1.4),
        ),
      ]),
    );
  }
}

/// Foto de um menu, pacote ou extra (259): quadrado reto 88 com a foto ou
/// «Juntar foto»; tocar escolhe da galeria (sem reduzir: a versão leve faz-se
/// ao subir) e sobe logo. «Tirar» limpa.
class ItemPhotoPicker extends StatefulWidget {
  final String? url;
  final ValueChanged<String?> onChanged;
  final double size;
  final String? label;
  final String? sub;
  const ItemPhotoPicker({super.key, required this.url, required this.onChanged, this.size = 88, this.label, this.sub});

  @override
  State<ItemPhotoPicker> createState() => _ItemPhotoPickerState();
}

class _ItemPhotoPickerState extends State<ItemPhotoPicker> {
  bool _busy = false;

  Future<void> _pick() async {
    if (_busy) return;
    final f = await ImagePicker().pickImage(source: ImageSource.gallery);
    if (f == null || !mounted) return;
    setState(() => _busy = true);
    try {
      final url = await uploadMenuImage(f);
      if (mounted) widget.onChanged(url);
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Não deu para subir a foto. Tenta outra vez.')),
        );
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final url = widget.url;
    return Row(children: [
      SnappyTap(
        onTap: _pick,
        child: Container(
          width: widget.size,
          height: widget.size,
          color: AppTheme.inset,
          child: _busy
              ? const Center(child: SizedBox(width: 22, height: 22, child: CircularProgressIndicator(strokeWidth: 2)))
              : url == null
                  ? const Icon(Hi.photo, size: 26, color: AppTheme.inkMuted)
                  : SizedNetworkImage(url, fit: BoxFit.cover),
        ),
      ),
      const SizedBox(width: 14),
      Expanded(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(widget.label ?? (url == null ? 'Juntar foto' : 'Foto'), style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          const SizedBox(height: 2),
          Text(widget.sub ?? 'Opcional. Aparece ao lado do nome na tua página.',
              style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          if (url != null) ...[
            const SizedBox(height: 6),
            SnappyTap(
              onTap: () => widget.onChanged(null),
              child: const Text('Tirar', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            ),
          ],
        ]),
      ),
    ]);
  }
}

// ------------------------------------------------- o primeiro menu e extras

/// «O teu primeiro menu» (mockup «08b», pedido 2026-12-20): para quem ainda
/// não tem nenhum menu, uma página (não um popup) com a foto, o nome, o
/// preço, o que inclui e o que não inclui. «Guardar menu e avançar» abre
/// «Queres juntar extras?».
class PartnerFirstMenuScreen extends ConsumerStatefulWidget {
  const PartnerFirstMenuScreen({super.key});

  @override
  ConsumerState<PartnerFirstMenuScreen> createState() => _PartnerFirstMenuScreenState();
}

class _PartnerFirstMenuScreenState extends ConsumerState<PartnerFirstMenuScreen> {
  final _name = TextEditingController();
  final _price = TextEditingController();
  final _excludes = TextEditingController();
  final List<TextEditingController> _lines = [TextEditingController()];
  String _unit = 'person';
  String? _image;
  bool _tried = false;
  bool _busy = false;

  @override
  void dispose() {
    for (final c in [_name, _price, _excludes, ..._lines]) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _save() async {
    setState(() => _tried = true);
    final includes = [for (final c in _lines) if (c.text.trim().isNotEmpty) c.text.trim()];
    final price = double.tryParse(_price.text.trim().replaceAll(',', '.').replaceAll('€', '')) ?? 0;
    if (_name.text.trim().isEmpty || includes.isEmpty || price <= 0) return;
    if (!await confirmVatIncluded(context, price)) return;
    if (!mounted) return;
    setState(() => _busy = true);
    try {
      await setPartnerPricingMode('packages');
      await addServicePackage(
        name: _name.text.trim(),
        description: '',
        price: price,
        isStartingPrice: false,
        position: 0,
        includes: includes,
        excludes: _excludes.text.trim().isEmpty ? null : _excludes.text.trim(),
        priceUnit: _unit,
        imageUrl: _image,
      );
      ref.invalidate(partnerPricingProvider);
      await ref.read(partnerProfileControllerProvider.notifier).refreshReviewStatus();
      if (mounted) context.pushReplacement('/partner-pricing/extras');
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível guardar. Tenta novamente.')));
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    const red = Color(0xFFC8553D);
    final price = double.tryParse(_price.text.trim().replaceAll(',', '.').replaceAll('€', '')) ?? 0;
    return GradientScaffold(
      background: AppBackground.feed,
      body: Stack(children: [
        KitPage(
          pinnedBack: true,
          bottom: 160,
          children: [
            const KitHeader(),
            const KitTitle('O teu primeiro menu', subtitle: 'É o que os clientes veem e escolhem depois de reservar.'),
            const SizedBox(height: 20),
            ItemPhotoPicker(
              url: _image,
              label: 'Juntar foto',
              sub: 'Opcional',
              onChanged: (u) => setState(() => _image = u),
            ),
            const SizedBox(height: 18),
            const _SheetCaps('Nome'),
            OnbField(
              controller: _name,
              hint: 'Ex.: Menu Tasca',
              maxLength: 40,
              error: _tried && _name.text.trim().isEmpty ? 'Dá um nome ao menu.' : null,
              onChanged: (_) => setState(() {}),
            ),
            const SizedBox(height: 14),
            Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                  const _SheetCaps('Preço'),
                  OnbField(
                    controller: _price,
                    hint: '0 €',
                    keyboardType: TextInputType.number,
                    error: _tried && price <= 0 ? 'Escreve o preço.' : null,
                    onChanged: (_) => setState(() {}),
                  ),
                ]),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                  const _SheetCaps('Por'),
                  Row(children: [
                    Expanded(child: _ModePill('pessoa', on: _unit == 'person', onTap: () => setState(() => _unit = 'person'))),
                    const SizedBox(width: 6),
                    Expanded(child: _ModePill('peça', on: _unit == 'unit', onTap: () => setState(() => _unit = 'unit'))),
                  ]),
                ]),
              ),
            ]),
            const SizedBox(height: 18),
            const _SheetCaps('O que inclui'),
            for (final c in _lines) ...[
              OnbField(controller: c, hint: 'Ex.: Prato do dia', onChanged: (_) => setState(() {})),
              const SizedBox(height: 8),
            ],
            if (_tried && _lines.every((c) => c.text.trim().isEmpty))
              const Padding(
                padding: EdgeInsets.only(bottom: 8),
                child: Text('Escreve pelo menos uma coisa que o menu inclui.', style: TextStyle(fontSize: 13, color: red)),
              ),
            Align(
              alignment: Alignment.centerLeft,
              child: _Outline('+ Juntar linha', height: 36, onTap: _lines.length >= 12 ? null : () => setState(() => _lines.add(TextEditingController()))),
            ),
            const SizedBox(height: 18),
            const _SheetCaps('Não inclui (opcional)'),
            OnbField(controller: _excludes, hint: 'Ex.: Sobremesa e entradas'),
            const SizedBox(height: 20),
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: AppTheme.green50,
                border: Border.all(color: AppTheme.green100),
                borderRadius: BorderRadius.circular(6),
              ),
              child: const Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text('A seguir: os extras', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                SizedBox(height: 4),
                Text('Entradas, bebidas e sobremesas que os clientes juntam ao menu. Mais menus juntas depois em «Menus e preços».', style: _meta),
              ]),
            ),
          ],
        ),
        StickyActionBar(
          button: PillButton(_busy ? 'A guardar…' : 'Guardar menu e avançar', onPressed: _busy ? null : _save),
          note: 'Os clientes veem logo na tua página',
        ),
      ]),
    );
  }
}

/// «Queres juntar extras?» (mockup «08c»): o menu acabado de guardar e as
/// secções Entradas, Bebidas, Sobremesas e Outros com «+ Juntar».
/// «Continuar» e «Saltar, junto depois» levam a «Menus e preços».
class PartnerFirstExtrasScreen extends ConsumerStatefulWidget {
  const PartnerFirstExtrasScreen({super.key});

  @override
  ConsumerState<PartnerFirstExtrasScreen> createState() => _PartnerFirstExtrasScreenState();
}

class _PartnerFirstExtrasScreenState extends ConsumerState<PartnerFirstExtrasScreen> {
  bool _busy = false;

  Future<void> _edit(List<ServicePackage> packages, List<ServiceExtra> extras, String section, [ServiceExtra? extra]) async {
    final result = await showIslandSheet<_ExtraResult>(
      context: context,
      isScrollControlled: true,
      builder: (context) => _EditExtraSheet(extra: extra, packages: packages, section: extra?.section ?? section),
    );
    if (result == null) return;
    setState(() => _busy = true);
    try {
      if (result.delete) {
        if (extra != null) await removeServiceExtra(extra.id);
      } else {
        await saveServiceExtra(
          id: extra?.id,
          name: result.name,
          details: result.details,
          price: result.price,
          priceUnit: result.priceUnit,
          packageIds: result.packageIds,
          position: extra?.position ?? extras.length,
          section: result.section,
          imageUrl: result.imageUrl,
        );
      }
      ref.invalidate(partnerOwnExtrasProvider);
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível guardar. Tenta novamente.')));
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  void _done() => context.pushReplacement('/partner-pricing');

  @override
  Widget build(BuildContext context) {
    final packages = ref.watch(partnerPricingProvider).value?.packages ?? const <ServicePackage>[];
    final extras = ref.watch(partnerOwnExtrasProvider).value ?? const <ServiceExtra>[];
    final first = packages.isEmpty ? null : packages.first;
    return GradientScaffold(
      background: AppBackground.feed,
      body: Stack(children: [
        KitPage(
          pinnedBack: true,
          bottom: 190,
          children: [
            const KitHeader(),
            const KitTitle('Queres juntar extras?',
                subtitle: 'Aparecem aos clientes depois de escolherem os menus. Podes saltar e juntar depois.'),
            if (first != null) ...[
              const SizedBox(height: 16),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12),
                decoration: BoxDecoration(border: Border.all(color: AppTheme.line), borderRadius: BorderRadius.circular(6)),
                child: _ItemRow(
                  photo: first.imageUrl,
                  size: 52,
                  title: first.name,
                  sub: first.includes.join(', '),
                  price: euros(first.price),
                  unit: switch (first.priceUnit) { 'person' => 'por pessoa', 'unit' => 'por peça', _ => null },
                  last: true,
                  onTap: null,
                ),
              ),
              const SizedBox(height: 6),
              const Text('O teu primeiro menu, já guardado.', style: _meta),
            ],
            for (final (key, label) in kExtraSections)
              Builder(builder: (context) {
                final list = extras.where((e) => (kExtraSections.any((x) => x.$1 == e.section) ? e.section : 'other') == key).toList();
                return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                  const SizedBox(height: 22),
                  Row(children: [
                    Expanded(child: _GroupCaps('$label (${list.length})', top: 0)),
                    _Outline('+ Juntar', height: 32, onTap: _busy ? null : () => _edit(packages, extras, key)),
                  ]),
                  if (list.isEmpty)
                    Container(
                      padding: const EdgeInsets.symmetric(vertical: 12),
                      decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
                      child: Text('Ainda sem ${label.toLowerCase()}', style: _meta),
                    ),
                  for (var i = 0; i < list.length; i++)
                    _ItemRow(
                      photo: list[i].imageUrl,
                      size: 40,
                      title: list[i].name,
                      price: euros(list[i].price),
                      last: false,
                      onTap: _busy ? null : () => _edit(packages, extras, key, list[i]),
                    ),
                ]);
              }),
          ],
        ),
        StickyActionBar(
          button: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            PillButton('Continuar', onPressed: _done),
            const SizedBox(height: 10),
            SnappyTap(
              onTap: _done,
              semanticLabel: 'Saltar, junto depois',
              child: const Padding(
                padding: EdgeInsets.symmetric(vertical: 4),
                child: Text('Saltar, junto depois',
                    textAlign: TextAlign.center, style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
              ),
            ),
          ]),
        ),
      ]),
    );
  }
}
