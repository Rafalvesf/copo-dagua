import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:flutter/material.dart';
import 'package:copo_dagua_app/shared/widgets/scrolling_header.dart';
import '../../../shared/widgets/snap_carousel.dart';
import '../../../core/payments/payments.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../../core/gifts/gift_shop.dart';
import '../../../core/theme/app_theme.dart';
import '../../../core/event/event_controller.dart';
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/page_header.dart';
import '../../../shared/widgets/page_kit.dart';
import '../../../shared/widgets/section_frame.dart';
import '../../../core/supabase/supabase_config.dart';
import '../../../shared/widgets/dense_card.dart' show FeaturedOverlayCard;
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/v2_kit.dart' show softCard;
import '../../../core/partners/partner_pro.dart' show proPartnerIdsProvider;
import '../../../shared/widgets/address_picker.dart' show AddressField;
import 'package:copo_dagua_app/shared/widgets/skeleton.dart';
import 'package:copo_dagua_app/shared/widgets/press_scale.dart';
import '../../../core/gifts/envelopes.dart' show GiftEnvelope, eventEnvelopesProvider, envelopeEuros;
import '../../../shared/widgets/pay_alert_card.dart' show SoftPill, SoftTone;
import '../../../shared/widgets/v2_kit.dart' show V2Avatar;

/// Lista de presentes (migração 160).
///  • Organizador: desejos (bloco de notas do que precisa) e produtos da
///    loja dos parceiros; vê quem ofereceu o quê.
///  • Convidado: reserva um desejo e compra fora, ou paga um produto da loja
///    na app (o dinheiro vai para o parceiro, nunca para o organizador).

Color get _green => AppTheme.accentOliveDark;

Widget _photo(String? url, {double size = 56}) => ClipRRect(
      borderRadius: BorderRadius.circular(12),
      child: url == null
          ? Container(
              width: size,
              height: size,
              color: AppTheme.accentTint,
              child: Icon(Hi.gift, color: _green),
            )
          : Image.network(url, width: size, height: size, fit: BoxFit.cover, cacheWidth: (size * 3).round(),
              errorBuilder: (_, e, s) => Container(width: size, height: size, color: AppTheme.accentTint), frameBuilder: skeletonImageFrame),
    );

String _progress(GiftItem i) => i.wanted == 1
    ? (i.complete ? 'Já oferecido' : 'Por oferecer')
    : '${i.taken} de ${i.wanted} oferecidos';

BoxDecoration _card() => BoxDecoration(color: AppTheme.surface, borderRadius: BorderRadius.circular(AppRadius.lg));

// =====================================================================
// Organizador
// =====================================================================

class OrganizerGiftListScreen extends ConsumerWidget {
  const OrganizerGiftListScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final eventId = ref.watch(eventControllerProvider.select((s) => s.event?.id));
    if (eventId == null) return const SizedBox.shrink();
    final listAsync = ref.watch(giftListProvider(eventId));
    final givers = ref.watch(giftGiversProvider(eventId)).value ?? const <GiftGiver>[];
    // Mockup «Páginas do evento · com molduras» → Presentes (2026-11-22):
    // resumo do que já foi oferecido, «Receber» (envelope com o IBAN,
    // envelopes recebidos, morada) e a lista, cada um numa moldura.
    final iban = ref.watch(_giftIbanProvider(eventId)).value;
    return GradientScaffold(
      background: AppBackground.feed,
      body: listAsync.when(
        loading: () => const SkeletonList(),
        error: (e, s) => const _Info('Não foi possível carregar a lista.'),
        data: (items) {
          if (items == null) return const _Info('Falta correr a migração 160 na página Migrações do admin.');
          final given = items.where((i) => i.taken >= i.wanted && i.wanted > 0).length;
          return RefreshIndicator(
            onRefresh: () async {
              ref.invalidate(giftListProvider(eventId));
              ref.invalidate(giftGiversProvider(eventId));
              ref.invalidate(_giftIbanProvider(eventId));
            },
            child: KitPage(
              pinnedBack: true,
              rotateBack: false,
              children: [
                KitHeader(actions: [KitAddButton(tooltip: 'Novo desejo', onTap: () => showWishSheet(context, ref, eventId: eventId))]),
                const KitTitle('Presentes', subtitle: 'A vossa lista de presentes'),
                KitSummary(
                  kicker: 'Já oferecidos',
                  value: '$given',
                  unit: items.isEmpty ? 'presentes' : 'de ${items.length} ${items.length == 1 ? 'presente' : 'presentes'}',
                  progress: items.isEmpty ? 0 : given / items.length,
                  footer: givers.isEmpty ? null : '${givers.length} ${givers.length == 1 ? 'pessoa ofereceu' : 'pessoas ofereceram'}',
                ),
                SectionFrame(title: 'Receber', children: [
                  KitGroup([
                    KitRow(
                      title: 'Envelope',
                      sub: 'Em dinheiro ou por transferência',
                      trailing: Row(mainAxisSize: MainAxisSize.min, children: [
                        Text(
                          iban == null || iban.isEmpty ? 'Por pôr o IBAN' : 'IBAN terminado em ${iban.replaceAll(' ', '').substring(iban.replaceAll(' ', '').length < 4 ? 0 : iban.replaceAll(' ', '').length - 4)}',
                          style: const TextStyle(fontSize: 14, color: AppTheme.inkMuted),
                        ),
                        const SizedBox(width: 4),
                        const Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted),
                      ]),
                      onTap: () => editGiftIban(context, ref, eventId, iban),
                    ),
                    KitRow(title: 'Envelopes recebidos', chevron: true, onTap: () => context.push('/envelopes')),
                  ]),
                  if (items.any((i) => i.isProduct)) ...[
                    const SizedBox(height: 8),
                    _DeliveryAddressCard(eventId: eventId),
                  ],
                ]),
                SectionFrame(title: items.isEmpty ? 'A lista' : 'A lista (${items.length})', children: [
                  if (items.isEmpty)
                    FrameEmpty(
                      title: 'Ainda sem presentes',
                      text: 'Junta o que precisam ou escolhe da loja.',
                      actions: [
                        FrameButton44('+ Novo desejo', onTap: () => showWishSheet(context, ref, eventId: eventId)),
                        FrameButton44('Ver a loja', outlined: true, onTap: () => context.push('/gift-shop')),
                      ],
                    )
                  else ...[
                    const FrameNote('Desejos: os convidados reservam e compram onde quiserem. Loja: produtos dos parceiros, pagos na app e enviados para a vossa morada.'),
                    const SizedBox(height: 10),
                    for (final i in items) ...[
                      _OrganizerItemTile(item: i, eventId: eventId),
                      const SizedBox(height: 10),
                    ],
                    Row(children: [
                      Expanded(child: FrameButton44('+ Novo desejo', outlined: true, onTap: () => showWishSheet(context, ref, eventId: eventId))),
                      const SizedBox(width: 8),
                      Expanded(child: FrameButton44('Ver a loja', outlined: true, onTap: () => context.push('/gift-shop'))),
                    ]),
                  ],
                ]),
                if (givers.isNotEmpty)
                  SectionFrame(title: 'Quem ofereceu (${givers.length})', children: [
                    KitGroup([
                      for (final g in givers)
                        KitRow(
                          title: '${g.name}, ${g.title}${g.quantity > 1 ? ' × ${g.quantity}' : ''}',
                          sub: [
                            g.kind == 'product'
                                ? 'Pago na loja${g.shippedAt != null ? ', enviado pelo parceiro' : ', o parceiro vai enviar'}'
                                : 'Vai comprar fora da app',
                            if (g.message?.isNotEmpty == true) '«${g.message}»',
                          ].join(', '),
                        ),
                    ]),
                  ]),
              ],
            ),
          );
        },
      ),
    );
  }
}

