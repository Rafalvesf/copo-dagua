import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:flutter/material.dart';
import 'package:copo_dagua_app/shared/widgets/scrolling_header.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:supabase_flutter/supabase_flutter.dart' show PostgrestException;

import '../../../core/home/home_providers.dart';
import '../../../core/bookings/hire_privacy.dart';
import '../../../core/chat/chat_helpers.dart' show PartnerUnavailableException, getOrCreateConversation;
import '../../../core/supabase/supabase_config.dart';
import '../../payments/booking_extras_sheet.dart';
import '../widgets/reject_proposal.dart';
import '../../../core/payments/payments.dart' show PayArgs, payDay;
import '../../../core/models/models.dart';
import '../../../core/reviews/review_providers.dart';
import '../../../core/event/event_controller.dart';
import '../../guest_offers/widgets/organizer_guest_offers.dart';
import '../../../core/tasks/task_engine_controller.dart';
import '../../../core/theme/app_theme.dart';
import '../../../features/partner_bookings/booking_style.dart';
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/page_header.dart';
import '../../../shared/widgets/page_kit.dart';
import '../../../shared/widgets/section_frame.dart';
import '../../../shared/widgets/alert_outline.dart';
import '../../../shared/widgets/v2_kit.dart' show V2Avatar;
import '../../../shared/text_case.dart';
import '../../../shared/widgets/green_hero.dart';
import '../../../shared/widgets/sticker_icon.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/feedback.dart';
import '../../../shared/money.dart';
import '../../../shared/widgets/island_sheet.dart';
import '../../../core/partners/partner_providers.dart';
import '../../partners/screens/partner_detail_screen.dart';
import '../widgets/service_preferences_frame.dart';
import '../../../shared/widgets/event_pills.dart';
import '../../../shared/widgets/line_tabs.dart';
import '../../../core/events/tickets.dart' show BoughtTicket, myBoughtTicketsProvider;
import 'package:copo_dagua_app/shared/widgets/skeleton.dart';
import '../../../shared/widgets/cancel_booking_sheet.dart';
import 'package:copo_dagua_app/shared/widgets/press_scale.dart';

/// Reservas do lado do casal — lê `coupleBookingsProvider`
/// (`core/home/home_providers.dart`), mesmos dados mock que alimentam
/// `_BookingsSection` no dashboard (`home_feed_screen.dart`); este ecrã é
/// a versão completa, com todas as reservas em vez de só um resumo.
/// Ver `mobile-app/bookings/README.md` — sem motor real ligado ainda.
class CoupleBookingsScreen extends ConsumerStatefulWidget {
  /// Abre diretamente no separador "Convidados" (alojamento e transporte).
  final bool guestsTab;
  const CoupleBookingsScreen({super.key, this.guestsTab = false});

  @override
  ConsumerState<CoupleBookingsScreen> createState() => _CoupleBookingsScreenState();
}

class _CoupleBookingsScreenState extends ConsumerState<CoupleBookingsScreen> {
  /// Abas (pedido 2026-12-07, «carrinho de compras»): Por pagar · A caminho
  /// · Confirmadas · Canceladas · Convidados.
  late int _tab = widget.guestsTab ? 4 : 0;

  /// Barra de eventos (pedido 2026-11-23): começa no evento aberto;
  /// [_all] = «Todos»; [_picked] = outro evento escolhido na barra.
  bool _all = false;
  String? _picked;

  /// O pagamento escolhido em «Por pagar»: desce para «A PAGAR» com o
  /// resumo; os outros ficam em cima, em caixas (pedido 2026-12-07).
  String? _paying;
  bool _busy = false;

  Future<void> _pay(_PayItem it) async {
    if (_busy) return;
    setState(() => _busy = true);
    try {
      await payBookingFlow(context, ref, paymentId: it.paymentId, bookingId: it.booking.id, partnerName: it.booking.partnerName);
    } finally {
      if (mounted) setState(() => _busy = false);
      ref.invalidate(coupleBookingsProvider);
      ref.read(taskEngineControllerProvider.notifier).recompute();
    }
  }

  @override
  Widget build(BuildContext context) {
    final eventId = ref.watch(eventControllerProvider.select((s) => s.event?.id));
    final events = ref.watch(eventControllerProvider.select((s) => s.events));
    final selected = _all ? null : (events.any((e) => e.id == _picked) ? _picked : eventId);
    final bookingsAsync = ref.watch(coupleBookingsProvider);
    final proposals = ref.watch(pendingProposalsProvider).value ?? const <ReceivedProposal>[];
    // Para que evento é cada parceiro (pedido 2026-11-22), só com mais de um.
    final names = {for (final w in events) w.id: capFirst(w.displayNames)};
    final ev = selected;
    String? nameOf(String id) => names[id];

    final bookings = [
      for (final b in bookingsAsync.value ?? const <CoupleBooking>[])
        if (ev == null || b.eventId == ev) b,
    ];
    final shownProposals = [for (final p in proposals) if (ev == null || p.eventId == ev) p];
    final pay = _payItems(bookings);
    final payIds = {for (final p in pay) p.booking.id};
    final coming = [
      for (final b in bookings)
        if (!payIds.contains(b.id) &&
            (b.status == BookingStatus.novo || b.status == BookingStatus.emAnalise || b.status == BookingStatus.aceite))
          b,
    ];
    final confirmed = [
      for (final b in bookings)
        if (!payIds.contains(b.id) && (b.status == BookingStatus.confirmado || b.status == BookingStatus.concluido)) b,
    ];
    final cancelled = [for (final b in bookings) if (b.status == BookingStatus.recusado) b];
    final current = pay.where((p) => p.paymentId == _paying).firstOrNull;
    // Bilhetes que comprei no Explorar (pedido 2026-12-07).
    final tickets = ref.watch(myBoughtTicketsProvider).value ?? const <BoughtTicket>[];
    final paidTickets = [for (final t in tickets) if (t.status == 'paid') t];
    final refunded = [for (final t in tickets) if (t.status == 'refunded') t];
    final showBar = _tab == 0 && bookingsAsync.hasValue && pay.isNotEmpty;

    return GradientScaffold(
      background: AppBackground.feed,
      body: SafeArea(
        bottom: false,
        child: ScrollBackView(builder: (context, scroll) {
          final top = <Widget>[
            Padding(
              padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 12, AppTheme.screenMargin, 0),
              child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                // Mockup «Por pagar» (2026-12-07): voltar à esquerda e o
                // seletor «Todos os eventos ▾» à direita.
                KitHeader(actions: [
                  if (_tab != 4 && events.length > 1)
                    _EventPicker(
                      events: [for (final e in events) (e.id, capFirst(e.displayNames))],
                      selected: selected,
                      onSelect: (id) => setState(() {
                        _all = id == null;
                        _picked = id;
                        _paying = null;
                      }),
                    ),
                ]),
                KitTitle('Reservas'),
              ]),
            ),
            LineTabs(
              tabs: [
                LineTab('Por pagar', count: pay.length),
                LineTab('A caminho', count: coming.length + shownProposals.length),
                LineTab('Confirmadas', count: confirmed.length + paidTickets.length),
                LineTab('Canceladas', count: cancelled.length + refunded.length),
                const LineTab('Convidados'),
              ],
              selected: _tab,
              onSelect: (i) => setState(() {
                _tab = i;
                _paying = null;
              }),
            ),
          ];
          if (_tab == 4) {
            return ScrollingHeader(
              header: top,
              body: eventId == null ? const SizedBox.shrink() : OrganizerGuestOffers(eventId: eventId),
            );
          }
          // Sempre uma ListView (a carregar, erro, vazio e com dados): trocar
          // de tipo de lista ligava duas listas ao mesmo controlador.
          Widget list(List<Widget> body) => ListView(
                controller: scroll,
                padding: EdgeInsets.only(bottom: showBar ? 190 : 140),
                children: [
                  ...top,
                  Padding(
                    padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 4, AppTheme.screenMargin, 0),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: body),
                  ),
                ],
              );
          Widget empty(String title, String text) => Padding(
                padding: const EdgeInsets.only(top: 40),
                child: FrameEmpty(
                  title: title,
                  text: text,
                  actions: [FrameButton44('Ver parceiros', outlined: true, onTap: () => context.push('/partners'))],
                ),
              );

