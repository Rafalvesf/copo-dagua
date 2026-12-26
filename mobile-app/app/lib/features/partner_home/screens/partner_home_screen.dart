import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:flutter/material.dart';
import 'package:copo_dagua_app/features/messages/team_messages.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/auth/auth_controller.dart';
import '../../../core/models/models.dart';
import '../../../core/partner_app/partner_app_providers.dart';
import '../../../core/partner_profile/partner_completion.dart';
import '../../../core/partners/partner_pro.dart';
import '../../../core/supabase/supabase_config.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/widgets/estrela.dart' show Estrela;
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/line_tabs.dart' show BigTitle, TabCount;
import '../../../shared/widgets/opening_hours.dart' show OpeningHours, weekdayNamesPt;
import '../../../shared/widgets/partner_bottom_nav.dart';
import '../../../shared/widgets/partner_notification_bell.dart';
import '../../../shared/widgets/pay_alert_card.dart' show SoftPill, SoftTone;
import '../../../shared/widgets/section_frame.dart' show FrameEmpty;
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/v2_kit.dart';
import '../../partner_bookings/widgets/request_row.dart' show requestDateLabel;
import '../widgets/partner_invite_card.dart';
import '../../partner_payments/screens/partner_earnings_screen.dart' show earningPaymentsProvider, EarningPayment;
import '../../../shared/money.dart' show euros;
import '../../../shared/widgets/page_kit.dart' show KitPage, KitHeader, KitTitle;
import '../widgets/partner_profile_progress.dart';

/// Início do parceiro (pedido do Rafael, 2026-12-20, mockups «01 Início» e
/// «00 Início, perfil por completar» do canvas «Parceiro · Início, Ganhos,
/// Mensagens e Perfil»). Antes de verificado: o cartão «O TEU PERFIL»
/// ([PartnerProfileProgress]). Depois (mockup 37, 2026-12-26): «ESTA
/// SEMANA» com as reservas do dia escolhido e as pessoas, «PARA FAZER» e os
/// atalhos Ganhos, Plano, Convidar e A tua página, que abrem o detalhe.
class PartnerHomeScreen extends ConsumerStatefulWidget {
  const PartnerHomeScreen({super.key});

  @override
  ConsumerState<PartnerHomeScreen> createState() => _PartnerHomeScreenState();
}

const _months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