final _giftIbanProvider = FutureProvider.autoDispose.family<String?, String>((ref, eventId) async {
  try {
    final r = await supabase.from('events').select('gift_iban').eq('id', eventId).maybeSingle();
    return r?['gift_iban'] as String?;
  } catch (_) {
    return null;
  }
});

class _Info extends StatelessWidget {
  final String text;
  const _Info(this.text);
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.all(20),
        child: Text(text, textAlign: TextAlign.center, style: const TextStyle(fontSize: 14, height: 1.4, color: AppTheme.inkMuted)),
      );
}

class _OrganizerItemTile extends ConsumerWidget {
  final GiftItem item;
  final String eventId;
  const _OrganizerItemTile({required this.item, required this.eventId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final i = item;
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: _card(),
      child: Row(children: [
        i.isProduct
            ? _photo(i.photoUrl)
            : Container(
                width: 56,
                height: 56,
                decoration: BoxDecoration(color: const Color(0xFFF4EBD9), borderRadius: BorderRadius.circular(12)),
                child: const Icon(Hi.documentText, color: Color(0xFF8A6A2F)),
              ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(i.title, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            Text(
              [
                if (i.isProduct) i.partnerName ?? 'Loja' else 'Desejo',
                if (i.price != null && i.price! > 0) (i.isProduct ? giftEuros(i.price!) : '~${giftEuros(i.price!)}'),
                _progress(i),
              ].join(', '),
              style: TextStyle(fontSize: 12.5, color: i.complete ? _green : AppTheme.inkMuted, fontWeight: i.complete ? FontWeight.w700 : FontWeight.w600),
            ),
            if (i.isProduct && !i.available)
              const Text('Indisponível na loja', style: TextStyle(fontSize: 12.5, color: Color(0xFFB3261E))),
          ]),
        ),
        IslandMenuButton<String>(
          tooltip: 'Opções',
          onSelected: (v) async {
            if (v == 'edit') {
              await showWishSheet(context, ref, eventId: eventId, existing: i);
            } else if (v == 'remove') {
              try {
                await removeGiftItem(i.id);
              } catch (_) {
                if (context.mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível tirar da lista.')));
                }
              }
              ref.invalidate(giftListProvider(eventId));
            }
          },
          itemBuilder: (_) => [
            if (!i.isProduct) const PopupMenuItem(value: 'edit', child: Text('Editar')),
            const PopupMenuItem(value: 'remove', child: Text('Tirar da lista')),
          ],
        ),
      ]),
    );
  }
}

class _DeliveryAddressCard extends ConsumerStatefulWidget {
  final String eventId;
  const _DeliveryAddressCard({required this.eventId});
  @override
  ConsumerState<_DeliveryAddressCard> createState() => _DeliveryAddressCardState();
}

class _DeliveryAddressCardState extends ConsumerState<_DeliveryAddressCard> {
  final _c = TextEditingController();
  bool _loaded = false;
  bool _saving = false;

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final addr = ref.watch(giftDeliveryAddressProvider(widget.eventId));
    if (!_loaded && addr.hasValue) {
      _c.text = addr.value ?? '';
      _loaded = true;
    }
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: _card(),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        const Text('Morada para os presentes da loja', style: TextStyle(fontWeight: FontWeight.w700, color: AppTheme.ink)),
        const SizedBox(height: 2),
        const Text('Só os parceiros que receberem uma encomenda a veem.', style: TextStyle(fontSize: 12.5, color: AppTheme.inkMuted)),
        const SizedBox(height: 8),
        // Seletor de moradas com o Google (2026-11-20): a morada inteira.
        AddressField(
          controller: _c,
          hint: 'Rua, número, código postal, localidade',
          pickerTitle: 'Morada para os presentes',
          fullAddress: true,
          fill: AppTheme.inset,
        ),
        const SizedBox(height: 4),
        Align(
          alignment: Alignment.centerRight,
          child: PressScale(child: TextButton(
            onPressed: _saving
                ? null
                : () async {
                    setState(() => _saving = true);
                    try {
                      await saveGiftDeliveryAddress(widget.eventId, _c.text);
                      if (context.mounted) ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Morada guardada.')));
                    } catch (_) {
                      if (context.mounted) ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível guardar.')));
                    } finally {
                      if (mounted) setState(() => _saving = false);
                    }
                  },
            child: const Text('Guardar'),
          )),
        ),
      ]),
    );
  }
}

/// Desejo: o bloco de notas do que o organizador precisa.
Future<void> showWishSheet(BuildContext context, WidgetRef ref, {required String eventId, GiftItem? existing}) {
  return showIslandSheet<void>(
    context: context,
    isScrollControlled: true,
    builder: (_) => _WishSheet(eventId: eventId, existing: existing),
  );
}