          final Widget page = bookingsAsync.when(
            loading: () => list(const [Padding(padding: EdgeInsets.only(top: 40), child: SkeletonList())]),
            error: (err, st) => list([
              Padding(
                padding: const EdgeInsets.only(top: 40),
                child: AsyncErrorView(onRetry: () => ref.invalidate(coupleBookingsProvider)),
              ),
            ]),
            data: (_) => switch (_tab) {
              // Por pagar: como um carrinho. Tocar em «Pagar» desce a reserva
              // para «A PAGAR» com o resumo; as outras ficam em cima, em caixas.
              0 => list(pay.isEmpty
                  ? [empty('Nada por pagar', 'Quando houver um sinal ou um pagamento para fazer, aparece aqui.')]
                  : [
                      // Mockup «Por pagar»: linha fina entre parceiros; com uma
                      // escolhida, as outras ficam em caixas com a linha fina.
                      for (final (i, it) in [for (final p in pay) if (p != current) p].indexed)
                        Container(
                          margin: EdgeInsets.only(top: current == null || i == 0 ? 0 : 10),
                          padding: EdgeInsets.symmetric(horizontal: current == null ? 0 : 14),
                          decoration: current != null
                              ? BoxDecoration(border: Border.all(color: AppTheme.line))
                              : i == 0
                                  ? null
                                  : const BoxDecoration(border: Border(top: BorderSide(color: AppTheme.line))),
                          child: _PayRow(item: it, eventName: nameOf(it.booking.eventId), onPay: () => setState(() => _paying = it.paymentId)),
                        ),
                      if (current != null) ...[
                        Container(height: 2, color: AppTheme.sectionLine, margin: const EdgeInsets.only(top: 18, bottom: 16)),
                        const BigTitle('A pagar'),
                        _PayRow(
                          item: current,
                          eventName: nameOf(current.booking.eventId),
                          selected: true,
                          onPay: () {},
                          onRemove: () => setState(() => _paying = null),
                        ),
                        _PaySummary(item: current),
                      ],
                    ]),
              // A caminho: os pedidos e as propostas, como uma encomenda.
              1 => list(coming.isEmpty && shownProposals.isEmpty
                  ? [empty('Nada a caminho', 'Os pedidos de orçamento e as propostas dos parceiros aparecem aqui.')]
                  : [
                      for (final (i, p) in shownProposals.indexed)
                        _OrderRow(proposal: p, eventName: nameOf(p.eventId), divider: i > 0),
                      for (final (i, b) in coming.indexed)
                        _OrderRow(booking: b, eventName: nameOf(b.eventId), divider: i > 0 || shownProposals.isNotEmpty),
                    ]),
              2 => list([
                  if (confirmed.isEmpty && paidTickets.isEmpty)
                    empty('Ainda sem reservas confirmadas', 'Espaço, catering, fotografia… reserva e paga tudo aqui.')
                  else
                    for (final (i, b) in confirmed.indexed) _OrderRow(booking: b, eventName: nameOf(b.eventId), divider: i > 0),
                  if (paidTickets.isNotEmpty) ...[
                    const SizedBox(height: 24),
                    const BigTitle('Bilhetes'),
                    for (final (i, t) in paidTickets.indexed) _TicketRow(ticket: t, divider: i > 0),
                  ],
                  // «Já têm tratado?» (antes a página «Serviços tratados»).
                  if (ev != null) ...[const SizedBox(height: 16), ServicePreferencesFrame(eventId: ev)],
                ]),
              _ => list(cancelled.isEmpty && refunded.isEmpty
                  ? [
                      const Padding(
                        padding: EdgeInsets.only(top: 40),
                        child: FrameEmpty(title: 'Nenhuma reserva cancelada', text: 'As reservas canceladas ou recusadas ficam aqui.'),
                      ),
                    ]
                  : [
                      for (final (i, b) in cancelled.indexed) _OrderRow(booking: b, eventName: nameOf(b.eventId), divider: i > 0),
                      for (final (i, t) in refunded.indexed) _TicketRow(ticket: t, divider: i > 0 || cancelled.isNotEmpty),
                    ]),
            },
          );
          if (!showBar) return page;
          // A barra de baixo, como no carrinho de uma loja: o total e o botão.
          final total = current?.total(ref) ?? pay.fold<double>(0, (sum, p) => sum + p.total(ref));
          final urgent = pay.where((p) => p.open).firstOrNull;
          return Stack(children: [
            Positioned.fill(child: page),
            Positioned(
              left: 0,
              right: 0,
              bottom: 0,
              child: _PayBar(
                label: 'TOTAL',
                value: current == null ? '${euros(total)} por pagar' : euros(total, cents: true),
                button: current != null
                    ? 'Pagar ${euros(total, cents: true)}'
                    : urgent == null
                        ? null
                        : 'Pagar a mais urgente',
                busy: _busy,
                onTap: () {
                  if (current != null) {
                    _pay(current);
                  } else if (urgent != null) {
                    setState(() => _paying = urgent.paymentId);
                    WidgetsBinding.instance.addPostFrameCallback((_) {
                      if (scroll.hasClients) {
                        scroll.animateTo(scroll.position.maxScrollExtent,
                            duration: const Duration(milliseconds: 300), curve: Curves.easeOut);
                      }
                    });
                  }
                },
              ),
            ),
          ]);
        }),
      ),
    );
  }
}

