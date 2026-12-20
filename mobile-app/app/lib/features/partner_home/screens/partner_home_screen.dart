import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:flutter/material.dart';
import 'package:copo_dagua_app/features/messages/team_messages.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/auth/auth_controller.dart';
import '../../../core/models/models.dart';
import '../../../core/partner_app/partner_analytics.dart';
import '../../../core/partner_app/partner_app_providers.dart';
import '../../../core/partner_profile/partner_completion.dart';
import '../../../core/partners/partner_pro.dart';
import '../../../core/supabase/supabase_config.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/widgets/estrela.dart' show Estrela;
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/line_tabs.dart';
import '../../../shared/widgets/opening_hours.dart' show OpeningHours, weekdayNamesPt;
import '../../../shared/widgets/page_hero_card.dart';
import '../../../shared/widgets/partner_bottom_nav.dart';
import '../../../shared/widgets/partner_notification_bell.dart';
import '../../../shared/widgets/pay_alert_card.dart' show SoftPill, SoftTone;
import '../../../shared/widgets/section_frame.dart' show FrameEmpty;
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/v2_kit.dart';
import '../../partner_bookings/widgets/request_row.dart' show requestDateLabel;
import '../../partner_pro/partner_terms_screen.dart' show partnerTermsProvider, PartnerTerms;
import '../widgets/partner_invite_card.dart';
import '../widgets/partner_profile_progress.dart';

/// Início do parceiro (pedido do Rafael, 2026-12-20, mockups «01 Início» e
/// «00 Início, perfil por completar» do canvas «Parceiro · Início, Ganhos,
/// Mensagens e Perfil»). Antes de verificado: o cartão «O TEU PERFIL»
/// ([PartnerProfileProgress]). Depois: o Premium (para quem não tem),
/// «PARA FAZER», as abas Pedidos / Confirmados / Concluídos, «ESTA
/// SEMANA», «NÚMEROS», «A TUA PÁGINA» e o convite a outros parceiros.
class PartnerHomeScreen extends ConsumerStatefulWidget {
  const PartnerHomeScreen({super.key});

  @override
  ConsumerState<PartnerHomeScreen> createState() => _PartnerHomeScreenState();
}

const _months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

class _PartnerHomeScreenState extends ConsumerState<PartnerHomeScreen> {
  int _tab = 0;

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
                const _PremiumCard(),
                _TodoSection(requests: toAnswer, reviews: reviews),
                const SizedBox(height: 20),
                _OrdersTabs(all: all, today: today, tab: _tab, onTab: (i) => setState(() => _tab = i)),
                const SizedBox(height: 28),
                _WeekSection(all: all, today: today),
                const SizedBox(height: 28),
                const _NumbersSection(),
                const SizedBox(height: 28),
                _YourPage(completion: completion),
                const SizedBox(height: 20),
                const PartnerInviteCard(compact: true),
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

/// O Premium, logo antes do «Para fazer» (pedido 2026-12-19), só para quem
/// ainda não o tem.
class _PremiumCard extends ConsumerWidget {
  const _PremiumCard();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final pro = ref.watch(myPartnerProProvider).value;
    if (pro == null || !pro.enabled || pro.active) return const SizedBox.shrink();
    final t = ref.watch(partnerTermsProvider).value ?? const PartnerTerms();
    String pct(double v) => v % 1 == 0 ? v.toStringAsFixed(0) : v.toStringAsFixed(1).replaceAll('.', ',');
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: HeroGreenCard(
        kicker: 'Premium',
        title: 'Taxa de ${pct(t.proPct)} % em vez de ${pct(t.pct)} %',
        text: pro.trialAvailable && pro.trialMonths > 0
            ? 'O destaque mais barato e ${pro.trialMonths} ${pro.trialMonths == 1 ? 'mês grátis' : 'meses grátis'}'
            : 'E o destaque mais barato',
        cta: 'Ver o Premium',
        reaction: Estrela.fixe,
        onTap: () => context.push('/partner-pro'),
      ),
    );
  }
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

/// Os 4 passos de um pedido (Pedido, Proposta, Sinal, Confirmado): traço 4,
/// verde o que está feito.
class _Steps extends StatelessWidget {
  final int done;
  const _Steps(this.done);