class _WishSheet extends ConsumerStatefulWidget {
  final String eventId;
  final GiftItem? existing;
  const _WishSheet({required this.eventId, this.existing});
  @override
  ConsumerState<_WishSheet> createState() => _WishSheetState();
}

class _WishSheetState extends ConsumerState<_WishSheet> {
  late final _title = TextEditingController(text: widget.existing?.title ?? '');
  late final _note = TextEditingController(text: widget.existing?.note ?? '');
  late final _link = TextEditingController(text: widget.existing?.linkUrl ?? '');
  late final _price = TextEditingController(
      text: widget.existing?.price == null ? '' : widget.existing!.price!.toStringAsFixed(widget.existing!.price! % 1 == 0 ? 0 : 2));
  late int _qty = widget.existing?.wanted ?? 1;
  bool _saving = false;
  String? _error;

  @override
  void dispose() {
    for (final c in [_title, _note, _link, _price]) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _save() async {
    if (_title.text.trim().length < 2) {
      setState(() => _error = 'Escreve o que precisam.');
      return;
    }
    setState(() {
      _saving = true;
      _error = null;
    });
    try {
      final price = parseEuros(_price.text);
      if (widget.existing == null) {
        await addWish(eventId: widget.eventId, title: _title.text, note: _note.text, linkUrl: _link.text, price: price, quantity: _qty);
      } else {
        await updateWish(widget.existing!.id, title: _title.text, note: _note.text, linkUrl: _link.text, price: price, quantity: _qty);
      }
      ref.invalidate(giftListProvider(widget.eventId));
      if (mounted) Navigator.of(context).pop();
    } catch (_) {
      if (mounted) setState(() => _error = 'Não foi possível guardar. Tenta outra vez.');
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: EdgeInsets.fromLTRB(22, 18, 22, 20 + MediaQuery.viewInsetsOf(context).bottom),
      child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Text(widget.existing == null ? 'Novo desejo' : 'Editar desejo',
            style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800, color: AppTheme.ink)),
        const SizedBox(height: 4),
        const Text('O que precisam? Os convidados reservam e compram onde quiserem.',
            style: TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
        const SizedBox(height: 14),
        TextField(controller: _title, maxLength: 120, decoration: const InputDecoration(labelText: 'O que precisam', hintText: 'Máquina de café')),
        TextField(controller: _note, maxLines: 3, maxLength: 600, decoration: const InputDecoration(labelText: 'Nota (opcional)', hintText: 'Cor, tamanho, modelo…')),
        TextField(
          controller: _link,
          keyboardType: TextInputType.url,
          decoration: const InputDecoration(labelText: 'Link para comprar (opcional)', hintText: 'https://…'),
        ),
        const SizedBox(height: 10),
        Row(children: [
          Expanded(
            child: TextField(
              controller: _price,
              keyboardType: const TextInputType.numberWithOptions(decimal: true),
              decoration: const InputDecoration(labelText: 'Preço aproximado', suffixText: '€'),
            ),
          ),
          const SizedBox(width: 14),
          const Text('Quantidade', style: TextStyle(color: AppTheme.inkMuted)),
          PressScale(child: IconButton(onPressed: _qty > 1 ? () => setState(() => _qty--) : null, icon: const Icon(Hi.minusCircle), tooltip: 'Menos')),
          Text('$_qty', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
          PressScale(child: IconButton(onPressed: _qty < 50 ? () => setState(() => _qty++) : null, icon: const Icon(Hi.plusCircle), tooltip: 'Mais')),
        ]),
        if (_error != null) Padding(padding: const EdgeInsets.only(top: 6), child: Text(_error!, style: const TextStyle(color: Color(0xFFB3261E)))),
        const SizedBox(height: 14),
        PressScale(child: FilledButton(
          onPressed: _saving ? null : _save,
          style: FilledButton.styleFrom(backgroundColor: AppTheme.action, minimumSize: const Size.fromHeight(50), shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)))),
          child: Text(_saving ? 'A guardar…' : 'Guardar'),
        )),
      ]),
    );
  }
}

/// Loja dos parceiros: o organizador escolhe produtos para a lista.
class GiftShopScreen extends StatelessWidget {
  const GiftShopScreen({super.key});

  @override
  Widget build(BuildContext context) => GradientScaffold(
        background: AppBackground.subtle,
        body: SafeArea(top: false, 
          bottom: false,
          child: ScrollingHeader(
 header: [SizedBox(height: MediaQuery.paddingOf(context).top),
            PageHeader(title: 'Loja', centered: true)
 ],
 body: GiftShopView(),
),
        ),
      );
}

/// Pesquisa + grelha de produtos das lojas parceiras (migração 160).
/// Ecrã próprio ([GiftShopScreen]) e separador "Lojas" em Parceiros
/// (pedido 2026-11-07); ocupa o espaço que lhe derem (usar em Expanded).
class GiftShopView extends ConsumerStatefulWidget {
  /// Espaço no fim da grelha (a navbar flutuante tapa o fundo).
  final double bottomPadding;

  /// Atalho para a lista de presentes do evento por cima da grelha.
  final bool showListLink;
  const GiftShopView({super.key, this.bottomPadding = 40, this.showListLink = false});
  @override
  ConsumerState<GiftShopView> createState() => _GiftShopViewState();
}

class _GiftShopViewState extends ConsumerState<GiftShopView> {
  String _query = '';
  final Set<String> _added = {};