/// Um pagamento por fazer de uma reserva (o sinal, o valor todo ou o resto).
class _PayItem {
  final CoupleBooking booking;
  final String paymentId;
  final bool deposit;
  final double amount;
  final DateTime? due;
  final bool open;
  final DateTime? opensAt;
  const _PayItem({
    required this.booking,
    required this.paymentId,
    required this.deposit,
    required this.amount,
    this.due,
    this.open = true,
    this.opensAt,
  });

  /// «sinal de 30 %», «total», «resto».
  String get what {
    if (!deposit) return 'resto';
    if (booking.depositIsFull) return 'total';
    final pct = booking.amount <= 0 ? 0 : (amount / booking.amount * 100).round();
    return 'sinal de $pct %';
  }

  /// A taxa desta reserva (escalões do organizador, migração 127).
  double pct(WidgetRef ref) {
    final b = booking;
    return ((b.partnerId == null
                ? ref.watch(organizerFeeConfigProvider).value
                : ref.watch(organizerFeeForPartnerProvider(b.partnerId!)).value) ??
            const FeeConfig())
        .effectivePct(b.amount);
  }

  /// O que a Stripe vai cobrar: o valor do parceiro + a taxa de serviço.
  double total(WidgetRef ref) => amountWithCommission(amount, pct(ref));
}

/// Os pagamentos por fazer, o prazo mais perto primeiro.
List<_PayItem> _payItems(List<CoupleBooking> bookings) {
  final out = [
    for (final b in bookings)
      if (b.status != BookingStatus.recusado) ...[
        if (b.pendingDepositPaymentId != null)
          _PayItem(
            booking: b,
            paymentId: b.pendingDepositPaymentId!,
            deposit: true,
            amount: b.depositAmount ?? 0,
            due: b.pendingDepositDueAt?.toLocal(),
            open: b.depositOpen,
            opensAt: b.depositOpensAt,
          ),
        if (b.pendingFinalPaymentId != null)
          _PayItem(
            booking: b,
            paymentId: b.pendingFinalPaymentId!,
            deposit: false,
            amount: b.finalPaymentAmount ?? b.remainingAmount,
            due: b.finalPaymentDueAt?.toLocal(),
            open: b.finalPaymentOpen,
            opensAt: b.finalPaymentOpensAt,
          ),
      ],
  ];
  out.sort((a, b) {
    if (a.open != b.open) return a.open ? -1 : 1;
    final x = a.due, y = b.due;
    if (x == null && y == null) return 0;
    if (x == null) return 1;
    if (y == null) return -1;
    return x.compareTo(y);
  });
  return out;
}

const _wd = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const _mo = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
String _day(DateTime d) => '${d.day} ${_mo[d.month - 1]}';
String _dayLong(DateTime d) => '${_wd[d.weekday - 1]} ${d.day} ${_mo[d.month - 1]}';

/// A foto quadrada da linha (reta, §0); sem foto, preta com as iniciais.
class _Thumb extends StatelessWidget {
  final String? url;
  final String name;
  final double size;
  const _Thumb(this.url, this.name, {this.size = 76});

  @override
  Widget build(BuildContext context) {
    final initials = name.trim().split(RegExp(r'\s+')).where((w) => w.isNotEmpty).take(2).map((w) => w[0].toUpperCase()).join();
    final fallback = Container(
      color: AppTheme.ink,
      alignment: Alignment.center,
      child: Text(initials, style: TextStyle(color: Colors.white, fontSize: size * 0.3, fontWeight: FontWeight.w700)),
    );
    return SizedBox(
      width: size,
      height: size,
      child: url == null || url!.isEmpty
          ? fallback
          : Image.network(url!, fit: BoxFit.cover, errorBuilder: (_, _, _) => fallback),
    );
  }
}

const _meta = TextStyle(fontSize: 13, color: AppTheme.inkMuted, height: 1.3);

/// Linha do «Por pagar» (mockup «Por pagar», 2026-12-07): foto 76, nome e
/// valor 16, o que é, o evento e, por baixo, o prazo com o ponto e «Pagar».
class _PayRow extends ConsumerWidget {
  final _PayItem item;
  final String? eventName;
  final bool selected;
  final VoidCallback onPay;
  final VoidCallback? onRemove;
  const _PayRow({required this.item, this.eventName, this.selected = false, required this.onPay, this.onRemove});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final b = item.booking;
    final due = item.due;
    final dot = switch (toneForDue(due)) {
      AlertTone.urgent => const Color(0xFFC8553D),
      _ => const Color(0xFFF2A01B),
    };
    final when = !item.open && item.opensAt != null
        ? 'A partir de ${_day(item.opensAt!)}'
        : due != null
            ? 'Até ${_day(due)}'
            : null;
    return SnappyTap(
      onTap: () => context.push('/bookings/detail', extra: b),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 14),
        child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
          _Thumb(b.partnerLogoUrl, b.partnerName),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Expanded(
                  child: Text(capFirst(b.partnerName),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                ),
                const SizedBox(width: 8),
                Text(euros(item.total(ref)),
                    style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.w700,
                        color: AppTheme.ink,
                        fontFeatures: [FontFeature.tabularFigures()])),
              ]),
              const SizedBox(height: 2),
              Text([?b.category, _dayLong(b.serviceDate)].join(', '), maxLines: 1, overflow: TextOverflow.ellipsis, style: _meta),
              if (eventName != null) Text(eventName!, maxLines: 1, overflow: TextOverflow.ellipsis, style: _meta),
              const SizedBox(height: 8),
              Row(children: [
                Container(width: 8, height: 8, decoration: BoxDecoration(color: dot, shape: BoxShape.circle)),
                const SizedBox(width: 6),
                Expanded(
                  child: Text([?when, item.what].join(', '),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                ),
                const SizedBox(width: 8),
                if (selected)
                  SnappyTap(
                    onTap: onRemove ?? () {},
                    semanticLabel: 'Tirar',
                    child: const Padding(
                      padding: EdgeInsets.symmetric(vertical: 8),
                      child: Text('Tirar',
                          style: TextStyle(
                              fontSize: 13,
                              fontWeight: FontWeight.w700,
                              color: AppTheme.inkMuted,
                              decoration: TextDecoration.underline)),
                    ),
                  )
                else if (item.open)
                  _SmallBtn('Pagar', onTap: onPay),
              ]),
            ]),
          ),
        ]),
      ),
    );
  }
}