  @override
  Widget build(BuildContext context) => Row(children: [
        for (var i = 0; i < 4; i++) ...[
          if (i > 0) const SizedBox(width: 4),
          Expanded(
            child: Container(
              height: 4,
              decoration: BoxDecoration(color: i < done ? AppTheme.action : const Color(0xFFE0E0E0), borderRadius: BorderRadius.circular(2)),
            ),
          ),
        ],
      ]);
}

/// Pedidos / Confirmados / Concluídos (mockup «01 Início»): no máximo 4 de
/// cada e «Ver os pedidos todos».
class _OrdersTabs extends StatelessWidget {
  final List<Booking> all;
  final DateTime today;
  final int tab;
  final ValueChanged<int> onTab;
  const _OrdersTabs({required this.all, required this.today, required this.tab, required this.onTab});

  @override
  Widget build(BuildContext context) {
    final open = all
        .where((b) => b.status == BookingStatus.novo || b.status == BookingStatus.emAnalise || b.status == BookingStatus.aceite)
        .toList()
      ..sort((a, b) => a.eventDate.compareTo(b.eventDate));
    final confirmed = all.where((b) => b.status == BookingStatus.confirmado && !b.eventDate.isBefore(today)).toList()
      ..sort((a, b) => a.eventDate.compareTo(b.eventDate));
    final finished = all
        .where((b) => b.status == BookingStatus.concluido || (b.status == BookingStatus.confirmado && b.eventDate.isBefore(today)))
        .toList()
      ..sort((a, b) => b.eventDate.compareTo(a.eventDate));
    final lists = [open, confirmed, finished];
    final list = lists[tab];
    (String, SoftTone, int) state(Booking b) => switch (b.status) {
          BookingStatus.novo when !b.proposalSent => ('Por responder', SoftTone.pending, 1),
          BookingStatus.novo || BookingStatus.emAnalise => ('Proposta enviada', SoftTone.info, 2),
          BookingStatus.aceite => ('À espera do sinal', SoftTone.pending, 3),
          BookingStatus.confirmado when b.eventDate.isBefore(today) => ('Concluído', SoftTone.green, 4),
          BookingStatus.confirmado => ('Confirmada', SoftTone.green, 4),
          BookingStatus.concluido => ('Concluído', SoftTone.green, 4),
          BookingStatus.recusado => ('Recusado', SoftTone.urgent, 1),
        };
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      LineTabs(
        margin: 0,
        tabs: [
          LineTab('Pedidos', count: open.length),
          LineTab('Confirmados', count: confirmed.length),
          LineTab('Concluídos', count: finished.length),
        ],
        selected: tab,
        onSelect: onTab,
      ),
      if (list.isEmpty)
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 20),
          child: Text(
            ['Sem pedidos abertos. Avisamos-te quando chegar um.', 'Ainda sem reservas confirmadas.', 'Ainda sem eventos concluídos.'][tab],
            style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted),
          ),
        ),
      for (final b in list.take(4))
        Builder(builder: (context) {
          final (label, tone, steps) = state(b);
          return _Row(
            lead: V2Avatar(b.clientName, size: 44, imageUrl: b.clientAvatarUrl),
            title: b.clientName,
            sub: _meta(b),
            below: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              SoftPill(label, tone),
              const SizedBox(height: 8),
              _Steps(steps),
            ]),
            onTap: () => context.push('/partner-requests/${b.id}', extra: b),
          );
        }),
      const SizedBox(height: 12),
      _Outline44('Ver os pedidos todos', onTap: () => context.push('/partner-requests')),
    ]);
  }
}

class _Outline44 extends StatelessWidget {
  final String label;
  final VoidCallback onTap;
  const _Outline44(this.label, {required this.onTap});

  @override
  Widget build(BuildContext context) => SnappyTap(
        onTap: onTap,
        semanticLabel: label,
        child: Container(
          height: 44,
          alignment: Alignment.center,
          decoration: ShapeDecoration(
            color: Colors.white,
            shape: RoundedSuperellipseBorder(
              borderRadius: const BorderRadius.all(Radius.circular(AppRadius.button)),
              side: const BorderSide(color: AppTheme.ink, width: 1.5),
            ),
          ),
          child: Text(label, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: AppTheme.ink)),
        ),
      );
}

/// ESTA SEMANA: segunda a domingo, hoje num círculo verde 36 e um ponto
/// verde nos dias com eventos; por baixo, os eventos dos próximos 7 dias.
/// Tocar num dia abre o calendário.
class _WeekSection extends StatelessWidget {
  final List<Booking> all;
  final DateTime today;
  const _WeekSection({required this.all, required this.today});