class _PartnerHomeScreenState extends ConsumerState<PartnerHomeScreen> {
  @override
  Widget build(BuildContext context) {
    final profile = ref.watch(authControllerProvider).profile;
    final firstName = profile?.fullName.split(' ').first ?? '';
    final business = profile?.businessName ?? '';
    final all = ref.watch(partnerBookingsProvider(null)).value ?? const <Booking>[];
    final today = DateTime(DateTime.now().year, DateTime.now().month, DateTime.now().day);
    final toAnswer = all.where((b) => b.status == BookingStatus.novo && !b.proposalSent).toList()
      ..sort((a, b) => a.eventDate.compareTo(b.eventDate));
    final reviews = (ref.watch(partnerReviewsProvider).value ?? const <Review>[]).where((r) => r.response == null).toList();
    final completion = ref.watch(partnerCompletionProvider).value;
    final published = completion?.published ?? profile?.partnerProfileStatus == 'published';
    final todo = published ? toAnswer.length + reviews.length : (completion?.missing ?? 0);
    final now = DateTime.now();
    final subtitle = !published
        ? 'Falta pouco para receberes pedidos'
        : '${weekdayNamesPt[now.weekday - 1]} ${now.day} ${_months[now.month - 1]}, '
            '${todo == 0 ? 'nada à tua espera' : '$todo ${todo == 1 ? 'coisa' : 'coisas'} à tua espera'}';

    return GradientScaffold(
      background: AppBackground.subtle,
      body: Stack(
        children: [
          ListView(
            padding: const EdgeInsets.fromLTRB(20, 20, 20, 140).add(EdgeInsets.only(top: MediaQuery.paddingOf(context).top)),
            children: [
              _Header(business: business, logoUrl: profile?.avatarUrl),
              const SizedBox(height: 16),
              const TeamBannerCard(padding: EdgeInsets.only(bottom: 16)),
              Text(firstName.isEmpty ? 'Olá!' : 'Olá, $firstName!',
                  style: const TextStyle(fontSize: 28, height: 34 / 28, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              const SizedBox(height: 2),
              Text(subtitle, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              const SizedBox(height: 20),
              if (!published && completion != null)
                PartnerProfileProgress(completion: completion)
              else if (published) ...[
                // Mockup 37 (pedido 2026-12-26): só o do dia — a semana com
                // as reservas do dia escolhido, o «Para fazer» e os atalhos
                // que abrem o detalhe.
                _DaySection(all: all, today: today),
                const SizedBox(height: 8),
                _TodoSection(requests: toAnswer, reviews: reviews),
                const SizedBox(height: 24),
                _Shortcuts(completion: completion),
              ],
            ],
          ),
          const Positioned(left: 0, right: 0, bottom: 0, child: PartnerBottomNav(current: PartnerTab.home)),
        ],
      ),
    );
  }
}

/// Topo: o logótipo quadrado 32 e o nome 16; à direita o QR, o sino e o ⋯.
class _Header extends ConsumerWidget {
  final String business;
  final String? logoUrl;
  const _Header({required this.business, required this.logoUrl});

  @override
  Widget build(BuildContext context, WidgetRef ref) => Row(children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(6),
          child: SizedBox(
            width: 32,
            height: 32,
            child: logoUrl == null || logoUrl!.isEmpty
                ? ColoredBox(
                    color: AppTheme.ink,
                    child: Center(
                      child: Text(V2Avatar.initials(business.isEmpty ? '?' : business),
                          style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Colors.white)),
                    ),
                  )
                : Image.network(logoUrl!, fit: BoxFit.cover, errorBuilder: (a, b, c) => const ColoredBox(color: AppTheme.inset)),
          ),
        ),
        const SizedBox(width: 8),
        Expanded(
          child: Text(business,
              maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        ),
        V2RoundButton(icon: Hi.qrCode, tooltip: 'Entrada e cobrar', onTap: () => context.push('/entrada')),
        const PartnerNotificationBell(),
        IslandMenuButton<String>(
          tooltip: 'Mais opções',
          onSelected: (value) {
            if (value == 'logout') {
              ref.read(authControllerProvider.notifier).logout();
            } else {
              context.push(value);
            }
          },
          itemBuilder: (context) => const [
            PopupMenuItem(value: '/settings', child: Text('Definições')),
            PopupMenuItem(value: 'logout', child: Text('Terminar sessão')),
          ],
          child: const IgnorePointer(child: V2RoundButton(icon: Hi.ellipsisHorizontal, tooltip: 'Mais opções')),
        ),
      ]);
}

/// Título de secção 22 com o número no círculo (mockup: «PARA FAZER ③»).
class _Title extends StatelessWidget {
  final String text;
  final int? count;
  const _Title(this.text, {this.count});

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(top: 28, bottom: 4),
        child: Row(children: [
          BigTitle(text),
          if (count != null && count! > 0) ...[const SizedBox(width: 8), TabCount(count!)],
        ]),
      );
}

/// Botão 32 com cantos 6: verde ou com contorno.
class _Btn32 extends StatelessWidget {
  final String label;
  final bool outlined;
  final VoidCallback onTap;
  const _Btn32(this.label, {required this.onTap, this.outlined = false});

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        semanticLabel: label,
        child: Container(
          height: 32,
          padding: const EdgeInsets.symmetric(horizontal: 12),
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

/// Linha de lista: foto 44, nome 16, meta 13, [below] e [trailing].
class _Row extends StatelessWidget {
  final Widget lead;
  final String title;
  final String sub;
  final Widget? below;
  final Widget? trailing;
  final VoidCallback? onTap;
  final bool line;
  const _Row({required this.lead, required this.title, required this.sub, this.below, this.trailing, this.onTap, this.line = true});

  @override
  Widget build(BuildContext context) {
    final row = Container(
      padding: const EdgeInsets.symmetric(vertical: 12),
      decoration: BoxDecoration(border: line ? const Border(bottom: BorderSide(color: AppTheme.line)) : null),
      child: Row(children: [
        lead,
        const SizedBox(width: 12),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(title, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            const SizedBox(height: 2),
            Text(sub, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
            if (below != null) ...[const SizedBox(height: 6), below!],
          ]),
        ),
        if (trailing != null) ...[const SizedBox(width: 12), trailing!],
      ]),
    );
    return onTap == null ? row : SnappyTap(onTap: onTap, child: row);
  }
}

String _meta(Booking b) => [
      b.eventType.label,
      if (b.people != null) '${b.people} pessoas',
      requestDateLabel(b.eventDate),
    ].join(', ');

/// PARA FAZER: os pedidos por responder e as avaliações por responder.
class _TodoSection extends StatelessWidget {
  final List<Booking> requests;
  final List<Review> reviews;
  const _TodoSection({required this.requests, required this.reviews});