  Future<void> _add(ShopProduct p, String eventId) async {
    try {
      await addProductToList(eventId: eventId, productId: p.id);
      if (mounted) setState(() => _added.add(p.id));
      ref.invalidate(giftListProvider(eventId));
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('${p.title} está na lista.')));
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível pôr na lista.')));
      }
    }
  }

  void _showProduct(ShopProduct p, String? eventId, bool added) {
    showIslandSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (sheetContext) => SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(22, 18, 22, 22),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          if (p.photoUrl != null)
            ClipRRect(
              borderRadius: BorderRadius.circular(18),
              child: AspectRatio(aspectRatio: 4 / 3, child: Image.network(p.photoUrl!, fit: BoxFit.cover, cacheWidth: 1100, semanticLabel: p.title, frameBuilder: skeletonImageFrame, errorBuilder: skeletonImageError)),
            ),
          const SizedBox(height: 14),
          Text(p.title, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800, color: AppTheme.ink)),
          Text('${p.partnerName}${p.city != null ? ', ${p.city}' : ''}', style: const TextStyle(fontSize: 13.5, color: AppTheme.inkMuted)),
          const SizedBox(height: 8),
          Text(giftEuros(p.price), style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: AppTheme.ink)),
          if (p.description?.isNotEmpty == true) ...[
            const SizedBox(height: 10),
            Text(p.description!, style: const TextStyle(fontSize: 14, height: 1.45, color: AppTheme.ink)),
          ],
          if (p.deliveryNote?.isNotEmpty == true) ...[
            const SizedBox(height: 8),
            Row(children: [
              const Icon(Hi.truck, size: 18, color: AppTheme.inkMuted),
              const SizedBox(width: 6),
              Expanded(child: Text(p.deliveryNote!, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted))),
            ]),
          ],
          const SizedBox(height: 16),
          PressScale(child: FilledButton.icon(
            onPressed: eventId == null || added || !p.inStock
                ? null
                : () async {
                    Navigator.of(sheetContext).pop();
                    await _add(p, eventId);
                  },
            icon: Icon(added ? Hi.check : Hi.plus),
            label: Text(added ? 'Já está na vossa lista' : (p.inStock ? 'Pôr na lista de presentes' : 'Esgotado')),
            style: FilledButton.styleFrom(backgroundColor: AppTheme.action, minimumSize: const Size.fromHeight(50), shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)))),
          )),
          const SizedBox(height: 6),
          const Text(
            'Os convidados pagam na app e a loja envia para a vossa morada.',
            textAlign: TextAlign.center,
            style: TextStyle(fontSize: 12.5, color: AppTheme.inkMuted),
          ),
        ]),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final eventId = ref.watch(eventControllerProvider.select((s) => s.event?.id));
    final products = ref.watch(shopProductsProvider(_query));
    final list = eventId == null ? null : ref.watch(giftListProvider(eventId)).value;
    final inList = {
      ..._added,
      for (final i in list ?? const <GiftItem>[]) if (i.productId != null) i.productId!,
    };
    // Igual à aba Empresas (pedido 2026-11-08): pesquisa em pílula com um
    // botão redondo ao lado (a vossa lista), "Em destaque", "N produtos" e
    // cartões em lista com foto à esquerda.
    final pill = OutlineInputBorder(borderRadius: BorderRadius.circular(AppRadius.pill), borderSide: const BorderSide(color: AppTheme.ink, width: 1.5));
    return Column(children: [
      Padding(
        padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
        child: Row(children: [
          Expanded(
            child: Container(
              decoration: softCard(radius: AppRadius.pill),
              child: TextField(
                decoration: InputDecoration(
                  hintText: 'Cerâmica, mantas, vinho…',
                  prefixIcon: const Icon(Hi.magnifyingGlass, size: 20),
                  filled: true,
                  fillColor: Colors.white,
                  border: pill,
                  enabledBorder: pill,
                  focusedBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(AppRadius.pill),
                    borderSide: BorderSide(color: AppTheme.accentOliveDark),
                  ),
                  contentPadding: const EdgeInsets.symmetric(vertical: 12),
                ),
                textInputAction: TextInputAction.search,
                onSubmitted: (v) => setState(() => _query = v.trim()),
              ),
            ),
          ),
          if (widget.showListLink && eventId != null) ...[
            const SizedBox(width: 10),
            Tooltip(
              message: 'A vossa lista de presentes',
              child: SnappyTap(
                onTap: () => context.push('/gift-list'),
                child: Container(
                  width: 48,
                  height: 48,
                  alignment: Alignment.center,
                  decoration: softCard(radius: 999),
                  child: Badge(
                    isLabelVisible: (list?.length ?? 0) > 0,
                    backgroundColor: AppTheme.accentOliveDark,
                    label: Text('${list?.length ?? 0}'),
                    child: const Icon(Hi.clipboardDocumentList, size: 20, color: AppTheme.ink),
                  ),
                ),
              ),
            ),
          ],
        ]),
      ),
      Expanded(
        child: products.when(
          loading: () => const SkeletonList(),
          error: (e, s) => const _Info('Não foi possível carregar a loja.'),
          data: (items) => items.isEmpty
              ? const _Info('Ainda não há produtos. Os parceiros juntam-nos na sua Loja.')
              : ListView(
                  padding: EdgeInsets.fromLTRB(0, 12, 0, widget.bottomPadding),
                  children: [
                    if (_query.isEmpty && featured(items).isNotEmpty) ...[
                      Padding(
                        padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 4, AppTheme.screenMargin, 12),
                        child: Text('Em destaque',
                            style: AppTypography.displaySerif(fontSize: 22, fontWeight: FontWeight.w800, color: AppTheme.ink)),
                      ),
                      SnapCarousel(
                        height: FeaturedOverlayCard.height,
                        itemCount: featured(items).length,
                        itemBuilder: (context, i) {
                          final p = featured(items)[i];
                          return _FeaturedProductCard(
                            product: p,
                            added: inList.contains(p.id),
                            onTap: () => _showProduct(p, eventId, inList.contains(p.id)),
                          );
                        },
                      ),
                      const SizedBox(height: 14),
                    ],
                    Padding(
                      padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 4, AppTheme.screenMargin, 12),
                      child: Text('${items.length} ${items.length == 1 ? 'produto' : 'produtos'}',
                          style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                    ),
                    for (final p in items)
                      Padding(
                        padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 0, AppTheme.screenMargin, 12),
                        child: _ProductRow(
                          product: p,
                          added: inList.contains(p.id),
                          canAdd: eventId != null && p.inStock,
                          onTap: () => _showProduct(p, eventId, inList.contains(p.id)),
                          onAdd: () => _add(p, eventId!),
                        ),
                      ),
                  ],
                ),
        ),
      ),
    ]);
  }

  /// "Em destaque" (como nas empresas, 2026-11-07): lojas Premium
  /// primeiro, depois produtos com foto; só o que há em stock, até 6.
  List<ShopProduct> featured(List<ShopProduct> all) {
    final pro = ref.watch(proPartnerIdsProvider).value ?? const <String>{};
    int score(ShopProduct p) => (pro.contains(p.partnerId) ? 2 : 0) + (p.photoUrl != null ? 1 : 0);
    final list = all.where((p) => p.inStock).toList()..sort((a, b) => score(b).compareTo(score(a)));
    return list.length < 3 ? const [] : list.take(6).toList();
  }
}