/// O resumo de «A PAGAR», como no checkout de uma loja: o valor do
/// parceiro, a taxa de serviço e o total; por baixo, a nota do que acontece.
class _PaySummary extends ConsumerWidget {
  final _PayItem item;
  const _PaySummary({required this.item});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final total = item.total(ref);
    final fee = total - item.amount;
    final b = item.booking;
    Widget line(String a, String v, {bool big = false}) => Padding(
          padding: const EdgeInsets.symmetric(vertical: 6),
          child: Row(children: [
            Expanded(
              child: Text(a,
                  style: big
                      ? const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.ink)
                      : const TextStyle(fontSize: 14, color: AppTheme.inkMuted)),
            ),
            Text(v,
                style: TextStyle(
                    fontSize: big ? 20 : 14,
                    fontWeight: big ? FontWeight.w700 : FontWeight.w600,
                    color: AppTheme.ink,
                    fontFeatures: const [FontFeature.tabularFigures()])),
          ]),
        );
    final note = !item.deposit
        ? 'É o resto do valor da reserva.'
        : b.depositIsFull
            ? 'Depois de pagares, tens 48 h para cancelar e receber tudo de volta. Depois disso, ainda podes cancelar, mas a taxa de serviço não é devolvida e parte do valor fica para o parceiro.'
            : 'A data só fica garantida com o sinal pago: até lá, o parceiro pode aceitar outro pedido para esse dia.';
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      Container(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
        child: Column(children: [
          line(capFirst(item.what), euros(item.amount, cents: true)),
          line('Taxa de serviço', euros(fee, cents: true)),
          const Divider(height: 12, thickness: 1, color: Color(0xFFD9D9D9)),
          line('Total', euros(total, cents: true), big: true),
        ]),
      ),
      const SizedBox(height: 10),
      Text(note, style: _meta),
    ]);
  }
}

/// A barra de baixo do «Por pagar»: o total e o botão verde; por baixo,
/// «Pagamento seguro» com o cadeado.
class _PayBar extends StatelessWidget {
  final String label;
  final String value;
  final String? button;
  final bool busy;
  final VoidCallback onTap;
  const _PayBar({required this.label, required this.value, this.button, this.busy = false, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final bottom = MediaQuery.paddingOf(context).bottom;
    return Container(
      padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, 12, AppTheme.screenMargin, (bottom > 12 ? bottom : 12) + 4),
      decoration: const BoxDecoration(
        color: Colors.white,
        border: Border(top: BorderSide(color: AppTheme.line)),
      ),
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        Row(children: [
          Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
            Text(label,
                style: const TextStyle(fontSize: 9, letterSpacing: 1, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
            Text(value,
                style: const TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.w700,
                    color: AppTheme.ink,
                    fontFeatures: [FontFeature.tabularFigures()])),
          ]),
          if (button != null) ...[
            const SizedBox(width: 12),
            Expanded(
              child: SnappyTap(
                onTap: busy ? null : onTap,
                semanticLabel: button,
                child: Container(
                  height: 52,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(color: AppTheme.action, borderRadius: BorderRadius.circular(6)),
                  child: busy
                      ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                      : Text(button!, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Colors.white)),
                ),
              ),
            ),
          ],
        ]),
        const SizedBox(height: 8),
        const Row(mainAxisAlignment: MainAxisAlignment.center, children: [
          Icon(Hi.lockClosed, size: 13, color: AppTheme.inkMuted),
          SizedBox(width: 6),
          Flexible(
            child: Text('Pagamento seguro: cartão, Apple Pay ou Google Pay',
                textAlign: TextAlign.center, style: TextStyle(fontSize: 12, color: AppTheme.inkMuted)),
          ),
        ]),
      ]),
    );
  }
}

/// Um bilhete comprado no Explorar: a capa 56, o evento, quantos e o valor,
/// o dia e «Ver evento».
class _TicketRow extends StatelessWidget {
  final BoughtTicket ticket;
  final bool divider;
  const _TicketRow({required this.ticket, this.divider = false});

  @override
  Widget build(BuildContext context) {
    final t = ticket;
    final title = capFirst(t.title);
    final n = t.quantity == 1 ? '1 bilhete' : '${t.quantity} bilhetes';
    final when = [
      if (t.date != null) _dayLong(t.date!),
      if (t.time != null && t.time!.length >= 5) t.time!.substring(0, 5),
      ?t.place,
    ].join(', ');
    final note = t.status == 'refunded'
        ? 'Devolvido'
        : t.paidAt != null
            ? 'Pago a ${_day(t.paidAt!)}'
            : 'Pago';
    void open() => context.push('/evento/${t.eventId}');
    return Container(
      decoration: divider ? const BoxDecoration(border: Border(top: BorderSide(color: AppTheme.line))) : null,
      padding: const EdgeInsets.symmetric(vertical: 14),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        SnappyTap(
          onTap: open,
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            _Thumb(t.cover, title, size: 56),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(title,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                const SizedBox(height: 2),
                Text('$n, ${euros(t.amount, cents: true)}', maxLines: 1, overflow: TextOverflow.ellipsis, style: _meta),
                if (when.isNotEmpty) Text(when, maxLines: 1, overflow: TextOverflow.ellipsis, style: _meta),
              ]),
            ),
          ]),
        ),
        const SizedBox(height: 10),
        Row(children: [
          Expanded(child: Text(note, style: _meta)),
          const SizedBox(width: 8),
          FrameButton36('Ver evento', outlined: true, onTap: open),
        ]),
      ]),
    );
  }
}

/// Uma reserva ou proposta em «A caminho», «Confirmadas» ou «Canceladas»,
/// como uma encomenda (mockup «Carrinho», 2026-12-07): foto 56, nome, o que
/// é e o evento; os passos Pedido · Aceite · Pago · Confirmado; a nota do
/// estado e o botão.
class _OrderRow extends ConsumerStatefulWidget {
  final CoupleBooking? booking;
  final ReceivedProposal? proposal;
  final String? eventName;
  final bool divider;
  const _OrderRow({this.booking, this.proposal, this.eventName, this.divider = false});