  @override
  Widget build(BuildContext context) {
    final n = requests.length + reviews.length;
    final today = DateTime(DateTime.now().year, DateTime.now().month, DateTime.now().day);
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      _Title('Para fazer', count: n),
      if (n == 0)
        const FrameEmpty(title: 'Está tudo tratado', text: 'Pedidos respondidos e avaliações em dia.', reaction: Estrela.piscar),
      for (final b in requests.take(4))
        _Row(
          lead: V2Avatar(b.clientName, size: 44, imageUrl: b.clientAvatarUrl),
          title: b.clientName,
          sub: _meta(b),
          below: Builder(builder: (_) {
            final days = DateTime(b.eventDate.year, b.eventDate.month, b.eventDate.day).difference(today).inDays;
            if (days <= 3) {
              return SoftPill(days <= 0 ? 'O evento é hoje' : days == 1 ? 'O evento é amanhã' : 'O evento é daqui a $days dias', SoftTone.urgent);
            }
            return const SoftPill('Por responder', SoftTone.pending);
          }),
          trailing: _Btn32('Responder', onTap: () => context.push('/partner-requests/${b.id}', extra: b)),
          onTap: () => context.push('/partner-requests/${b.id}', extra: b),
        ),
      for (final r in reviews.take(2))
        _Row(
          lead: V2Avatar(r.coupleDisplayName, size: 44),
          title: r.coupleDisplayName,
          sub: 'Avaliou com ${r.rating} ${r.rating == 1 ? 'estrela' : 'estrelas'}',
          trailing: _Btn32('Responder', outlined: true, onTap: () => context.push('/partner-reviews')),
          onTap: () => context.push('/partner-reviews'),
        ),
    ]);
  }
}

/// Os números de «A tua página»: menus, extras e fotos.
final _myPageCountsProvider = FutureProvider.autoDispose<({int menus, int extras, int photos, OpeningHours? hours})>((ref) async {
  final id = ref.watch(authControllerProvider.select((s) => s.profile?.id));
  if (id == null) return (menus: 0, extras: 0, photos: 0, hours: null);
  try {
    final menus = await supabase.from('partner_service_packages').select('id').eq('partner_id', id);
    final extras = await supabase.from('partner_service_extras').select('id').eq('partner_id', id);
    final photos = await supabase.from('partner_portfolio_items').select('id').eq('partner_id', id).eq('media_type', 'image');
    final row = await supabase.from('partner_profiles').select('opening_hours').eq('id', id).maybeSingle();
    return (
      menus: menus.length,
      extras: extras.length,
      photos: photos.length,
      hours: OpeningHours.fromJson(row?['opening_hours']),
    );
  } catch (_) {
    return (menus: 0, extras: 0, photos: 0, hours: null);
  }
});

