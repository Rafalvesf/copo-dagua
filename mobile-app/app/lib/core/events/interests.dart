import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../supabase/supabase_config.dart';

/// «Interessado» nos eventos (migração 249, pedido 2026-12-07): um evento
/// público da À Nossa! ([external] falso) ou um evento real ([external]).
typedef InterestTarget = ({String id, bool external});

/// O que a página do evento mostra: quantos têm interesse, se eu marquei e
/// os amigos (até 3) com interesse.
class InterestSummary {
  final int total;
  final bool mine;
  final int friendsCount;
  final List<({String id, String name, String? avatarUrl})> friends;
  const InterestSummary({this.total = 0, this.mine = false, this.friendsCount = 0, this.friends = const []});

  /// «Ana e mais 2 têm interesse», «Ana tem interesse», «12 têm interesse».
  String? get line {
    if (friends.isNotEmpty) {
      final first = friends.first.name.trim().split(RegExp(r'\s+')).first;
      final more = friendsCount - 1;
      return more <= 0 ? '$first tem interesse' : '$first e mais $more têm interesse';
    }
    final others = total - (mine ? 1 : 0);
    if (others <= 0) return null;
    return others == 1 ? '1 pessoa tem interesse' : '$others têm interesse';
  }
}

final interestSummaryProvider = FutureProvider.autoDispose.family<InterestSummary, InterestTarget>((ref, t) async {
  try {
    final r = await supabase.rpc('event_interest_summary', params: {
      'p_event': t.external ? null : t.id,
      'p_external': t.external ? t.id : null,
    });
    if (r is! Map) return const InterestSummary();
    return InterestSummary(
      total: (r['total'] as num?)?.toInt() ?? 0,
      mine: r['mine'] == true,
      friendsCount: (r['friends_count'] as num?)?.toInt() ?? 0,
      friends: [
        for (final f in (r['friends'] as List? ?? const []).cast<Map>())
          (id: f['id'] as String, name: (f['name'] as String?) ?? '', avatarUrl: f['avatar_url'] as String?),
      ],
    );
  } catch (_) {
    return const InterestSummary();
  }
});

/// Os eventos em que eu marquei «Interessado» (ids), para o coração dos
/// cartões do Explorar.
final myInterestsProvider = FutureProvider<Set<String>>((ref) async {
  try {
    final rows = await supabase.from('event_interests').select('event_id, external_event_id') as List;
    return {
      for (final r in rows.cast<Map<String, dynamic>>()) ((r['event_id'] ?? r['external_event_id']) as String),
    };
  } catch (_) {
    return const {};
  }
});

/// Marca ou tira «Interessado».
Future<void> setInterest(InterestTarget t, bool on) async {
  final col = t.external ? 'external_event_id' : 'event_id';
  if (on) {
    await supabase.from('event_interests').insert({col: t.id});
  } else {
    await supabase.from('event_interests').delete().eq(col, t.id);
  }
}

/// Um evento da secção «Interessado em» do perfil.
class ProfileInterest {
  final bool external;
  final String id;
  final String? title;
  final DateTime? date;
  final String? time;
  final String? place;
  final String? cover;
  final bool free;
  const ProfileInterest({
    required this.external,
    required this.id,
    this.title,
    this.date,
    this.time,
    this.place,
    this.cover,
    this.free = true,
  });
}

final profileInterestsProvider = FutureProvider.autoDispose.family<List<ProfileInterest>, String>((ref, profileId) async {
  try {
    final rows = await supabase.rpc('profile_interests', params: {'p_profile': profileId}) as List;
    return [
      for (final r in rows.cast<Map<String, dynamic>>())
        ProfileInterest(
          external: r['kind'] == 'real',
          id: r['id'] as String,
          title: r['title'] as String?,
          date: DateTime.tryParse(r['starts_on'] as String? ?? ''),
          time: r['time_label'] as String?,
          place: r['place'] as String?,
          cover: r['cover_url'] as String?,
          free: r['is_free'] != false,
        ),
    ];
  } catch (_) {
    return const [];
  }
});