/// Produto em lista, com o mesmo cartão dos parceiros (foto à esquerda,
/// nome, loja, preço a verde e um botão redondo à direita).
class _ProductRow extends StatelessWidget {
  final ShopProduct product;
  final bool added;
  final bool canAdd;
  final VoidCallback onTap;
  final VoidCallback onAdd;
  const _ProductRow({required this.product, required this.added, required this.canAdd, required this.onTap, required this.onAdd});

  @override
  Widget build(BuildContext context) {
    final p = product;
    return SnappyTap(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(10),
        decoration: softCard(radius: 22),
        child: Row(children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(16),
            child: SizedBox(
              width: 76,
              height: 76,
              child: p.photoUrl == null
                  ? Container(color: AppTheme.accentTint, child: Icon(Hi.gift, color: _green))
                  : Image.network(p.photoUrl!, fit: BoxFit.cover, cacheWidth: 700, semanticLabel: p.title, errorBuilder: (_, e, s) => Container(color: AppTheme.accentTint), frameBuilder: skeletonImageFrame),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(p.title, maxLines: 1, overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 15, color: AppTheme.ink)),
              const SizedBox(height: 2),
              Text('${p.partnerName}${p.city != null ? ', ${p.city}' : ''}', maxLines: 1, overflow: TextOverflow.ellipsis,
                  style: const TextStyle(color: AppTheme.inkMuted, fontSize: 12)),
              const SizedBox(height: 6),
              Text(p.inStock ? giftEuros(p.price) : 'Esgotado',
                  style: TextStyle(color: AppTheme.accentOliveDark, fontWeight: FontWeight.w700, fontSize: 13)),
            ]),
          ),
          const SizedBox(width: 8),
          Tooltip(
            message: added ? 'Na vossa lista' : 'Pôr na lista',
            child: SnappyTap(
              onTap: added || !canAdd ? null : onAdd,
              child: Container(
                width: 38,
                height: 38,
                decoration: BoxDecoration(
                  color: added ? AppTheme.accentOliveDark : Colors.white,
                  shape: BoxShape.circle,
                  boxShadow: const [BoxShadow(color: Color(0x0F171713), blurRadius: 18, offset: Offset(0, 6))],
                ),
                child: Icon(added ? Hi.check : Hi.plus,
                    size: 19, color: added ? Colors.white : (canAdd ? AppTheme.accentOliveDark : AppTheme.inkMuted)),
              ),
            ),
          ),
        ]),
      ),
    );
  }
}

/// Cartão do carrossel "Em destaque" da Loja — o mesmo cartão grande
/// do destaque das empresas em Parceiros.
class _FeaturedProductCard extends StatelessWidget {
  final ShopProduct product;
  final bool added;
  final VoidCallback onTap;
  const _FeaturedProductCard({required this.product, required this.added, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final p = product;
    return FeaturedOverlayCard(
      onTap: onTap,
      image: p.photoUrl == null
          ? Container(color: AppTheme.accentTint, child: Icon(Hi.gift, size: 40, color: _green))
          : Image.network(p.photoUrl!, fit: BoxFit.cover, cacheWidth: 700, semanticLabel: p.title, errorBuilder: (_, e, s) => Container(color: AppTheme.accentTint), frameBuilder: skeletonImageFrame),
      badge: added
          ? Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
              decoration: BoxDecoration(color: _green, borderRadius: BorderRadius.circular(999)),
              child: const Text('Na lista', style: TextStyle(fontSize: 11.5, fontWeight: FontWeight.w700, color: Colors.white)),
            )
          : null,
      title: p.title,
      subtitle: [p.partnerName, if (p.city?.isNotEmpty == true) p.city!].join(', '),
      chips: [
        if (p.deliveryNote?.isNotEmpty == true) p.deliveryNote!,
        if (p.stock != null && p.stock! > 0 && p.stock! <= 5) 'Últimas ${p.stock}',
      ],
      price: ('PREÇO', giftEuros(p.price)),
    );
  }
}

// =====================================================================
// Convidado
// =====================================================================

/// A lista no ecrã Presentes do convidado.
class GuestGiftListSection extends ConsumerWidget {
  final String eventId;
  const GuestGiftListSection({super.key, required this.eventId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final items = ref.watch(giftListProvider(eventId)).value;
    if (items == null || items.isEmpty) return const SizedBox.shrink();
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      const Text('Lista de presentes', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800, color: AppTheme.ink)),
      const SizedBox(height: 8),
      for (final i in items) ...[
        _GuestItemCard(item: i, eventId: eventId),
        const SizedBox(height: 10),
      ],
      const SizedBox(height: 4),
    ]);
  }
}