  @override
  ConsumerState<_OrderRow> createState() => _OrderRowState();
}

class _OrderRowState extends ConsumerState<_OrderRow> {
  /// Depois de cancelar: abre o perfil do parceiro com «Pedir orçamento»
  /// outra vez disponível (2026-10-21).
  Future<void> _openPartnerForNewQuote(CoupleBooking booking) async {
    final id = booking.partnerId;
    if (id == null) return;
    ref.invalidate(partnerRelationshipStatusProvider(id));
    final partner = await ref.read(partnerByIdProvider(id).future);
    if (!mounted || partner == null) return;
    await PartnerDetailScreen.show(context, partner);
  }

  /// `cancel_booking_by_couple()` (`059_cancel_booking.sql`): só enquanto a
  /// reserva está aceite ou confirmada. Popup do mockup «Cancelar reserva ·
  /// organizador» (2026-11-24, 234).
  /// «Mensagem»: abre a conversa com o parceiro.
  Future<void> _message(CoupleBooking b) async {
    final partnerId = b.partnerId;
    if (partnerId == null) return;
    final router = GoRouter.of(context);
    try {
      final id = await getOrCreateConversation(eventId: b.eventId, partnerId: partnerId);
      router.push('/chat/$id',
          extra: ChatConversation(id: id, eventId: b.eventId, partnerId: partnerId, name: b.partnerName, avatarSeed: partnerId, avatarUrl: b.partnerLogoUrl));
    } catch (_) {
      router.push('/chat');
    }
  }

  void _openProposal(ReceivedProposal proposal) => showIslandSheet<void>(
        context: context,
        isScrollControlled: true,
        builder: (_) => SafeArea(
          top: false,
          child: Padding(
            padding: const EdgeInsets.fromLTRB(20, 4, 20, 20),
            child: _ProposalRow(proposal: proposal, eventName: widget.eventName),
          ),
        ),
      );

  @override
  Widget build(BuildContext context) {
    final b = widget.booking;
    final p = widget.proposal;
    final name = capFirst(b?.partnerName ?? p!.partnerName);
    final date = b?.serviceDate ?? p?.eventDate;
    final cancelled = b?.status == BookingStatus.recusado;

    // Passos: Pedido · Aceite · Pago · Confirmado.
    final step = p != null
        ? 1
        : switch (b!.status) {
            BookingStatus.novo || BookingStatus.emAnalise => 0,
            BookingStatus.aceite => 1,
            BookingStatus.confirmado || BookingStatus.concluido => 3,
            BookingStatus.recusado => -1,
          };
    final commission = b == null
        ? null
        : ((b.partnerId == null
                    ? ref.watch(organizerFeeConfigProvider).value
                    : ref.watch(organizerFeeForPartnerProvider(b.partnerId!)).value) ??
                const FeeConfig())
            .effectivePct(b.amount);
    final price = p != null
        ? (p.price > 0 ? euros(p.price) : null)
        : b!.amount > 0
            ? euros(totalWithCommission(b.amount, b.depositAmount, commission!))
            : null;
    final confirmedRow = b != null && (b.status == BookingStatus.confirmado || b.status == BookingStatus.concluido);
    // Mockups «Carrinho» / «Por pagar»: a categoria e o valor (nas
    // confirmadas «650 € pago») e, por baixo, o evento (nas confirmadas, o
    // dia e a hora).
    final line1 = [
      ?(b?.category ?? p?.category),
      confirmedRow ? '${euros(b.paidAmount > 0 ? amountWithCommission(b.paidAmount, commission!) : 0)} pago' : (price ?? 'Pedido de orçamento'),
    ].join(', ');
    String? time(DateTime d) => d.hour == 0 && d.minute == 0 ? null : '${d.hour.toString().padLeft(2, '0')}:${d.minute.toString().padLeft(2, '0')}';
    final line2 = confirmedRow
        ? [_dayLong(b.serviceDate), ?time(b.serviceDate)].join(', ')
        : (widget.eventName ?? (date != null ? _dayLong(date) : ''));

    final String note;
    Widget? button;
    if (p != null) {
      note = 'Proposta recebida, responde à proposta';
      button = _SmallBtn('Ver proposta', onTap: () => _openProposal(p));
    } else {
      final bk = b!;
      note = switch (bk.status) {
        BookingStatus.novo || BookingStatus.emAnalise => 'À espera do parceiro',
        BookingStatus.aceite => 'Aceite, o pagamento está em «Por pagar»',
        BookingStatus.confirmado => bk.remainingAmount > 0.009 ? 'Confirmada, falta o resto' : 'Confirmada',
        BookingStatus.concluido => 'Concluída',
        BookingStatus.recusado => 'Cancelada',
      };
      final waiting = bk.status == BookingStatus.novo || bk.status == BookingStatus.emAnalise;
      button = cancelled && bk.partnerId != null
          ? _SmallBtn('Nova proposta', outlined: true, onTap: () => _openPartnerForNewQuote(bk))
          : waiting && bk.partnerId != null
              ? _SmallBtn('Mensagem', outlined: true, onTap: () => _message(bk))
              : _SmallBtn(cancelled ? 'Ver' : 'Ver reserva',
                  outlined: true, onTap: () => context.push('/bookings/detail', extra: bk));
    }

    const steps = ['Pedido', 'Aceite', 'Pago', 'Confirmado'];
    return Container(
      decoration: widget.divider ? const BoxDecoration(border: Border(top: BorderSide(color: AppTheme.line))) : null,
      padding: const EdgeInsets.symmetric(vertical: 14),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        SnappyTap(
          onTap: b == null ? () => _openProposal(p!) : () => context.push('/bookings/detail', extra: b),
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            _Thumb(b?.partnerLogoUrl, name, size: 56),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(children: [
                  Flexible(
                    child: Text(name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                  ),
                  // Contratação em segredo (2026-10-21).
                  if (b?.isPrivate ?? false) ...[
                    const SizedBox(width: 6),
                    const Icon(Hi.lockClosed, size: 14, color: AppTheme.inkMuted),
                  ],
                ]),
                const SizedBox(height: 2),
                Text(line1, maxLines: 1, overflow: TextOverflow.ellipsis, style: _meta),
                if (line2.isNotEmpty) Text(line2, maxLines: 1, overflow: TextOverflow.ellipsis, style: _meta),
              ]),
            ),
          ]),
        ),
        if (!cancelled) ...[
          const SizedBox(height: 12),
          Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            for (final (i, s) in steps.indexed) ...[
              if (i > 0) const SizedBox(width: 4),
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Container(height: 4, color: i <= step ? AppTheme.action : const Color(0xFFE0E0E0)),
                  const SizedBox(height: 4),
                  Text(s,
                      style: TextStyle(
                          fontSize: 11,
                          fontWeight: FontWeight.w700,
                          color: i <= step ? AppTheme.ink : const Color(0xFFA19D98))),
                ]),
              ),
            ],
          ]),
        ],
        const SizedBox(height: 10),
        Row(children: [
          Expanded(child: Text(note, style: _meta)),
          const SizedBox(width: 8),
          button,
        ]),
        if (b != null && b.status == BookingStatus.concluido) ...[
          const SizedBox(height: 12),
          ReviewAction(booking: b),
        ],
      ]),
    );
  }
}

