import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/chat/group_chat.dart' show openDirectChat, DirectChatUnavailable;

import '../../../core/moderation/moderation.dart' show blockProfile;
import '../../../core/social/social.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/widgets/gradient_scaffold.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/v2_kit.dart';
import '../../events/screens/eventos_screen.dart' show EventSquareCard, ProfileInterestsSection;
import '../../../shared/leave.dart';
import '../profile_widgets.dart';
import '../profile_event_photos.dart';
import '../../../shared/widgets/reviews_left.dart';
import 'package:copo_dagua_app/shared/widgets/island_sheet.dart';
import 'package:flutter/services.dart' show Clipboard, ClipboardData;
import 'package:share_plus/share_plus.dart';
import '../../../shared/public_link.dart';
import 'package:copo_dagua_app/shared/widgets/skeleton.dart';

/// Perfil de outra pessoa (mockup "Perfil de um amigo", 2026-11-12):
/// Seguir / Mensagem, quem a segue em comum, os próximos eventos
/// (públicos ou a que fui convidado) e quem ela segue.
class PublicProfileScreen extends ConsumerStatefulWidget {
  final String profileId;
  const PublicProfileScreen({super.key, required this.profileId});

  @override
  ConsumerState<PublicProfileScreen> createState() => _PublicProfileScreenState();
}

class _PublicProfileScreenState extends ConsumerState<PublicProfileScreen> {
  bool _busy = false;
  // Otimista (2026-11-25): «Seguir» muda logo; volta atrás se falhar.
  bool? _following;
  // Topo reduzido como nos parceiros (pedido 2026-11-22).
  final _scroll = ScrollController();
  final _followingKey = GlobalKey();
  final _reviewsKey = GlobalKey();

  @override
  void dispose() {
    _scroll.dispose();
    super.dispose();
  }

  Future<void> _follow(PublicProfile p) async {
    final next = !(_following ?? p.iFollow);
    setState(() {
      _busy = true;
      _following = next;
    });
    try {
      await followPerson(p.id, next);
      ref.invalidate(publicProfileProvider(p.id));
    } catch (_) {
      if (mounted) setState(() => _following = !next);
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível. Tenta outra vez.')));
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  /// «Mensagem» (192): conversa direta na app.
  Future<void> _message(PublicProfile p) async {
    setState(() => _busy = true);
    try {
      final g = await openDirectChat(p.id);
      if (mounted) await context.push('/group/${g.id}', extra: g);
    } on DirectChatUnavailable catch (e) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.message)));
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Não foi possível abrir a conversa.')));
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _share(PublicProfile p) async {
    final link = publicLink('/u/${p.id}');
    try {
      await SharePlus.instance.share(ShareParams(text: '${p.name} na À Nossa!: $link', subject: p.name));
    } catch (_) {
      await Clipboard.setData(ClipboardData(text: link));
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Link copiado.')));
    }
  }

  static const _caps = TextStyle(fontSize: 12, letterSpacing: 2, fontWeight: FontWeight.w700, color: AppTheme.inkMuted);