class _GuestItemCard extends ConsumerWidget {
  final GiftItem item;
  final String eventId;
  const _GuestItemCard({required this.item, required this.eventId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final i = item;
    final canOffer = !i.complete && i.available;
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: _card(),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          i.isProduct
              ? _photo(i.photoUrl, size: 64)
              : Container(
                  width: 64,
                  height: 64,
                  decoration: BoxDecoration(color: const Color(0xFFF4EBD9), borderRadius: BorderRadius.circular(12)),
                  child: const Icon(Hi.documentText, color: Color(0xFF8A6A2F)),
                ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(i.title, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              Text(
                [
                  if (i.isProduct) i.partnerName ?? 'Loja',
                  if (i.price != null && i.price! > 0) (i.isProduct ? giftEuros(i.price!) : 'cerca de ${giftEuros(i.price!)}'),
                ].join(', '),
                style: const TextStyle(fontSize: 12.5, color: AppTheme.inkMuted),
              ),
              if (i.note?.isNotEmpty == true) ...[
                const SizedBox(height: 4),
                Text(i.note!, style: const TextStyle(fontSize: 13, height: 1.35, color: AppTheme.ink)),
              ],
              const SizedBox(height: 4),
              Text(
                i.mine > 0 ? 'Tu ofereces este presente' : _progress(i),
                style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w700, color: i.mine > 0 || i.complete ? _green : AppTheme.inkMuted),
              ),
            ]),
          ),
        ]),
        const SizedBox(height: 10),
        Wrap(spacing: 8, runSpacing: 8, alignment: WrapAlignment.end, children: [
          if (!i.isProduct && i.linkUrl != null)
            PressScale(child: OutlinedButton.icon(
              onPressed: () => launchUrl(Uri.parse(i.linkUrl!), mode: LaunchMode.externalApplication),
              icon: const Icon(Hi.arrowTopRightOnSquare, size: 18),
              label: const Text('Ver na loja'),
              style: OutlinedButton.styleFrom(foregroundColor: AppTheme.ink, shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)))),
            )),
          if (!i.isProduct && i.myClaimId != null)
            PressScale(child: TextButton(
              onPressed: () async {
                try {
                  await unclaimGift(i.myClaimId!);
                } catch (_) {}
                ref.invalidate(giftListProvider(eventId));
              },
              child: const Text('Já não vou oferecer'),
            )),
          if (canOffer)
            PressScale(child: FilledButton(
              onPressed: () => showIslandSheet<void>(
                context: context,
                isScrollControlled: true,
                builder: (_) => _OfferSheet(item: i, eventId: eventId),
              ),
              style: FilledButton.styleFrom(backgroundColor: AppTheme.action, shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)))),
              child: Text(i.isProduct ? 'Oferecer, ${giftEuros(i.price ?? 0)}' : 'Vou oferecer'),
            )),
        ]),
      ]),
    );
  }
}

class _OfferSheet extends ConsumerStatefulWidget {
  final GiftItem item;
  final String eventId;
  const _OfferSheet({required this.item, required this.eventId});
  @override
  ConsumerState<_OfferSheet> createState() => _OfferSheetState();
}

class _OfferSheetState extends ConsumerState<_OfferSheet> {
  final _message = TextEditingController();
  int _qty = 1;
  bool _busy = false;
  String? _error;

  @override
  void dispose() {
    _message.dispose();
    super.dispose();
  }

  Future<void> _go() async {
    final i = widget.item;
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      if (i.isProduct) {
        // Pagamento dentro da app (2026-11-09: nunca com link).
        final qty = _qty;
        final message = _message.text;
        String? orderId;
        final args = PayArgs(
          paymentId: '',
          partnerName: i.title,
          kind: 'gift',
          amount: (i.price ?? 0) * qty,
          titleOverride: 'Presente',
          cardFee: true,
          create: (m, {phone, paymentMethodId}) async {
            final r = await createGiftIntent(
                itemId: i.id, quantity: qty, method: m, phone: phone, message: message, previousId: orderId, paymentMethodId: paymentMethodId);
            orderId = r.orderId;
            return r.info;
          },
          state: () async => orderId == null ? ('open', null) : await giftPayState(orderId!),
          onPaid: (ctx) => ctx.pushReplacement('/presente/$orderId'),
          errorText: (c) => const {'method_unavailable', 'invalid_phone', 'declined', 'processing', 'not_configured'}.contains(c)
              ? payErrorMessage(c)
              : GiftError(c).message,
        );
        if (!mounted) return;
        final router = GoRouter.of(context);
        Navigator.of(context).pop();
        router.push('/pay', extra: args);
      } else {
        await claimGift(i.id, quantity: _qty, message: _message.text);
        ref.invalidate(giftListProvider(widget.eventId));
        if (!mounted) return;
        Navigator.of(context).pop();
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(i.linkUrl != null ? 'Reservado. Agora é só comprar na loja.' : 'Reservado. Os anfitriões já sabem.')),
        );
      }
    } on GiftError catch (e) {
      if (mounted) setState(() => _error = e.message);
    } catch (_) {
      if (mounted) setState(() => _error = const GiftError('unknown').message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final i = widget.item;
    final max = i.left.clamp(1, 20);
    return SingleChildScrollView(
      padding: EdgeInsets.fromLTRB(22, 18, 22, 20 + MediaQuery.viewInsetsOf(context).bottom),
      child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Text(i.title, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800, color: AppTheme.ink)),
        const SizedBox(height: 4),
        Text(
          i.isProduct
              ? 'Pagas na app; ${i.partnerName ?? 'a loja'} envia o presente para os anfitriões.${i.deliveryNote != null ? ' ${i.deliveryNote}' : ''}'
              : 'Reservas para mais ninguém oferecer o mesmo, e compras onde quiseres.',
          style: const TextStyle(fontSize: 13.5, height: 1.4, color: AppTheme.inkMuted),
        ),
        if (max > 1) ...[
          const SizedBox(height: 10),
          Row(children: [
            const Expanded(child: Text('Quantidade', style: TextStyle(fontWeight: FontWeight.w700, color: AppTheme.ink))),
            PressScale(child: IconButton(onPressed: _qty > 1 ? () => setState(() => _qty--) : null, icon: const Icon(Hi.minusCircle), tooltip: 'Menos')),
            Text('$_qty', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
            PressScale(child: IconButton(onPressed: _qty < max ? () => setState(() => _qty++) : null, icon: const Icon(Hi.plusCircle), tooltip: 'Mais')),
          ]),
        ],
        const SizedBox(height: 8),
        TextField(
          controller: _message,
          maxLines: 3,
          maxLength: 600,
          decoration: const InputDecoration(labelText: 'Mensagem para os anfitriões (opcional)', hintText: 'Muitas felicidades!'),
        ),
        if (_error != null) Text(_error!, style: const TextStyle(color: Color(0xFFB3261E), fontSize: 13)),
        const SizedBox(height: 12),
        PressScale(child: FilledButton(
          onPressed: _busy ? null : _go,
          style: FilledButton.styleFrom(backgroundColor: AppTheme.action, minimumSize: const Size.fromHeight(50), shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)))),
          child: _busy
              ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
              : Text(i.isProduct ? 'Pagar ${giftEuros((i.price ?? 0) * _qty)}' : 'Reservar'),
        )),
      ]),
    );
  }
}

/// Volta da Stripe depois de pagar um presente da loja.
class GiftReturnScreen extends ConsumerStatefulWidget {
  final String orderId;
  const GiftReturnScreen({super.key, required this.orderId});
  @override
  ConsumerState<GiftReturnScreen> createState() => _GiftReturnScreenState();
}