/// Cancelar uma reserva (o organizador), com o popup de 234/252. Usado na
/// página da reserva (os cartões das Reservas seguem o mockup, sem link).
/// `cancel_booking_by_couple()` só enquanto está aceite ou confirmada.
Future<void> cancelCoupleBookingFlow(BuildContext context, WidgetRef ref, CoupleBooking booking) async {
  final state = await fetchBookingCancelState(booking.id, depositAmount: booking.depositAmount);
  if (!context.mounted) return;
  final d = booking.serviceDate;
  final deposit = booking.depositAmount ?? 0;
  final reason = await showCoupleCancelSheet(
    context,
    partnerName: booking.partnerName,
    subtitle: '${booking.partnerName}, ${d.day} ${_mo[d.month - 1]} ${d.year}',
    state: state,
    rest: deposit > 0 && booking.amount > deposit ? booking.amount - deposit : null,
    onTalkToTeam: () => context.push('/support'),
  );
  if (reason == null || !context.mounted) return;
  try {
    await cancelBookingByCouple(booking.id, reason: reason.isEmpty ? null : reason);
    if (context.mounted) Navigator.of(context).maybePop();
  } catch (_) {
    if (context.mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Não foi possível cancelar a reserva. Tenta novamente.')),
      );
    }
  } finally {
    ref.invalidate(coupleBookingsProvider);
    if (booking.partnerId != null) ref.invalidate(partnerRelationshipStatusProvider(booking.partnerId!));
    ref.read(taskEngineControllerProvider.notifier).recompute();
  }
}

/// Botão 32 com cantos 6 das linhas das Reservas (mockups «Carrinho» e «Por
/// pagar»): verde cheio ou com a linha preta 1,5; texto 13 negrito.
class _SmallBtn extends StatelessWidget {
  final String label;
  final bool outlined;
  final VoidCallback onTap;
  const _SmallBtn(this.label, {this.outlined = false, required this.onTap});

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        semanticLabel: label,
        child: Container(
          height: 32,
          padding: const EdgeInsets.symmetric(horizontal: 14),
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: outlined ? Colors.white : AppTheme.action,
            borderRadius: BorderRadius.circular(6),
            border: outlined ? Border.all(color: AppTheme.ink, width: 1.5) : null,
          ),
          child: Text(label,
              style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: outlined ? AppTheme.ink : Colors.white)),
        ),
      );
}

/// «Todos os eventos ▾» no topo das Reservas (mockup «Por pagar»): pílula
/// cinzenta `#F2F2F2` 40 com cantos 6; abre o popup com os eventos.
class _EventPicker extends StatelessWidget {
  final List<(String, String)> events;
  final String? selected;
  final ValueChanged<String?> onSelect;
  const _EventPicker({required this.events, required this.selected, required this.onSelect});

  @override
  Widget build(BuildContext context) {
    final label = selected == null
        ? 'Todos os eventos'
        : (events.where((e) => e.$1 == selected).firstOrNull?.$2 ?? 'Todos os eventos');
    Widget option(String? id, String name) => SnappyTap(
          onTap: () {
            Navigator.of(context).pop();
            onSelect(id);
          },
          child: Container(
            constraints: const BoxConstraints(minHeight: 52),
            decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
            child: Row(children: [
              Expanded(child: Text(name, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink))),
              if (id == selected) const Icon(Hi.checkCircle, size: 22, color: AppTheme.accentOliveDark),
            ]),
          ),
        );
    return SnappyTap(
      semanticLabel: 'Escolher o evento',
      onTap: () => showIslandSheet<void>(
        context: context,
        isScrollControlled: true,
        builder: (_) => SafeArea(
          top: false,
          child: Padding(
            padding: const EdgeInsets.fromLTRB(20, 4, 20, 20),
            child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              const Text('Eventos', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              const SizedBox(height: 8),
              option(null, 'Todos os eventos'),
              for (final e in events) option(e.$1, e.$2),
            ]),
          ),
        ),
      ),
      child: Container(
        height: 40,
        constraints: const BoxConstraints(maxWidth: 220),
        padding: const EdgeInsets.symmetric(horizontal: 14),
        decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          Flexible(
            child: Text(label,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.ink)),
          ),
          const SizedBox(width: 6),
          const Icon(Hi.chevronDown, size: 16, color: AppTheme.ink),
        ]),
      ),
    );
  }
}

/// Proposta pendente (`pendingProposalsProvider`) — "Aceitar" chama
/// `accept_proposal()`, que cria a reserva real; sem isto o casal nunca
/// tinha forma de sair de `quote_requests`/`proposals` para `bookings`.
class _ProposalRow extends ConsumerStatefulWidget {
  final ReceivedProposal proposal;
  final String? eventName;

  const _ProposalRow({required this.proposal, this.eventName});

  @override
  ConsumerState<_ProposalRow> createState() => _ProposalRowState();
}

class _ProposalRowState extends ConsumerState<_ProposalRow> {
  bool _accepting = false;