/// A TUA PÁGINA: as linhas com o nome, o valor por baixo e a seta.
class _YourPage extends ConsumerWidget {
  final PartnerCompletion? completion;
  const _YourPage({required this.completion});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(authControllerProvider).profile;
    final n = ref.watch(_myPageCountsProvider).value;
    final pro = ref.watch(myPartnerProProvider).value;
    final c = completion;
    final menus = n == null
        ? null
        : c?.pricingMode == 'quote_only' && (n.menus == 0)
            ? 'Por orçamento'
            : '${n.menus} ${n.menus == 1 ? 'menu' : 'menus'}, ${n.extras} ${n.extras == 1 ? 'extra' : 'extras'}';
    final rows = <(String, String?, String)>[
      if (profile != null) ('Ver como os clientes', null, '/parceiro/${profile.id}'),
      ('Menus e preços', menus, '/partner-pricing'),
      ('Fotos', n == null ? null : '${n.photos} ${n.photos == 1 ? 'foto' : 'fotos'}', '/partner-portfolio'),
      ('Horário e disponibilidade', n?.hours?.nowLabel(), '/partner-availability'),
      ('Localização', c == null ? null : (c.nationwide ? 'Todo o país' : c.city), '/partner-location'),
      ('Dados do negócio', 'Nome, descrição e NIF', '/partner-business-info'),
      ('Cancelamento', 'A tua regra', '/partner-cancellation'),
      (
        'Loja',
        pro == null
            ? 'Produtos'
            : pro.active
                ? '${pro.products} ${pro.products == 1 ? 'produto' : 'produtos'}'
                : '${pro.products} de ${pro.freeShopProducts} produtos',
        '/partner-shop'
      ),
    ];
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      const BigTitle('A tua página'),
      const SizedBox(height: 4),
      for (var i = 0; i < rows.length; i++)
        SnappyTap(
          onTap: () => context.push(rows[i].$3),
          child: Container(
            constraints: const BoxConstraints(minHeight: 56),
            padding: const EdgeInsets.symmetric(vertical: 12),
            decoration: BoxDecoration(border: i == rows.length - 1 ? null : const Border(bottom: BorderSide(color: AppTheme.line))),
            child: Row(children: [
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Text(rows[i].$1, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                  if (rows[i].$2 != null && rows[i].$2!.isNotEmpty) ...[
                    const SizedBox(height: 2),
                    Text(rows[i].$2!, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                  ],
                ]),
              ),
              const Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted),
            ]),
          ),
        ),
    ]);
  }
}


/// ESTA SEMANA (mockup 37): segunda a domingo, o dia escolhido num círculo
/// verde (hoje ao abrir) e um ponto nos dias com reservas; por baixo, as
/// reservas desse dia com a hora e as pessoas, e o total de pessoas.
class _DaySection extends StatefulWidget {
  final List<Booking> all;
  final DateTime today;
  const _DaySection({required this.all, required this.today});

  @override
  State<_DaySection> createState() => _DaySectionState();
}

class _DaySectionState extends State<_DaySection> {
  late DateTime _day = widget.today;

  static const _letters = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  static const _names = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'];

  bool _same(DateTime a, DateTime b) => a.year == b.year && a.month == b.month && a.day == b.day;

  String _hm(DateTime d) => '${d.hour.toString().padLeft(2, '0')}:${d.minute.toString().padLeft(2, '0')}';

  @override
  Widget build(BuildContext context) {
    final today = widget.today;
    final monday = today.subtract(Duration(days: today.weekday - 1));
    final confirmed = widget.all.where((b) => b.status == BookingStatus.confirmado).toList();
    final ofDay = confirmed.where((b) => _same(b.eventDate, _day)).toList()..sort((a, b) => a.eventDate.compareTo(b.eventDate));
    final people = ofDay.fold<int>(0, (s, b) => s + (b.people ?? 0));
    final now = DateTime.now();
    final label = _same(_day, today) ? 'Hoje, ${_names[_day.weekday - 1]}' : '${_names[_day.weekday - 1][0].toUpperCase()}${_names[_day.weekday - 1].substring(1)} ${_day.day}';
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      const BigTitle('Esta semana'),
      const SizedBox(height: 12),
      Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
        for (var i = 0; i < 7; i++)
          Builder(builder: (_) {
            final d = monday.add(Duration(days: i));
            final on = _same(d, _day);
            final busy = confirmed.any((b) => _same(b.eventDate, d));
            return SnappyTap(
              onTap: () => setState(() => _day = d),
              semanticLabel: '${_names[i]} ${d.day}',
              child: Column(children: [
                Text(_letters[i], style: const TextStyle(fontSize: 11, color: AppTheme.inkMuted)),
                const SizedBox(height: 4),
                Container(
                  width: 36,
                  height: 36,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(color: on ? AppTheme.action : null, shape: BoxShape.circle),
                  child: Text('${d.day}', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: on ? Colors.white : AppTheme.ink)),
                ),
                const SizedBox(height: 4),
                Container(
                  width: 5,
                  height: 5,
                  decoration: BoxDecoration(color: busy && !on ? AppTheme.action : Colors.transparent, shape: BoxShape.circle),
                ),
              ]),
            );
          }),
      ]),
      const SizedBox(height: 14),
      Row(children: [
        Expanded(child: Text(label, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink))),
        Text(ofDay.isEmpty ? 'Sem reservas' : '$people ${people == 1 ? 'pessoa' : 'pessoas'}',
            style: TextStyle(fontSize: ofDay.isEmpty ? 13 : 16, fontWeight: ofDay.isEmpty ? FontWeight.w600 : FontWeight.w700, color: ofDay.isEmpty ? AppTheme.inkMuted : AppTheme.ink)),
      ]),
      for (final b in ofDay)
        Opacity(
          opacity: b.eventDate.isBefore(now) ? 0.5 : 1,
          child: _Row(
            lead: SizedBox(
              width: 52,
              child: Text(_hm(b.eventDate), style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            ),
            title: b.clientName,
            sub: b.people == null ? b.eventType.label : '${b.people} pessoas',
            trailing: const Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted),
            onTap: () => context.push('/partner-requests/${b.id}', extra: b),
          ),
        ),
      Align(
        alignment: Alignment.centerLeft,
        child: SnappyTap(
          onTap: () => context.push('/partner-calendar'),
          semanticLabel: 'Ver a semana',
          child: const Padding(
            padding: EdgeInsets.symmetric(vertical: 12),
            child: Text('Ver a semana ›', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.action)),
          ),
        ),
      ),
    ]);
  }
}