  @override
  Widget build(BuildContext context) {
    final monday = today.subtract(Duration(days: today.weekday - 1));
    final confirmed = all.where((b) => b.status == BookingStatus.confirmado).toList();
    bool busy(DateTime d) => confirmed.any((b) => b.eventDate.year == d.year && b.eventDate.month == d.month && b.eventDate.day == d.day);
    final next = confirmed.where((b) => !b.eventDate.isBefore(today) && b.eventDate.isBefore(today.add(const Duration(days: 7)))).toList()
      ..sort((a, b) => a.eventDate.compareTo(b.eventDate));
    const letters = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
    const short = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      const BigTitle('Esta semana'),
      const SizedBox(height: 12),
      SnappyTap(
        onTap: () => context.push('/partner-calendar'),
        semanticLabel: 'Ver o calendário',
        child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
          for (var i = 0; i < 7; i++)
            Builder(builder: (_) {
              final d = monday.add(Duration(days: i));
              final on = d == today;
              return Column(children: [
                Text(letters[i], style: const TextStyle(fontSize: 11, color: AppTheme.inkMuted)),
                const SizedBox(height: 4),
                Container(
                  width: 36,
                  height: 36,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(color: on ? AppTheme.action : null, shape: BoxShape.circle),
                  child: Text('${d.day}',
                      style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: on ? Colors.white : AppTheme.ink)),
                ),
                const SizedBox(height: 4),
                Container(
                  width: 5,
                  height: 5,
                  decoration: BoxDecoration(color: busy(d) ? AppTheme.action : Colors.transparent, shape: BoxShape.circle),
                ),
              ]);
            }),
        ]),
      ),
      for (final b in next.take(4))
        _Row(
          lead: SizedBox(
            width: 44,
            child: Column(children: [
              Text('${b.eventDate.day}', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              Text(short[b.eventDate.weekday - 1], style: const TextStyle(fontSize: 11, color: AppTheme.inkMuted)),
            ]),
          ),
          title: [b.eventType.label, if (b.people != null) '${b.people} pessoas'].join(', '),
          sub: [
            if (b.eventDate.hour != 0 || b.eventDate.minute != 0)
              '${b.eventDate.hour.toString().padLeft(2, '0')}:${b.eventDate.minute.toString().padLeft(2, '0')}',
            b.clientName,
          ].join(', '),
          trailing: const Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted),
          onTap: () => context.push('/partner-requests/${b.id}', extra: b),
        ),
      _Row(
        lead: const SizedBox.shrink(),
        title: 'Ver o calendário',
        sub: next.isEmpty ? 'Sem eventos nos próximos 7 dias' : 'Todos os teus eventos',
        trailing: const Icon(Hi.chevronRight, size: 18, color: AppTheme.inkMuted),
        line: false,
        onTap: () => context.push('/partner-calendar'),
      ),
    ]);
  }
}

/// Tempo médio entre um pedido chegar e a primeira proposta, nos últimos 30
/// dias (`null` sem pedidos respondidos).
final _responseTimeProvider = FutureProvider.autoDispose<Duration?>((ref) async {
  final id = ref.watch(authControllerProvider.select((s) => s.profile?.id));
  if (id == null) return null;
  final since = DateTime.now().subtract(const Duration(days: 30)).toUtc().toIso8601String();
  try {
    final reqs = await supabase.from('quote_requests').select('id, created_at').eq('partner_id', id).gte('created_at', since);
    if ((reqs as List).isEmpty) return null;
    final props = await supabase
        .from('proposals')
        .select('quote_request_id, created_at')
        .eq('partner_id', id)
        .inFilter('quote_request_id', [for (final r in reqs) (r as Map)['id']]);
    final first = <String, DateTime>{};
    for (final p in (props as List).cast<Map>()) {
      final at = DateTime.parse('${p['created_at']}');
      final k = '${p['quote_request_id']}';
      if (first[k] == null || at.isBefore(first[k]!)) first[k] = at;
    }
    final waits = <Duration>[
      for (final r in reqs.cast<Map>())
        if (first['${r['id']}'] != null) first['${r['id']}']!.difference(DateTime.parse('${r['created_at']}')),
    ];
    if (waits.isEmpty) return null;
    final total = waits.fold<int>(0, (s, d) => s + d.inMinutes);
    return Duration(minutes: total ~/ waits.length);
  } catch (_) {
    return null;
  }
});

