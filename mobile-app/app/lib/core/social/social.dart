import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../events/events_providers.dart';
import '../supabase/supabase_config.dart';
import '../riverpod_cache.dart';

/// Perfil público e seguir (migração 183, mockup "Perfil" 2026-11-12).

class MiniPerson {
  final String id;
  final String name;
  final String? avatarUrl;
  const MiniPerson(this.id, this.name, this.avatarUrl);

  static List<MiniPerson> list(Object? v) => [
        for (final r in (v is List ? v : const []).cast<Map>())
          MiniPerson(r['id'] as String, (r['full_name'] as String?) ?? '', r['avatar_url'] as String?),
      ];
}

class PublicProfile {
  final String id;
  final String name;
  final String? username;
  final String? avatarUrl;
  final String? bio;
  final String? city;
  final bool isMe;
  final bool isPublic;
  final int followers;
  final int following;
  final int followingPeople;
  final int followingPartners;
  final int events;
  final bool iFollow;
  final bool followsMe;
  final List<MiniPerson> mutual;
  final int mutualCount;
  final List<PublicEvent> upcoming;

  const PublicProfile({
    required this.id,
    required this.name,
    this.username,
    this.avatarUrl,
    this.bio,
    this.city,
    this.isMe = false,
    this.isPublic = true,
    this.followers = 0,
    this.following = 0,
    this.followingPeople = 0,
    this.followingPartners = 0,
    this.events = 0,
    this.iFollow = false,
    this.followsMe = false,
    this.mutual = const [],
    this.mutualCount = 0,
    this.upcoming = const [],
  });

  factory PublicProfile.fromJson(Map<String, dynamic> j) => PublicProfile(
        id: j['id'] as String,
        name: (j['full_name'] as String?)?.trim().isNotEmpty == true ? j['full_name'] as String : 'Sem nome',
        username: j['username'] as String?,
        avatarUrl: j['avatar_url'] as String?,
        bio: j['bio'] as String?,
        city: j['city'] as String?,
        isMe: j['is_me'] == true,
        isPublic: j['profile_public'] != false,
        followers: (j['followers'] as num?)?.toInt() ?? 0,
        following: (j['following'] as num?)?.toInt() ?? 0,
        followingPeople: (j['following_people'] as num?)?.toInt() ?? 0,
        followingPartners: (j['following_partners'] as num?)?.toInt() ?? 0,
        events: (j['events'] as num?)?.toInt() ?? 0,
        iFollow: j['i_follow'] == true,
        followsMe: j['follows_me'] == true,
        mutual: MiniPerson.list(j['mutual']),
        mutualCount: (j['mutual_count'] as num?)?.toInt() ?? 0,
        upcoming: [
          for (final r in (j['upcoming'] is List ? j['upcoming'] as List : const []).cast<Map<String, dynamic>>())
            PublicEvent.fromRow(r),
        ],
      );

  /// "@sofiasilva · Lisboa"
  String get handleLine => [
        if (username != null && username!.isNotEmpty) '@$username',
        if (city != null && city!.isNotEmpty) city!,
      ].join(', ');
}

/// null antes da migração 183 (ou se a pessoa não existe).
final publicProfileProvider = FutureProvider.autoDispose.family<PublicProfile?, String>((ref, id) async {
  ref.staleWhileRevalidate();
  try {
    final r = await supabase.rpc('public_profile', params: {'p_id': id});
    if (r is! Map) return null;
    return PublicProfile.fromJson(Map<String, dynamic>.from(r));
  } catch (_) {
    return null;
  }
});

class FollowRow {
  final String id;
  final String name;
  final String? avatarUrl;
  final String subtitle;
  final bool iFollow;
  final bool isMe;
  const FollowRow(this.id, this.name, this.avatarUrl, this.subtitle, this.iFollow, this.isMe);
}

/// Quem [id] segue: 'people' ou 'partners'.
final followListProvider = FutureProvider.autoDispose.family<List<FollowRow>, (String, String)>((ref, k) async {
  ref.staleWhileRevalidate();
  try {
    final r = await supabase.rpc('follow_list', params: {'p_id': k.$1, 'p_kind': k.$2});
    return [
      for (final m in (r is List ? r : const []).cast<Map>())
        FollowRow(m['id'] as String, (m['name'] as String?) ?? '', m['avatar_url'] as String?,
            (m['subtitle'] as String?) ?? '', m['i_follow'] == true, m['is_me'] == true),
    ];
  } catch (_) {
    return const [];
  }
});

class PartnerFollowInfo {
  final int followers;
  final bool iFollow;
  final List<MiniPerson> friends;
  final int friendsCount;
  const PartnerFollowInfo({this.followers = 0, this.iFollow = false, this.friends = const [], this.friendsCount = 0});
}

final partnerFollowInfoProvider = FutureProvider.autoDispose.family<PartnerFollowInfo?, String>((ref, id) async {
  ref.staleWhileRevalidate();
  try {
    final r = await supabase.rpc('partner_follow_info', params: {'p_partner': id});
    if (r is! Map) return null;
    return PartnerFollowInfo(
      followers: (r['followers'] as num?)?.toInt() ?? 0,
      iFollow: r['i_follow'] == true,
      friends: MiniPerson.list(r['friends']),
      friendsCount: (r['friends_count'] as num?)?.toInt() ?? 0,
    );
  } catch (_) {
    return null;
  }
});

