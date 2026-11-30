import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

import '../../../core/models/models.dart';
import '../../../core/supabase/supabase_config.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/hero_icons.dart';
import '../../../shared/text_case.dart';
import '../../../shared/widgets/sized_network_image.dart';
import '../../../shared/widgets/snappy_tap.dart';

/// Um evento público onde o parceiro tem uma reserva (migração 247).
class PartnerPublicEvent {
  final String id;
  final EventType type;
  final String name;
  final DateTime? date;
  final String? time;
  final String? location;
  final String? cover;
  final bool upcoming;

  const PartnerPublicEvent({
    required this.id,
    required this.type,
    required this.name,
    required this.date,
    required this.time,
    required this.location,
    required this.cover,
    required this.upcoming,
  });

  factory PartnerPublicEvent.fromRow(Map<String, dynamic> r) {
    final n1 = (r['partner_name_1'] as String?)?.trim() ?? '';
    final n2 = (r['partner_name_2'] as String?)?.trim() ?? '';
    final type = EventType.fromDb(r['event_type'] as String?);
    return PartnerPublicEvent(
      id: r['wedding_id'] as String,
      type: type,
      name: n2.isEmpty ? (n1.isEmpty ? type.label : n1) : '$n1 & $n2',
      date: DateTime.tryParse(r['wedding_date'] as String? ?? ''),
      time: r['ceremony_time'] as String?,
      location: r['location'] as String?,
      cover: r['cover_photo_url'] as String?,
      upcoming: r['upcoming'] == true,
    );
  }
}

/// Eventos públicos do parceiro; vazio se a migração 247 ainda não correu.
final partnerPublicEventsProvider =
    FutureProvider.autoDispose.family<List<PartnerPublicEvent>, String>((ref, partnerId) async {
  try {
    final rows = await supabase.rpc('partner_public_events', params: {'p_partner': partnerId}) as List;
    final list = [for (final r in rows.cast<Map<String, dynamic>>()) PartnerPublicEvent.fromRow(r)];
    list.sort((a, b) {
      if (a.date == null || b.date == null) return 0;
      return a.upcoming ? a.date!.compareTo(b.date!) : b.date!.compareTo(a.date!);
    });
    return list;
  } on PostgrestException {
    return const [];
  }
});

const _wd = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const _mo = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/// «EVENTOS QUE VÊM AÍ (N)» e «JÁ ESTEVE EM (N)» na página do parceiro
/// (pedido 2026-11-30, à maneira do Shotgun): uma linha por evento (capa 64
/// com cantos 16, nome 16, data 13 e a seta), que abre o evento. Sem
/// eventos, não aparece.
class PartnerPublicEvents extends ConsumerWidget {
  final String partnerId;
  const PartnerPublicEvents({super.key, required this.partnerId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final all = ref.watch(partnerPublicEventsProvider(partnerId)).value ?? const <PartnerPublicEvent>[];
    final next = [for (final e in all) if (e.upcoming) e];
    final past = [for (final e in all) if (!e.upcoming) e];
    if (all.isEmpty) return const SizedBox.shrink();
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      if (next.isNotEmpty) _Section(title: 'Eventos que vêm aí', events: next.take(5).toList(), count: next.length),
      if (past.isNotEmpty) _Section(title: 'Já esteve em', events: past.take(5).toList(), count: past.length),
    ]);
  }
}

class _Section extends StatelessWidget {
  final String title;
  final List<PartnerPublicEvent> events;
  final int count;
  const _Section({required this.title, required this.events, required this.count});

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Container(height: 2, margin: const EdgeInsets.only(top: 24, bottom: 16), color: AppTheme.sectionLine),
          Text('${title.toUpperCase()} ($count)',
              style: const TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
          const SizedBox(height: 12),
          for (final (i, e) in events.indexed) _Row(event: e, first: i == 0),
        ]),
      );
}

class _Row extends StatelessWidget {
  final PartnerPublicEvent event;
  final bool first;
  const _Row({required this.event, required this.first});

  @override
  Widget build(BuildContext context) {
    final d = event.date;
    final when = [
      if (d != null) '${_wd[d.weekday - 1]}, ${d.day} ${_mo[d.month - 1]} ${d.year}',
      if (event.time != null && event.time!.isNotEmpty) event.time!.substring(0, event.time!.length.clamp(0, 5)),
      if (event.location != null && event.location!.isNotEmpty) event.location!,
    ].join(', ');
    return SnappyTap(
      onTap: () => context.push('/evento/${event.id}'),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 10),
        decoration: BoxDecoration(border: first ? null : const Border(top: BorderSide(color: AppTheme.line))),
        child: Row(children: [
          ClipRSuperellipse(
            borderRadius: BorderRadius.circular(16),
            child: SizedBox(
              width: 64,
              height: 64,
              child: event.cover == null
                  ? Container(
                      color: const Color(0xFF3A3733),
                      alignment: Alignment.center,
                      child: const Icon(Hi.calendar, size: 24, color: Colors.white),
                    )
                  : SizedNetworkImage(event.cover!, fit: BoxFit.cover),
            ),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(capFirst(event.name),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
              if (when.isNotEmpty)
                Text(when, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
            ]),
          ),
          const Icon(Hi.chevronRight, size: 16, color: AppTheme.inkMuted),
        ]),
      ),
    );
  }
}
