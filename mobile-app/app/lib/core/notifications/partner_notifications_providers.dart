import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../auth/auth_controller.dart';
import '../live_refresh.dart';
import '../event/event_controller.dart';
import '../supabase/supabase_config.dart';
import '../tasks/task_models.dart' show joinNotificationSubtitle;

/// Notificações reais para o parceiro (`notifications.partner_id`,
/// `063_cancellation_notifications.sql`) — antes desta migração
/// `notifications` só servia o casal (`wedding_id`), o parceiro não
/// tinha nenhuma forma de saber que uma reserva foi cancelada sem abrir
/// a lista de reservas manualmente. Âmbito deliberadamente pequeno
/// (lista simples, sem os separadores Todas/Não lidas/Lidas do sino do
/// casal em `home_feed_screen.dart`) — só o essencial para fechar
/// "notificações para ambas as partes" do checklist de cancelamento.
///
/// 2026-10-21: serve também os convidados e as notificações pessoais
/// (`profile_id`, migração 114 — mensagens de grupos e respostas do
/// suporte). `link` = ecrã a abrir ao tocar.
class PartnerNotification {
  final String id;
  final String type;
  final String title;
  final String? body;
  final String? link;
  final bool read;
  final DateTime createdAt;

  /// Foto de quem fez (p. ex. o amigo que entrou no evento, migração 248).
  final String? imageUrl;

  const PartnerNotification({
    this.imageUrl,
    required this.id,
    this.type = '',
    required this.title,
    this.body,
    this.link,
    required this.read,
    required this.createdAt,
  });
}

final partnerNotificationsProvider = FutureProvider<List<PartnerNotification>>((
  ref,
) async {
  final partnerId = ref.watch(authControllerProvider.select((s) => s.profile?.id));
  if (partnerId == null) return const [];
  keepFresh(ref);
  // Também as dos eventos que organizo (2026-11-23): o sino da página
  // Eventos é o mesmo para toda a gente e antes não as mostrava.
  final events = ref.watch(eventControllerProvider.select((s) => {
        for (final e in s.events) e.id,
        if (s.event != null) s.event!.id,
      }.join(',')));

  List rows;
  try {
    rows = await supabase
        .from('notifications')
        .select() // inclui `subtitle` (migração 157) quando já existe
        .or([
          'partner_id.eq.$partnerId',
          'profile_id.eq.$partnerId',
          if (events.isNotEmpty) 'wedding_id.in.($events)',
        ].join(','))
        .order('created_at', ascending: false)
        .limit(50);
  } catch (_) {
    // Antes da migração 114 (sem `profile_id`/`link`).
    rows = await supabase
        .from('notifications')
        .select('id, type, title, body, read, created_at')
        .eq('partner_id', partnerId)
        .order('created_at', ascending: false)
        .limit(50);
  }

  return rows
      .map(
        (r) => PartnerNotification(
          id: r['id'] as String,
          type: r['type'] as String? ?? '',
          title: r['title'] as String,
          body: joinNotificationSubtitle(r['subtitle'] as String?, r['body'] as String?),
          link: r['link'] as String?,
          read: r['read'] as bool? ?? false,
          createdAt: DateTime.parse(r['created_at'] as String),
          imageUrl: r['image_url'] as String?,
        ),
      )
      .toList();
});

final partnerUnreadNotificationsCountProvider = Provider<int>((ref) {
  return ref
      .watch(partnerNotificationsProvider)
      .maybeWhen(
        data: (list) => list.where((n) => !n.read).length,
        orElse: () => 0,
      );
});

Future<void> markPartnerNotificationRead(String id) async {
  await supabase.from('notifications').update({'read': true}).eq('id', id);
}

/// Tocar numa notificação tira-a da lista (pedido 2026-11-25: «as
/// notificações têm de desaparecer após clicar»). Só apaga as que são
/// minhas; as do evento partilhadas por todos os organizadores ficam lidas.
Future<void> dismissPartnerNotification(String id) async {
  final me = supabase.auth.currentUser?.id;
  if (me == null) return;
  try {
    await supabase.from('notifications').delete().eq('id', id).or('profile_id.eq.$me,partner_id.eq.$me');
  } catch (_) {}
  await markPartnerNotificationRead(id).catchError((_) {});
}