class _GiftReturnScreenState extends ConsumerState<GiftReturnScreen> {
  String _status = 'checking';
  String? _eventId;

  @override
  void initState() {
    super.initState();
    _check();
  }

  Future<void> _check() async {
    for (var n = 0; n < 6; n++) {
      try {
        final r = await syncGiftOrder(widget.orderId);
        _eventId = r.eventId;
        if (r.status == 'paid') {
          if (r.eventId != null) ref.invalidate(giftListProvider(r.eventId!));
          if (mounted) setState(() => _status = 'paid');
          return;
        }
      } catch (_) {}
      await Future<void>.delayed(const Duration(seconds: 2));
    }
    if (mounted) setState(() => _status = 'open');
  }

  @override
  Widget build(BuildContext context) {
    final paid = _status == 'paid';
    return GradientScaffold(
      background: AppBackground.subtle,
      body: SafeArea(
        child: Center(
          child: Padding(
            padding: const EdgeInsets.all(28),
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              if (_status == 'checking')
                const CircularProgressIndicator()
              else
                Icon(paid ? Hi.gift : Hi.clock, size: 72, color: paid ? _green : AppTheme.inkMuted),
              const SizedBox(height: 16),
              Text(
                _status == 'checking' ? 'A confirmar o pagamento…' : (paid ? 'Presente oferecido!' : 'Pagamento por confirmar'),
                textAlign: TextAlign.center,
                style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w700, color: AppTheme.ink),
              ),
              const SizedBox(height: 8),
              Text(
                paid
                    ? 'Os anfitriões já sabem. A loja envia o presente para a morada deles.'
                    : (_status == 'checking' ? '' : 'Se pagaste, a confirmação chega em breve.'),
                textAlign: TextAlign.center,
                style: const TextStyle(fontSize: 15, height: 1.4, color: AppTheme.inkMuted),
              ),
              const SizedBox(height: 24),
              if (_status != 'checking')
                PressScale(child: FilledButton(
                  onPressed: () => context.go(_eventId != null ? '/guest-gifts/$_eventId' : '/guest-gifts'),
                  style: FilledButton.styleFrom(backgroundColor: AppTheme.action, shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)))),
                  child: const Text('Voltar aos presentes'),
                )),
            ]),
          ),
        ),
      ),
    );
  }
}

/// IBAN do envelope (em dinheiro ou por transferência), em `events.gift_iban`.
Future<void> editGiftIban(BuildContext context, WidgetRef ref, String eventId, String? current) async {
  final controller = TextEditingController(text: current ?? '');
  final v = await showIslandDialog<String>(
    context: context,
    builder: (d) => IslandAlert(
      title: const Text('IBAN para o envelope'),
      content: TextField(
        controller: controller,
        autofocus: true,
        textCapitalization: TextCapitalization.characters,
        decoration: const InputDecoration(hintText: 'PT50 …'),
      ),
      actions: [
        PressScale(child: TextButton(onPressed: () => Navigator.of(d).pop(), child: const Text('Cancelar'))),
        PressScale(child: FilledButton(onPressed: () => Navigator.of(d).pop(controller.text.trim()), child: const Text('Guardar'))),
      ],
    ),
  );
  if (v == null) return;
  try {
    await supabase.from('events').update({'gift_iban': v.isEmpty ? null : v}).eq('id', eventId);
    ref.invalidate(_giftIbanProvider(eventId));
  } catch (_) {
    if (context.mounted) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível guardar o IBAN.')));
    }
  }
}

// =====================================================================
// Aba «Presentes» do painel do organizador (pedido do Rafael, 2026-12-14,
// mockup «Presentes passa a aba»): os números, «Receber» (envelope com o
// IBAN e a morada), os envelopes, a lista e quem ofereceu.
// =====================================================================

class OrganizerGiftsTab extends ConsumerWidget {
  final String eventId;
  const OrganizerGiftsTab({super.key, required this.eventId});