Future<void> followPerson(String id, bool follow) async {
  final me = supabase.auth.currentUser?.id;
  if (me == null) return;
  if (follow) {
    await supabase.from('follows').insert({'follower_id': me, 'profile_id': id});
  } else {
    await supabase.from('follows').delete().eq('follower_id', me).eq('profile_id', id);
  }
}

Future<void> followPartner(String id, bool follow) async {
  final me = supabase.auth.currentUser?.id;
  if (me == null) return;
  if (follow) {
    await supabase.from('follows').insert({'follower_id': me, 'partner_id': id});
  } else {
    await supabase.from('follows').delete().eq('follower_id', me).eq('partner_id', id);
  }
}

Future<void> updateMyProfileExtras({String? bio, String? city, String? fullName}) async {
  final me = supabase.auth.currentUser?.id;
  if (me == null) return;
  await supabase.from('profiles').update({
    'bio': (bio ?? '').trim().isEmpty ? null : bio!.trim(),
    'city': (city ?? '').trim().isEmpty ? null : city!.trim(),
    if (fullName != null && fullName.trim().isNotEmpty) 'full_name': fullName.trim(),
  }).eq('id', me);
}

/// "Seguido pela Rita, e por outros 2."
String followedByLine(List<MiniPerson> people, int total, {bool female = true}) {
  if (people.isEmpty) return '';
  final first = people.first.name.split(' ').first;
  final others = total - 1;
  final art = female ? 'Seguida' : 'Seguido';
  if (others <= 0) return '$art por $first.';
  return '$art por $first, e por ${others == 1 ? 'mais 1' : 'outros $others'}.';
}

Future<void> setProfilePublic(bool v) async {
  final me = supabase.auth.currentUser?.id;
  if (me == null) return;
  await supabase.from('profiles').update({'profile_public': v}).eq('id', me);
}

/// Números públicos de um parceiro (184): seguidores, eventos feitos e
/// tempo típico de resposta. Também funciona sem sessão (página pública).
class PartnerPublicStats {
  final int followers;
  final int eventsDone;
  final int? responseMinutes;
  const PartnerPublicStats({this.followers = 0, this.eventsDone = 0, this.responseMinutes});
}

final partnerPublicStatsProvider = FutureProvider.autoDispose.family<PartnerPublicStats?, String>((ref, id) async {
  // Fica em memória: os cartões da página Parceiros entram e saem da
  // lista ao fazer scroll e não voltam a pedir os números.
  ref.keepAlive();
  try {
    final r = await supabase.rpc('partner_public_stats', params: {'p_partner': id});
    if (r is! Map) return null;
    return PartnerPublicStats(
      followers: (r['followers'] as num?)?.toInt() ?? 0,
      eventsDone: (r['events_done'] as num?)?.toInt() ?? 0,
      responseMinutes: (r['response_minutes'] as num?)?.toInt(),
    );
  } catch (_) {
    // Antes da migração 184: sem números.
    return null;
  }
});

/// Uma sugestão para seguir (migração 248): pessoa ou parceiro.
class FollowSuggestion {
  final bool partner;
  final String id;
  final String name;
  final String? avatarUrl;
  final String reason;
  const FollowSuggestion({required this.partner, required this.id, required this.name, this.avatarUrl, this.reason = ''});
}

/// «Sugestões para ti» no meu Perfil; vazio antes da migração 248.
final followSuggestionsProvider = FutureProvider.autoDispose<List<FollowSuggestion>>((ref) async {
  var out = const <FollowSuggestion>[];
  try {
    final rows = await supabase.rpc('follow_suggestions') as List;
    out = [
      for (final r in rows.cast<Map<String, dynamic>>())
        FollowSuggestion(
          partner: r['kind'] == 'partner',
          id: r['id'] as String,
          name: (r['name'] as String?)?.trim() ?? '',
          avatarUrl: r['avatar_url'] as String?,
          reason: (r['reason'] as String?) ?? '',
        ),
    ];
  } catch (_) {}
  if (out.isNotEmpty) return out;
  // Sem sugestões (ou antes da migração 248): os parceiros publicados, para
  // «Sugestões para ti» aparecer sempre como no mockup (pedido 2026-12-07).
  try {
    final rows = await supabase
        .from('partner_profiles')
        .select('id, business_name, cover_photo_url, city')
        .eq('status', 'published')
        .limit(10) as List;
    return [
      for (final r in rows.cast<Map<String, dynamic>>())
        if ((r['business_name'] as String?)?.trim().isNotEmpty ?? false)
          FollowSuggestion(
            partner: true,
            id: r['id'] as String,
            name: (r['business_name'] as String).trim(),
            avatarUrl: r['cover_photo_url'] as String?,
            reason: (r['city'] as String?)?.trim().isNotEmpty ?? false ? (r['city'] as String).trim() : 'Parceiro',
          ),
    ];
  } catch (_) {
    return const [];
  }
});

/// As fotos de quem me segue (até 2), para a linha dos números do meu
/// Perfil (mockup «Perfil (o meu)», 2026-11-30).
final myFollowerFacesProvider = FutureProvider.autoDispose<List<MiniPerson>>((ref) async {
  final me = supabase.auth.currentUser?.id;
  if (me == null) return const [];
  try {
    final f = await supabase.from('follows').select('follower_id').eq('profile_id', me).limit(2) as List;
    final ids = [for (final r in f.cast<Map<String, dynamic>>()) r['follower_id'] as String];
    if (ids.isEmpty) return const [];
    final rows = await supabase.from('profiles').select('id, full_name, avatar_url').inFilter('id', ids) as List;
    return MiniPerson.list(rows);
  } catch (_) {
    return const [];
  }
});