  Future<void> _accept() async {
    // Partilhar com os outros organizadores ou guardar em segredo (2026-10-21).
    final secret = await askHirePrivacy(context, widget.proposal.eventId, widget.proposal.partnerName);
    if (secret == null || !mounted) return;
    setState(() => _accepting = true);
    try {
      await acceptProposal(widget.proposal.id, private: secret);
      // Mockup (2026-11-21): depois de aceitar, os extras do parceiro.
      try {
        final b = await supabase.from('bookings').select('id').eq('proposal_id', widget.proposal.id).maybeSingle();
        final bookingId = b?['id'] as String?;
        if (bookingId != null && mounted) {
          await offerBookingExtras(context, bookingId, partnerName: widget.proposal.partnerName);
        }
      } catch (_) {}
      ref.invalidate(pendingProposalsProvider);
      ref.invalidate(coupleBookingsProvider);
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Proposta aceite! Paga abaixo para confirmar a reserva.')),
        );
      }
    } on PostgrestException catch (e) {
      // `P0001` = `accept_proposal()` já não aceita esta proposta
      // (`invalid_state`). Verifica o estado real antes de mostrar
      // erro — se entretanto já foi aceite (ex: pelo cartão no Chat),
      // não é uma falha, só a lista aqui que ainda não sabia. Bug real
      // reportado pelo utilizador (2026-09-05).
      // `P0007` = `partner_already_booked` — o parceiro já tem outra
      // reserva ativa (`awaiting_deposit`/`confirmed`) na mesma data
      // (backend/bookings/tasks.md, "Prevenir overbooking").
      String? status;
      if (e.code == 'P0001') {
        status = await fetchProposalStatus(widget.proposal.id);
      }
      if (mounted && status != 'accepted') {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(
              e.code == 'P0001'
                  ? 'Esta proposta já não está disponível — foi recusada ou expirou.'
                  : e.code == 'P0007'
                      ? 'Este parceiro já tem outra reserva confirmada nessa data. Não é possível aceitar esta proposta.'
                      // `P0008` = `already_booked_with_partner` (migração 102).
                      : e.code == 'P0010'
                          ? PartnerUnavailableException.message
                      : e.code == 'P0008'
                          ? 'Já tens uma reserva com este parceiro. Só podes aceitar outra se essa for cancelada sem nada pago.'
                          : 'Não foi possível aceitar a proposta. Tenta novamente.',
            ),
          ),
        );
      }
      ref.invalidate(pendingProposalsProvider);
      ref.invalidate(coupleBookingsProvider);
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text(
              'Não foi possível aceitar a proposta. Tenta novamente.',
            ),
          ),
        );
      }
    } finally {
      if (mounted) setState(() => _accepting = false);
    }
  }

  /// «Recusar» com o motivo, que segue para o parceiro na conversa.
  Future<void> _reject() async {
    final p = widget.proposal;
    setState(() => _accepting = true);
    final done = await rejectProposalFlow(
      context,
      proposalId: p.id,
      partnerName: p.partnerName,
      sendMessage: (text) async {
        final partnerId = p.partnerId;
        if (partnerId == null) return;
        final conv = await getOrCreateConversation(eventId: p.eventId, partnerId: partnerId);
        await supabase.from('messages').insert({
          'conversation_id': conv,
          'sender_role': 'couple',
          'sender_id': supabase.auth.currentUser!.id,
          'body': text,
        });
      },
    );
    if (done) ref.invalidate(pendingProposalsProvider);
    if (mounted) setState(() => _accepting = false);
  }

  @override
  Widget build(BuildContext context) {
    final proposal = widget.proposal;
    final dateLabel = proposal.eventDate == null
        ? null
        : '${proposal.eventDate!.day.toString().padLeft(2, '0')}/${proposal.eventDate!.month.toString().padLeft(2, '0')}/${proposal.eventDate!.year}';
    final fee = ((proposal.partnerId == null
                ? ref.watch(organizerFeeConfigProvider).value
                : ref.watch(organizerFeeForPartnerProvider(proposal.partnerId!)).value) ??
            const FeeConfig())
        .effectivePct(proposal.price);

    // No «Para fazer»: a linha amarela do aviso, sem fundo (§7).
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(22),
        border: Border.all(color: alertColor(AlertTone.pending), width: 1.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            widget.eventName == null ? 'Proposta de ${proposal.partnerName}' : 'Proposta de ${proposal.partnerName}, ${widget.eventName}',
            style: const TextStyle(
              fontWeight: FontWeight.w700,
              fontSize: AppFontSize.base,
              color: AppTheme.ink,
            ),
          ),
          const SizedBox(height: 2),
          Text(
            proposal.title,
            style: const TextStyle(color: AppTheme.inkMuted, fontSize: AppFontSize.sm),
          ),
          const SizedBox(height: 2),
          Text(
            [
              if (dateLabel != null) dateLabel,
              '${euros(amountWithCommission(proposal.price, fee))}, sinal ${euros(amountWithCommission(proposal.depositAmount, fee))} (com taxa de serviço)',
            ].join(', '),
            style: const TextStyle(color: AppTheme.inkMuted, fontSize: AppFontSize.sm),
          ),
          const SizedBox(height: 6),
          // Política de reembolso escolhida pelo parceiro (migração 108).
          Row(children: [
            Icon(
              proposal.depositRefundable ? Hi.arrowUturnLeft : Hi.noSymbol,
              size: 14,
              color: proposal.depositRefundable ? AppTheme.accentOliveDark : const Color(0xFFA3412E),
            ),
            const SizedBox(width: 6),
            Expanded(
              child: Text(
                proposal.depositRefundable
                    ? 'Sinal cancelável apenas nas 48 h depois de pagar'
                    : 'Sinal não reembolsável depois de o parceiro aceitar',
                style: TextStyle(
                  fontSize: AppFontSize.xs,
                  fontWeight: FontWeight.w600,
                  color: proposal.depositRefundable ? AppTheme.accentOliveDark : const Color(0xFFA3412E),
                ),
              ),
            ),
          ]),
          const SizedBox(height: 12),
          // «Recusar» + «Aceitar» (mockup 2026-11-21).
          Row(children: [
            Expanded(
              child: PressScale(child: OutlinedButton(
                onPressed: _accepting ? null : _reject,
                style: OutlinedButton.styleFrom(
                  foregroundColor: AppTheme.ink,
                  side: const BorderSide(color: AppTheme.ink, width: 1.5),
                  padding: const EdgeInsets.symmetric(vertical: 10),
                  shape: const RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(6))),
                ),
                child: const Text('Recusar'),
              )),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: PressScale(child: FilledButton(
                onPressed: _accepting ? null : _accept,
                style: FilledButton.styleFrom(
                  backgroundColor: AppTheme.action,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 10),
                  shape: const RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(6))),
                ),
                child: Text(_accepting ? 'A aceitar...' : 'Aceitar'),
              )),
            ),
          ]),
        ],
      ),
    );
  }
}