/// Atalhos do Início (mockup 37): quadrados cinzentos que abrem o detalhe.
class _Shortcuts extends ConsumerWidget {
  final PartnerCompletion? completion;
  const _Shortcuts({required this.completion});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final pays = ref.watch(earningPaymentsProvider).value ?? const <EarningPayment>[];
    final now = DateTime.now();
    final month = pays.where((p) {
      final d = p.releasedAt ?? p.paidAt;
      return p.received && d != null && d.year == now.year && d.month == now.month;
    }).fold<double>(0, (s, p) => s + p.net);
    final pro = ref.watch(myPartnerProProvider).value;
    final premium = pro?.active ?? false;
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      Row(children: [
        Expanded(child: _Tile('Ganhos', euros(month), 'em ${_monthsLong[now.month - 1]}', () => context.push('/partner-ganhos'))),
        const SizedBox(width: 10),
        Expanded(child: _Tile('O teu plano', premium ? 'Premium' : 'Sem plano', 'ver as vantagens', () => context.push('/partner-pro'))),
      ]),
      const SizedBox(height: 10),
      Row(children: [
        Expanded(
          child: _Tile('Convidar', 'O teu link', 'e o QR', () => showIslandSheet<void>(
                context: context,
                builder: (c) => const Padding(padding: EdgeInsets.fromLTRB(20, 24, 20, 20), child: PartnerInviteCard()),
              )),
        ),
        const SizedBox(width: 10),
        Expanded(
          child: _Tile('A tua página', 'Ver e mudar', 'menus, fotos, horário', () => Navigator.of(context).push(MaterialPageRoute<void>(
                builder: (_) => GradientScaffold(
                  background: AppBackground.feed,
                  body: KitPage(pinnedBack: true, children: [
                    const KitHeader(),
                    const KitTitle('A tua página'),
                    const SizedBox(height: 12),
                    _YourPage(completion: completion),
                  ]),
                ),
              ))),
        ),
      ]),
    ]);
  }
}

const _monthsLong = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

class _Tile extends StatelessWidget {
  final String label;
  final String value;
  final String sub;
  final VoidCallback onTap;
  const _Tile(this.label, this.value, this.sub, this.onTap);

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        semanticLabel: '$label, $value',
        child: Container(
          constraints: const BoxConstraints(minHeight: 96),
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(color: AppTheme.inset, borderRadius: BorderRadius.circular(6)),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(children: [
              Expanded(
                child: Text(label.toUpperCase(),
                    style: const TextStyle(fontSize: 11, letterSpacing: 0.5, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
              ),
              const Icon(Hi.chevronRight, size: 16, color: AppTheme.inkMuted),
            ]),
            const SizedBox(height: 6),
            Text(value, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.ink)),
            const SizedBox(height: 2),
            Text(sub, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          ]),
        ),
      );
}