String _durationLabel(Duration d) {
  if (d.inMinutes < 60) return '${d.inMinutes.clamp(1, 59)} min';
  if (d.inHours < 48) return '${d.inHours} h';
  return '${d.inDays} dias';
}

/// NÚMEROS (mockup «01 Início»): 2 por linha, sem caixas, com a linha fina.
/// As visitas ao perfil são do Premium: sem ele, «Só no Premium» (pedido
/// 2026-12-20).
class _NumbersSection extends ConsumerWidget {
  const _NumbersSection();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final s = ref.watch(partnerAnalyticsProvider(AnalyticsPeriod.month)).value;
    final resp = ref.watch(_responseTimeProvider).value;
    final pro = ref.watch(myPartnerProProvider).value;
    final views = ref.watch(partnerProStatsProvider).value;
    final isPro = pro?.active ?? false;
    final dReq = (s?.requests ?? 0) - (s?.previousRequests ?? 0);
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      const BigTitle('Números'),
      const SizedBox(height: 4),
      Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Expanded(
          child: _Num('PEDIDOS EM 30 DIAS', '${s?.requests ?? 0}',
              dReq == 0 ? 'igual aos 30 dias antes' : '${dReq > 0 ? 'mais' : 'menos'} ${dReq.abs()} do que nos 30 dias antes',
              onTap: () => context.push('/partner-stats')),
        ),
        const SizedBox(width: 12),
        Expanded(child: _Num('RESPONDES EM', resp == null ? '—' : _durationLabel(resp), 'média dos últimos 30 dias')),
      ]),
      Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Expanded(
          child: _Num(
            'NOTA',
            s?.averageRating == null ? '—' : s!.averageRating!.toStringAsFixed(1).replaceAll('.', ','),
            s == null || s.reviewCount == 0 ? 'ainda sem avaliações' : '${s.reviewCount} ${s.reviewCount == 1 ? 'avaliação' : 'avaliações'}',
            onTap: () => context.push('/partner-reviews'),
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: isPro
              ? _Num('VISITAS AO PERFIL', '${views?.views30d ?? 0}', 'nos últimos 30 dias', onTap: () => context.push('/partner-stats'))
              : _Num('VISITAS AO PERFIL', null, 'Só no Premium', onTap: () => context.push('/partner-pro')),
        ),
      ]),
    ]);
  }
}

class _Num extends StatelessWidget {
  final String label;
  final String? value; // null: bloqueado (Premium)
  final String sub;
  final VoidCallback? onTap;
  const _Num(this.label, this.value, this.sub, {this.onTap});

  @override
  Widget build(BuildContext context) {
    final box = Container(
      padding: const EdgeInsets.symmetric(vertical: 12),
      decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppTheme.line))),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(label, style: const TextStyle(fontSize: 11, letterSpacing: 0.5, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
        const SizedBox(height: 2),
        if (value == null)
          const SizedBox(height: 30, child: Align(alignment: Alignment.centerLeft, child: Icon(Hi.lockClosed, size: 22, color: AppTheme.ink)))
        else
          Text(value!,
              style: const TextStyle(fontSize: 24, height: 1.25, fontWeight: FontWeight.w700, color: AppTheme.ink, fontFeatures: [FontFeature.tabularFigures()])),
        Text(sub, maxLines: 2, style: const TextStyle(fontSize: 11, color: AppTheme.inkMuted)),
      ]),
    );
    return onTap == null ? box : SnappyTap(onTap: onTap, child: box);
  }
}

/// Os números de «A tua página»: menus, extras e fotos.
final _myPageCountsProvider = FutureProvider.autoDispose<({int menus, int extras, int photos, OpeningHours? hours})>((ref) async {
  final id = ref.watch(authControllerProvider.select((s) => s.profile?.id));
  if (id == null) return (menus: 0, extras: 0, photos: 0, hours: null);
  try {
    final r = await Future.wait([
      supabase.from('partner_service_packages').select('id').eq('partner_id', id),
      supabase.from('partner_service_extras').select('id').eq('partner_id', id),
      supabase.from('partner_portfolio_items').select('id').eq('partner_id', id).eq('media_type', 'image'),
      supabase.from('partner_profiles').select('opening_hours').eq('id', id).maybeSingle(),
    ]);
    return (
      menus: (r[0] as List).length,
      extras: (r[1] as List).length,
      photos: (r[2] as List).length,
      hours: OpeningHours.fromJson((r[3] as Map?)?['opening_hours']),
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