/// Convite a avaliar (RN — só reservas concluídas) ou, se já existir
/// uma avaliação real para esta reserva, a mostra em vez de repetir o
/// convite (nunca deixa avaliar duas vezes — `submit_review()` já
/// bloqueia server-side, isto é só refletir isso na UI).
/// Pública (não `_ReviewAction`) para ser reutilizada também no ecrã de
/// detalhe da reserva (`couple_booking_detail_screen.dart`) — pedido
/// explícito do utilizador: "faz com que os casais possam editar as
/// suas reviews no local das reservas apos clicar em detalhes da
/// reserva".
class ReviewAction extends ConsumerWidget {
  final CoupleBooking booking;

  const ReviewAction({super.key, required this.booking});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final reviewAsync = ref.watch(reviewForBookingProvider(booking.id));

    return reviewAsync.when(
      loading: () => const SizedBox.shrink(),
      error: (err, st) => const SizedBox.shrink(),
      data: (review) {
        if (review != null) {
          return SnappyTap(
            onTap: () => _showReviewSheet(context, ref, booking, review),
            child: Row(
              children: [
                Text(
                  'A tua avaliação:',
                  style: TextStyle(color: AppTheme.inkMuted, fontSize: AppFontSize.sm),
                ),
                const SizedBox(width: 6),
                _InlineStars(rating: review.rating),
                const SizedBox(width: 6),
                const Icon(Hi.pencil, size: 14, color: AppTheme.inkMuted),
              ],
            ),
          );
        }
        return SizedBox(
          width: double.infinity,
          child: PressScale(child: OutlinedButton(
            onPressed: () => _showReviewSheet(context, ref, booking, null),
            style: OutlinedButton.styleFrom(
              foregroundColor: AppTheme.accentOliveDark,
              side: BorderSide(color: AppTheme.accentOliveDark),
              padding: const EdgeInsets.symmetric(vertical: 10),
              shape: const RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(6))),
            ),
            child: Text('Avaliar ${booking.partnerName}'),
          )),
        );
      },
    );
  }

  Future<void> _showReviewSheet(
    BuildContext context,
    WidgetRef ref,
    CoupleBooking booking,
    Review? existingReview,
  ) {
    return showIslandSheet(
      context: context,
      isScrollControlled: true,
      builder: (context) => ReviewFormSheet(
        booking: booking,
        existingReview: existingReview,
      ),
    );
  }
}

class _InlineStars extends StatelessWidget {
  final int rating;

  const _InlineStars({required this.rating});

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        for (var i = 1; i <= 5; i++)
          Icon(
            i <= rating ? Hi.star : Hi.starOutline,
            size: 15,
            color: Colors.amber,
          ),
      ],
    );
  }
}

class ReviewFormSheet extends ConsumerStatefulWidget {
  final CoupleBooking booking;

  /// Não-nulo -> ecrã em modo edição (`update_review()`), pré-preenche
  /// `_rating`/`_comment` com o que já foi escrito. Pedido explícito do
  /// utilizador: "faz com que os casais possam editar as suas reviews
  /// no local das reservas apos clicar em detalhes da reserva".
  final Review? existingReview;

  const ReviewFormSheet({super.key, required this.booking, this.existingReview});

  @override
  ConsumerState<ReviewFormSheet> createState() => ReviewFormSheetState();
}

class ReviewFormSheetState extends ConsumerState<ReviewFormSheet> {
  late int _rating = widget.existingReview?.rating ?? 0;
  late final _comment = TextEditingController(
    text: widget.existingReview?.comment ?? '',
  );
  bool _submitting = false;

  @override
  void dispose() {
    _comment.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (_rating == 0 || _submitting) return;
    setState(() => _submitting = true);
    try {
      final comment = _comment.text.trim().isEmpty ? null : _comment.text.trim();
      final existing = widget.existingReview;
      if (existing != null) {
        await updateReview(
          ref,
          reviewId: existing.id,
          bookingId: widget.booking.id,
          rating: _rating,
          comment: comment,
        );
      } else {
        await submitReview(
          ref,
          bookingId: widget.booking.id,
          rating: _rating,
          comment: comment,
        );
      }
      if (mounted) Navigator.of(context).pop();
    } on PostgrestException catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(
              // `P0008` = `wedding_not_yet_held` (066_update_review.sql)
              // — pedido explícito do utilizador: "os casais so podem
              // fazer review depois da data do seu casamento".
              e.code == 'P0008'
                  ? 'Só é possível avaliar depois da data do casamento.'
                  : 'Não foi possível enviar a avaliação. Tenta novamente.',
            ),
          ),
        );
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text(
              'Não foi possível enviar a avaliação. Tenta novamente.',
            ),
          ),
        );
      }
    } finally {
      if (mounted) setState(() => _submitting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final isEditing = widget.existingReview != null;
    return SingleChildScrollView(
      padding: EdgeInsets.only(
        left: 20,
        right: 20,
        top: 20,
        bottom: MediaQuery.of(context).viewInsets.bottom + 20,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(
            isEditing
                ? 'Editar avaliação — ${widget.booking.partnerName}'
                : 'Avaliar ${widget.booking.partnerName}',
            style: Theme.of(context).textTheme.titleLarge,
          ),
          const SizedBox(height: 4),
          Text(
            'Como foi a vossa experiência?',
            style: TextStyle(color: AppTheme.inkMuted, fontSize: AppFontSize.md),
          ),
          const SizedBox(height: 16),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              for (var i = 1; i <= 5; i++)
                SnappyTap(
                  onTap: () => setState(() => _rating = i),
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 4),
                    child: Icon(
                      i <= _rating
                          ? Hi.star
                          : Hi.starOutline,
                      size: 34,
                      color: Colors.amber,
                    ),
                  ),
                ),
            ],
          ),
          const SizedBox(height: 16),
          TextField(
            controller: _comment,
            maxLines: 3,
            decoration: const InputDecoration(
              hintText: 'Conta-nos como correu (opcional)...',
            ),
          ),
          const SizedBox(height: 16),
          PressScale(child: FilledButton(
            onPressed: _rating == 0 || _submitting ? null : _submit,
            style: FilledButton.styleFrom(
              backgroundColor: AppTheme.action,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 14),
              shape: const RoundedRectangleBorder(borderRadius: BorderRadius.all(Radius.circular(6))),
            ),
            child: Text(
              _submitting
                  ? 'A enviar...'
                  : isEditing
                      ? 'Guardar alterações'
                      : 'Enviar avaliação',
            ),
          )),
        ],
      ),
    );
  }
}