  Widget _line() => Container(
        height: 2,
        margin: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 20, AppTheme.screenMargin, 16),
        color: AppTheme.sectionLine,
      );

  @override
  Widget build(BuildContext context) {
    final async = ref.watch(publicProfileProvider(widget.profileId));
    final p = async.value;
    final top = MediaQuery.paddingOf(context).top;
    final bottom = MediaQuery.paddingOf(context).bottom;
    // Mockup «Perfil de outra pessoa» (2026-11-30, à maneira do Shotgun):
    // voltar, o @ ao centro e partilhar em cima; a foto 76 com o nome 20 e
    // a bio; os números numa linha; «Seguir» e «Mensagem» 40; «VAI A» em
    // cartões quadrados e a «GALERIA» de ponta a ponta.
    return GradientScaffold(
      body: async.isLoading && p == null
          ? const SkeletonProfilePage()
          : p == null
              ? const Center(child: Text('Perfil indisponível.'))
              : ListView(
                  controller: _scroll,
                  padding: EdgeInsets.only(top: top + 8, bottom: bottom + 40),
                  children: [
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin - 10),
                      child: Row(children: [
                        V2RoundButton(icon: Hi.chevronLeft, tooltip: 'Voltar', onTap: () => leave(context)),
                        Expanded(
                          child: Text(p.username?.isNotEmpty == true ? '@${p.username}' : '',
                              textAlign: TextAlign.center,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.inkMuted)),
                        ),
                        V2RoundButton(icon: Hi.share, tooltip: 'Partilhar perfil', onTap: () => _share(p)),
                        if (!p.isMe)
                          IslandMenuButton<String>(
                            tooltip: 'Mais opções',
                            onSelected: (_) => blockProfile(context, ref, p.id, p.name),
                            itemBuilder: (_) => const [PopupMenuItem(value: 'block', child: Text('Bloquear'))],
                            child: const SizedBox(
                              width: 44,
                              height: 44,
                              child: Icon(Hi.ellipsisHorizontal, size: 24, color: AppTheme.ink),
                            ),
                          ),
                      ]),
                    ),
                    Padding(
                      padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 18, AppTheme.screenMargin, 0),
                      child: Row(children: [
                        V2Avatar(p.name, size: 76, imageUrl: p.avatarUrl, flat: true),
                        const SizedBox(width: 16),
                        Expanded(
                          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                            Text(p.name,
                                maxLines: 2,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(fontSize: 20, height: 1.2, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                            if (p.bio?.trim().isNotEmpty == true)
                              Padding(
                                padding: const EdgeInsets.only(top: 2),
                                child: Text(p.bio!.trim(),
                                    maxLines: 3,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(fontSize: 14, color: AppTheme.inkMuted)),
                              ),
                          ]),
                        ),
                      ]),
                    ),
                    Padding(
                      padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
                      child: ProfileStatsLine(mutual: p.mutual, followers: p.followers, following: p.following, events: p.events),
                    ),
                    if (!p.isMe)
                      Padding(
                        padding: const EdgeInsets.fromLTRB(AppTheme.screenMargin, 16, AppTheme.screenMargin, 0),
                        child: Row(children: [
                          Expanded(
                            child: ProfileButton(
                              (_following ?? p.iFollow) ? 'A seguir' : (p.followsMe ? 'Seguir também' : 'Seguir'),
                              height: 40,
                              dark: !(_following ?? p.iFollow),
                              onTap: _busy ? null : () => _follow(p),
                            ),
                          ),
                          const SizedBox(width: 8),
                          Expanded(child: ProfileButton('Mensagem', height: 40, onTap: _busy ? null : () => _message(p))),
                        ]),
                      ),
                    if (p.upcoming.isNotEmpty) ...[
                      _line(),
                      const Padding(
                        padding: EdgeInsets.fromLTRB(AppTheme.screenMargin, 0, AppTheme.screenMargin, 12),
                        child: Text('VAI A', style: _caps),
                      ),
                      SizedBox(
                        height: 232,
                        child: ListView.separated(
                          scrollDirection: Axis.horizontal,
                          physics: const BouncingScrollPhysics(),
                          padding: const EdgeInsets.symmetric(horizontal: AppTheme.screenMargin),
                          itemCount: p.upcoming.length,
                          separatorBuilder: (_, _) => const SizedBox(width: 12),
                          itemBuilder: (context, i) => EventSquareCard(event: p.upcoming[i]),
                        ),
                      ),
                    ],
                    // Fotos dos eventos onde quem vê também esteve (244).
                    // Os eventos em que tem interesse (249).
                    ProfileInterestsSection(profileId: p.id),
                    ProfileEventPhotos(profileId: p.id),
                    KeyedSubtree(
                      key: _followingKey,
                      child: FollowingSection(profileId: p.id, people: p.followingPeople, partners: p.followingPartners),
                    ),
                    KeyedSubtree(key: _reviewsKey, child: ReviewsLeftSection(profileId: p.id)),
                  ],
                ),
    );
  }
}