  static Widget _num(String label, String value, String sub) => Expanded(
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 12),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(label, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, letterSpacing: 2, color: AppTheme.inkMuted)),
            Text(value, style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w700, color: AppTheme.ink, fontFeatures: [FontFeature.tabularFigures()])),
            Text(sub, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          ]),
        ),
      );

  static Widget _lines(List<Widget> rows) => Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        for (final (i, r) in rows.indexed) ...[
          if (i > 0) const Divider(height: 1, thickness: 1, color: AppTheme.line),
          r,
        ],
      ]);

  static Widget _row({required Widget lead, required String title, String? sub, Widget? trailing, VoidCallback? onTap}) => SnappyTap(
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 11),
          child: Row(children: [
            lead,
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                Text(title, maxLines: 1, overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                if (sub != null && sub.isNotEmpty)
                  Text(sub, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              ]),
            ),
            if (trailing != null) ...[const SizedBox(width: 8), trailing],
          ]),
        ),
      );

  static Widget _circle(IconData icon) => Container(
        width: 44,
        height: 44,
        decoration: const BoxDecoration(color: AppTheme.inset, shape: BoxShape.circle),
        alignment: Alignment.center,
        child: Icon(icon, size: 20, color: const Color(0xFF3A3733)),
      );

  static const _chev = Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted);

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final items = ref.watch(giftListProvider(eventId)).value ?? const <GiftItem>[];
    final givers = ref.watch(giftGiversProvider(eventId)).value ?? const <GiftGiver>[];
    final envelopes = ref.watch(eventEnvelopesProvider(eventId)).value ?? const <GiftEnvelope>[];
    final iban = ref.watch(_giftIbanProvider(eventId)).value?.replaceAll(' ', '');
    final given = items.where((i) => i.taken >= i.wanted && i.wanted > 0).length;
    final envTotal = envelopes.fold<double>(0, (a, e) => a + e.amount);
    // Mockup «Presentes passa a aba» (2026-12-14): «OFERECIDO» em euros
    // (envelopes e o que já foi oferecido da lista) de quanto vale a lista, e
    // «PRESENTES» quantos foram oferecidos.
    final listValue = items.fold<double>(0, (a, i) => a + (i.price ?? 0) * i.wanted);
    final offered = envTotal + items.fold<double>(0, (a, i) => a + (i.price ?? 0) * i.taken.clamp(0, i.wanted));
    final presents = given + envelopes.length;
    void newWish() => showWishSheet(context, ref, eventId: eventId);

    Widget itemRow(GiftItem i) {
      final (pill, tone) = i.complete
          ? ('Oferecido', SoftTone.green)
          : i.wanted > 1 && i.taken > 0
              ? ('${i.taken} de ${i.wanted}', SoftTone.info)
              : ('Por oferecer', SoftTone.pending);
      return _row(
        lead: SizedBox(
          width: 52,
          height: 52,
          child: i.photoUrl == null
              ? Container(color: AppTheme.inset, alignment: Alignment.center, child: Icon(i.isProduct ? Hi.gift : Hi.documentText, size: 22, color: const Color(0xFF3A3733)))
              : Image.network(i.photoUrl!, fit: BoxFit.cover, cacheWidth: 156,
                  errorBuilder: (_, e, s) => Container(color: AppTheme.inset), frameBuilder: skeletonImageFrame),
        ),
        title: i.title,
        sub: [
          if (i.isProduct) i.partnerName ?? 'Loja' else 'Desejo',
          if (i.price != null && i.price! > 0) (i.isProduct ? giftEuros(i.price!) : '~${giftEuros(i.price!)}'),
        ].join(', '),
        trailing: SoftPill(pill, tone),
        onTap: () => _itemOptions(context, ref, eventId, i),
      );
    }

    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      const SizedBox(height: 4),
      Row(children: [
        _num('OFERECIDO', envelopeEuros(offered), listValue > 0 ? 'de ${envelopeEuros(listValue)} na lista' : 'ainda nada'),
        const SizedBox(width: 16),
        _num('PRESENTES', items.isEmpty ? '$presents' : '$presents de ${items.length + envelopes.length}',
            '$given da lista, ${envelopes.length} ${envelopes.length == 1 ? 'envelope' : 'envelopes'}'),
      ]),
      SectionFrame(title: 'Receber', children: [
        _lines([
          _row(
            lead: _circle(Hi.envelope),
            title: 'Envelope',
            sub: 'Dinheiro ou transferência',
            trailing: iban == null || iban.isEmpty ? const SoftPill('Falta o IBAN', SoftTone.pending) : const SoftPill('Ligado', SoftTone.green),
            onTap: () => context.push('/envelopes'),
          ),
          _row(
            lead: _circle(Hi.buildingLibrary),
            title: 'IBAN',
            sub: iban == null || iban.isEmpty ? 'Por pôr' : 'Terminado em ${iban.substring(iban.length < 4 ? 0 : iban.length - 4)}',
            trailing: _chev,
            onTap: () => editGiftIban(context, ref, eventId, iban),
          ),
        ]),
        if (items.any((i) => i.isProduct)) ...[
          const SizedBox(height: 8),
          _DeliveryAddressCard(eventId: eventId),
        ],
      ]),
      if (envelopes.isNotEmpty)
        SectionFrame(title: 'Envelopes (${envelopes.length})', children: [
          _lines([
            for (final e in envelopes.take(5))
              _row(
                lead: V2Avatar(e.guestName, size: 44),
                title: e.guestName,
                sub: '${e.received ? 'Chegou' : 'Por chegar'}, ${e.createdAt.day} ${const ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'][e.createdAt.month - 1]}',
                trailing: Text(envelopeEuros(e.amount), style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                onTap: () => context.push('/envelopes'),
              ),
          ]),
          if (envelopes.length > 5) ...[
            const SizedBox(height: 12),
            FrameButton44('Ver todos (${envelopes.length})', outlined: true, onTap: () => context.push('/envelopes')),
          ],
        ]),
      SectionFrame(title: items.isEmpty ? 'Lista' : 'Lista (${items.length})', children: [
        if (items.isEmpty)
          TabEmptyState(
            title: 'Ainda sem presentes',
            text: 'Junta o que precisam ou escolhe da loja.',
            action: FrameButton44('Adicionar presente', onTap: newWish),
          )
        else ...[
          _lines([for (final i in items.take(5)) itemRow(i)]),
          const SizedBox(height: 14),
          Row(children: [
            Expanded(child: FrameButton44('Ver a lista toda', outlined: true, onTap: () => context.push('/gift-list'))),
            const SizedBox(width: 10),
            Expanded(child: FrameButton44('Adicionar presente', onTap: newWish)),
          ]),
        ],
      ]),
      if (givers.isNotEmpty)
        SectionFrame(title: 'Quem ofereceu (${givers.length})', children: [
          _lines([
            for (final g in givers)
              _row(
                lead: V2Avatar(g.name, size: 44),
                title: g.name,
                sub: [
                  '${g.title}${g.quantity > 1 ? ' × ${g.quantity}' : ''}',
                  g.kind == 'product' ? 'pago na loja' : 'compra fora da app',
                ].join(', '),
              ),
          ]),
        ]),
      const SizedBox(height: 120),
    ]);
  }

  /// Tocar num presente: editar (só desejos) ou tirar da lista.
  static Future<void> _itemOptions(BuildContext context, WidgetRef ref, String eventId, GiftItem i) async {
    final v = await showIslandSheet<String>(
      context: context,
      builder: (ctx) => Padding(
        padding: const EdgeInsets.fromLTRB(20, 20, 20, 24),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Text(i.title, maxLines: 1, overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          Text(_progress(i), style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          const SizedBox(height: 8),
          _lines([
            if (!i.isProduct)
              _row(lead: _circle(Hi.pencilSquare), title: 'Editar', trailing: _chev, onTap: () => Navigator.of(ctx).pop('edit')),
            _row(lead: _circle(Hi.trash), title: 'Tirar da lista', trailing: _chev, onTap: () => Navigator.of(ctx).pop('remove')),
          ]),
        ]),
      ),
    );
    if (!context.mounted || v == null) return;
    if (v == 'edit') {
      await showWishSheet(context, ref, eventId: eventId, existing: i);
    } else if (v == 'remove') {
      try {
        await removeGiftItem(i.id);
      } catch (_) {
        if (context.mounted) {
          ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível tirar da lista.')));
        }
      }
      ref.invalidate(giftListProvider(eventId));
    }
  }
}
