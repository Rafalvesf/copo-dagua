import 'dart:async';
import '../live_refresh.dart';

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:image_picker/image_picker.dart';
import 'package:supabase_flutter/supabase_flutter.dart' show FileOptions, PostgrestException;

import '../auth/auth_controller.dart';
import '../home/home_providers.dart' show mapRealBookingStatus, partnerFeeConfigProvider;
import '../payments/fee_config.dart' show FeeConfig;
import '../models/models.dart';
import '../supabase/supabase_config.dart';
import '../payments/refunds.dart';
import 'package:copo_dagua_app/core/media/image_upload.dart';

String _partnerId(Ref ref) =>
    ref.watch(authControllerProvider.select((s) => s.profile!.id));

/// União de `quote_requests` ("Recebidos" — ainda sem reserva) e
/// `bookings` (Confirmados/Concluídos) — substitui
/// `MockBackend.listBookingsForPartner`. As duas tabelas reais mapeiam
/// para o mesmo [Booking] de mock para não obrigar a reescrever
/// `partner_bookings_screen.dart`/`partner_calendar_screen.dart`/
/// `booking_detail_screen.dart`, que já filtram por [BookingStatus] em
/// vez de saberem de que tabela cada linha veio (ver
/// [Booking.fromQuoteRequest] para as ações que precisam de distinguir).
/// `accepted` é excluído do lado de `quote_requests` porque
/// `accept_proposal()` já cria a linha equivalente em `bookings` — incluir
/// os dois lados duplicaria o mesmo pedido. Ver `ROADMAP.md`, 2026-08-31,
/// Fase 4.
final partnerBookingsProvider = FutureProvider.family<List<Booking>, BookingStatus?>((
  ref,
  status,
) async {
  final partnerId = _partnerId(ref);
  // Plano B do reembolso automático (2026-10-20). Em segundo plano: antes
  // atrasava o início do parceiro (2026-11-09: "demora a mostrar tudo").
  unawaited(retryPendingRefunds(partnerId: partnerId));
  final categoryLabels = ref.watch(
    authControllerProvider.select((s) => s.profile?.categoryLabels),
  );
  // Nem `quote_requests` nem `bookings` guardam a categoria do pedido em
  // concreto (um parceiro é contactado como entidade, não por categoria) —
  // só é seguro assumir uma categoria específica quando o parceiro só tem
  // uma. Com várias, mostrar sempre `categoryLabels.first` etiquetava
  // pedidos de outras categorias (ex: vídeo) com a primeira configurada
  // (ex: fotografia), incluindo o texto pré-preenchido em
  // `send_proposal_screen.dart`.
  final category = (categoryLabels != null && categoryLabels.length == 1)
      ? categoryLabels.first
      : null;

  // Os dois pedidos ao mesmo tempo (antes um depois do outro).
  final quoteFuture = supabase
      .from('quote_requests')
      .select(
        // `*` (e não a lista de colunas) para trazer o pacote/extras da
        // 188 quando a migração já correu, sem falhar antes.
        '*, profiles(full_name, avatar_url), events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, event_type)',
      )
      .eq('partner_id', partnerId)
      .neq('status', 'accepted')
      .order('created_at', ascending: false)
      .then((r) => r); // .then arranca já o pedido (os builders são preguiçosos)

  final bookingFuture = supabase
      .from('bookings')
      .select(
        // `*` para apanhar as colunas da 190 (choice_mode, payer_mode,
        // people) sem falhar antes de a migração correr.
        '*, profiles!bookings_couple_id_fkey(full_name, avatar_url), proposals(title), events(location, partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, event_type)',
      )
      .eq('partner_id', partnerId)
      .order('event_date', ascending: false)
      .then((r) => r);
  final quoteRows = await quoteFuture;
  final bookingRows = await bookingFuture;

  final all = [
    ...quoteRows.map((row) => _bookingFromQuoteRequestRow(row, category)),
    ...bookingRows.map((row) => _bookingFromBookingRow(row, category)),
  ];

  if (status == null) return all;
  return all.where((b) => b.status == status).toList();
});

BookingStatus _mapQuoteRequestStatus(String status) => switch (status) {
  'pending' => BookingStatus.novo,
  'viewed' || 'proposal_sent' => BookingStatus.emAnalise,
  _ => BookingStatus.recusado, // declined, expired
};

/// Nomes do casal ("Rafael & Inês"), tal como preenchidos no
/// onboarding do casamento — muito mais identificável para o parceiro
/// do que o nome da conta individual de quem enviou o pedido
/// (`profiles.full_name`), que só serve de segundo fallback.
/// Foto do casal: a do casamento, senão a capa, senão a da conta.
String? _clientAvatar(Map<String, dynamic>? event, Map<String, dynamic>? profile) =>
    (event?['profile_photo_url'] as String?) ?? (event?['cover_photo_url'] as String?) ?? (profile?['avatar_url'] as String?);

String _clientDisplayName(
  Map<String, dynamic>? event,
  Map<String, dynamic>? profile,
) {
  final name1 = event?['partner_name_1'] as String?;
  final name2 = event?['partner_name_2'] as String?;
  if (name1 != null && name1.isNotEmpty) {
    return (name2 == null || name2.isEmpty) ? name1 : '$name1 & $name2';
  }
  final fullName = profile?['full_name'] as String?;
  return (fullName != null && fullName.isNotEmpty) ? fullName : 'Cliente';
}

Booking _bookingFromQuoteRequestRow(
  Map<String, dynamic> row,
  String? category,
) {
  final couple = row['profiles'] as Map<String, dynamic>?;
  final event = row['events'] as Map<String, dynamic>?;
  final coupleId = row['couple_id'] as String;
  return Booking(
    packageSnapshot: (row['package_snapshot'] as Map?)?.cast<String, dynamic>(),
    extrasSnapshot: [for (final e in (row['extras_snapshot'] as List?) ?? const []) if (e is Map) e.cast<String, dynamic>()],
    people: row['people'] as int?,
    totalAmount: (row['total_amount'] as num?)?.toDouble(),
    choiceMode: (row['choice_mode'] as String?) ?? 'same',
    payerMode: (row['payer_mode'] as String?) ?? 'organizer',
    id: row['id'] as String,
    partnerId: row['partner_id'] as String,
    eventId: row['wedding_id'] as String,
    clientName: _clientDisplayName(event, couple),
    avatarSeed: coupleId,
    // `event_date` é opcional em `quote_requests` (o casal pode não ter
    // escolhido data ainda) — sem equivalente honesto, cai em "hoje" só
    // para a linha ter uma data a mostrar.
    eventDate: row['event_date'] == null
        ? DateTime.now()
        : DateTime.parse(row['event_date'] as String),
    city: (row['location'] as String?) ?? 'Localização a combinar',
    category: category,
    packageLabel: 'Pedido de orçamento',
    status: _mapQuoteRequestStatus(row['status'] as String),
    messageFromCouple: row['message'] as String?,
    eventType: EventType.fromDb(event?['event_type'] as String?),
    clientAvatarUrl: _clientAvatar(event, couple),
    fromQuoteRequest: true,
    proposalSent: row['status'] == 'proposal_sent',
  );
}

Booking _bookingFromBookingRow(Map<String, dynamic> row, String? category) {
  final couple = row['profiles'] as Map<String, dynamic>?;
  final proposal = row['proposals'] as Map<String, dynamic>?;
  final event = row['events'] as Map<String, dynamic>?;
  final coupleId = row['couple_id'] as String;
  return Booking(
    id: row['id'] as String,
    partnerId: row['partner_id'] as String,
    eventId: row['wedding_id'] as String,
    clientName: _clientDisplayName(event, couple),
    avatarSeed: coupleId,
    eventDate: DateTime.parse(row['event_date'] as String),
    city: (event?['location'] as String?) ?? 'Localização a combinar',
    category: category,
    packageLabel: (proposal?['title'] as String?) ?? 'Serviço contratado',
    status: mapRealBookingStatus(row['status'] as String),
    eventType: EventType.fromDb(event?['event_type'] as String?),
    clientAvatarUrl: _clientAvatar(event, couple),
    fromQuoteRequest: false,
    people: (row['people'] as num?)?.toInt(),
    totalAmount: (row['total_amount'] as num?)?.toDouble(),
    choiceMode: (row['choice_mode'] as String?) ?? 'same',
    payerMode: (row['payer_mode'] as String?) ?? 'organizer',
    choiceDeadline: row['choice_deadline'] == null ? null : DateTime.tryParse(row['choice_deadline'] as String),
  );
}

/// Liga-se a `partner_portfolio_items` real
/// (`database/migrations/005_partner_profile.sql`,
/// `023_portfolio_storage.sql`) — substitui `MockBackend.listPortfolioItems`.
/// Sem parâmetro de categoria (a tabela real nunca teve essa coluna, ver
/// nota em [PortfolioItem]).
final partnerPortfolioProvider = FutureProvider<List<PortfolioItem>>((
  ref,
) async {
  final partnerId = _partnerId(ref);
  final rows = await supabase
      .from('partner_portfolio_items')
      .select()
      .eq('partner_id', partnerId)
      .order('position', ascending: true);
  return rows.map(_portfolioItemFromRow).toList();
});

PortfolioItem _portfolioItemFromRow(Map<String, dynamic> row) => PortfolioItem(
  id: row['id'] as String,
  partnerId: row['partner_id'] as String,
  mediaUrl: row['media_url'] as String,
  mediaType: row['media_type'] == 'video'
      ? PortfolioMediaType.video
      : PortfolioMediaType.image,
  position: row['position'] as int,
);

/// Faz upload de uma imagem/vídeo para o bucket `portfolio`
/// (`023_portfolio_storage.sql`, público — mesmo raciocínio de qualquer
/// galeria pública, ver comentário da migração) e regista a linha em
/// `partner_portfolio_items`. `enforce_portfolio_video_limit()` recusa um
/// segundo vídeo do lado da base de dados — este método deixa esse erro
/// (`P0006`/`video_limit_reached`) propagar para quem chama tratar.
Future<PortfolioItem> uploadPortfolioMedia({
  required XFile file,
  required PortfolioMediaType mediaType,
  required int position,
}) async {
  final partnerId = supabase.auth.currentUser!.id;
  final bytes = await file.readAsBytes();
  final ext = file.name.contains('.')
      ? file.name.split('.').last.toLowerCase()
      : (mediaType == PortfolioMediaType.video ? 'mp4' : 'jpg');
  final path = '$partnerId/${DateTime.now().microsecondsSinceEpoch}.$ext';

  await uploadImageBinary('portfolio', 
        path,
        bytes,
        fileOptions: FileOptions(
          contentType: mediaType == PortfolioMediaType.video
              ? 'video/$ext'
              : 'image/$ext',
        ),
      );
  final mediaUrl = supabase.storage.from('portfolio').getPublicUrl(path);

  final row = await supabase
      .from('partner_portfolio_items')
      .insert({
        'partner_id': partnerId,
        'media_url': mediaUrl,
        'media_type': mediaType == PortfolioMediaType.video ? 'video' : 'image',
        'position': position,
      })
      .select()
      .single();
  return _portfolioItemFromRow(row);
}

/// Apaga a linha e, em melhor esforço, o ficheiro no Storage — a falha a
/// apagar o ficheiro (ex: URL já não bate certo com o padrão esperado)
/// não deve impedir a linha de desaparecer da lista do parceiro.
Future<void> removePortfolioItem(PortfolioItem item) async {
  await supabase.from('partner_portfolio_items').delete().eq('id', item.id);
  try {
    final uri = Uri.parse(item.mediaUrl);
    const marker = '/object/public/portfolio/';
    final idx = uri.path.indexOf(marker);
    if (idx != -1) {
      final path = uri.path.substring(idx + marker.length);
      await supabase.storage.from('portfolio').remove([path]);
    }
  } catch (_) {
    // Melhor esforço, ver nota acima.
  }
}

/// Avaliações reais do próprio parceiro (`reviews`, 045_reviews.sql) —
/// inclui `flagged`/`removed` aqui (o parceiro vê o que denunciou e o
/// que o admin removeu, só o Marketplace público esconde essas).
/// `events`/`profiles` embutidos — pedido explícito do utilizador:
/// "as reviews devem mostrar o nome dos noivos e o icon deles, tal
/// como o perfil deles. a quanto tempo tem conta e outras informações
/// que aches interessantes mas não secretas ou pessoais". Só campos já
/// públicos no perfil do próprio casal (nome, foto, data, localização,
/// nº estimado de convidados) — nunca orçamento, contactos ou
/// qualquer coisa de `partner_verification`-like sensibilidade.
final partnerReviewsProvider = FutureProvider<List<Review>>((ref) async {
  final partnerId = _partnerId(ref);
  final rows = await supabase
      .from('reviews')
      .select(
        'id, booking_id, partner_id, rating, comment, partner_response, partner_response_at, status, created_at, '
        'events(partner_name_1, partner_name_2, cover_photo_url, wedding_date, location, estimated_guests), '
        'profiles(created_at)',
      )
      .eq('partner_id', partnerId)
      .order('created_at', ascending: false);
  return (rows as List)
      .map((r) => Review.fromRow(r as Map<String, dynamic>))
      .toList();
});

final partnerReviewSummaryProvider = Provider<PartnerReviewSummary>((ref) {
  final reviewsAsync = ref.watch(partnerReviewsProvider);
  final all = reviewsAsync.maybeWhen(
    data: (v) => v,
    orElse: () => const <Review>[],
  );
  final published = all.where((r) => r.status != 'removed').toList();
  if (published.isEmpty)
    return const PartnerReviewSummary(average: 0, count: 0);
  final avg =
      published.map((r) => r.rating).reduce((a, b) => a + b) / published.length;
  return PartnerReviewSummary(average: avg, count: published.length);
});

Future<void> respondToReview(
  WidgetRef ref,
  String reviewId,
  String response,
) async {
  await supabase.rpc(
    'respond_to_review',
    params: {'p_review_id': reviewId, 'p_response': response},
  );
  ref.invalidate(partnerReviewsProvider);
}

Future<void> flagReview(WidgetRef ref, String reviewId) async {
  await supabase.rpc('flag_review', params: {'p_review_id': reviewId});
  ref.invalidate(partnerReviewsProvider);
}


// `partnerStatsProvider` removido (2026-10-16): misturava valores de
// exemplo do MockBackend; o painel usa agora `partnerAnalyticsProvider`.

/// Liga-se a `conversations` real (036_chat.sql) — substitui
/// `MockBackend.listConversationsForPartner`.
final partnerConversationsProvider = FutureProvider<List<ChatConversation>>((
  ref,
) async {
  final partnerId = _partnerId(ref);
  final rows = await supabase
      .from('conversations')
      .select(
        'id, wedding_id, partner_id, last_message, last_message_at, events(partner_name_1, partner_name_2, profile_photo_url, cover_photo_url, owner_id, event_type, wedding_date)',
      )
      .eq('partner_id', partnerId)
      .order('last_message_at', ascending: false);
  return (rows as List).map((r) {
    final row = r as Map<String, dynamic>;
    final event = row['events'] as Map<String, dynamic>?;
    final name1 = event?['partner_name_1'] as String?;
    final name2 = event?['partner_name_2'] as String?;
    final name = (name1 == null || name1.isEmpty)
        ? 'Cliente'
        : (name2 == null || name2.isEmpty)
        ? name1
        : '$name1 & $name2';
    return ChatConversation(
      id: row['id'] as String,
      eventId: row['wedding_id'] as String,
      partnerId: row['partner_id'] as String,
      name: name,
      avatarSeed: row['wedding_id'] as String,
      avatarUrl: _clientAvatar(event, null),
      lastMessage: row['last_message'] as String?,
      lastMessageAt: row['last_message_at'] == null
          ? null
          : DateTime.parse(row['last_message_at'] as String),
      // Uma só conversa por cliente (2026-11-25): quem organiza e o evento.
      clientId: event?['owner_id'] as String?,
      eventLabel: eventLabelOf(
        EventType.fromDb(event?['event_type'] as String?),
        DateTime.tryParse('${event?['wedding_date'] ?? ''}'),
      ),
    );
  }).toList();
});

/// Total de mensagens não lidas do parceiro, em todas as conversas —
/// para o selo no separador "Chat" de `partner_bottom_nav.dart`, mesmo
/// padrão de `unreadMessagesCountProvider` (`core/chat/chat_list_controller.dart`)
/// do lado do casal. Pedido explícito do utilizador (2026-09-05).
final partnerUnreadMessagesCountProvider = FutureProvider<int>((ref) async {
  keepFresh(ref);
  final partnerId = _partnerId(ref);
  final rows = await supabase
      .from('conversations')
      .select('id, partner_last_read_at')
      .eq('partner_id', partnerId);
  final conversations = (rows as List).cast<Map<String, dynamic>>();
  if (conversations.isEmpty) return 0;

  final lastReadByConversation = <String, DateTime?>{
    for (final row in conversations)
      row['id'] as String: (row['partner_last_read_at'] as String?) == null
          ? null
          : DateTime.parse(row['partner_last_read_at'] as String),
  };

  final messageRows = await supabase
      .from('messages')
      .select('conversation_id, created_at')
      .inFilter(
        'conversation_id',
        conversations.map((r) => r['id'] as String).toList(),
      )
      .eq('sender_role', 'couple');

  var total = 0;
  for (final row in (messageRows as List).cast<Map<String, dynamic>>()) {
    final lastRead = lastReadByConversation[row['conversation_id'] as String];
    final createdAt = DateTime.parse(row['created_at'] as String);
    if (lastRead == null || createdAt.isAfter(lastRead)) total++;
  }
  return total;
});

final partnerSupportTicketsProvider = FutureProvider<List<SupportTicket>>((
  ref,
) async {
  final partnerId = _partnerId(ref);
  final rows = await supabase
      .from('support_tickets')
      .select()
      .eq('user_id', partnerId)
      .order('created_at', ascending: false);
  return (rows as List)
      .map((r) => SupportTicket.fromRow(r as Map<String, dynamic>))
      .toList();
});

class PartnerStripeStatus {
  final bool hasAccount;
  final bool chargesEnabled;
  final bool payoutsEnabled;

  const PartnerStripeStatus({
    required this.hasAccount,
    required this.chargesEnabled,
    required this.payoutsEnabled,
  });
}

/// Estado da conta Stripe Connect do parceiro — lido diretamente de
/// `partner_profiles` (RLS: "Owner can view own profile",
/// `005_partner_profile.sql`) em vez de estender [Profile]/
/// `auth_controller.dart`, que já é usado em ~15 ecrãs e não precisa
/// deste detalhe em mais nenhum sítio além do ecrã de pagamentos. Ver
/// `mobile-app/payments/stripe-connect.md`.
final partnerStripeStatusProvider = FutureProvider<PartnerStripeStatus>((
  ref,
) async {
  final partnerId = _partnerId(ref);
  final row = await supabase
      .from('partner_profiles')
      .select(
        'stripe_account_id, stripe_charges_enabled, stripe_payouts_enabled',
      )
      .eq('id', partnerId)
      .single();
  return PartnerStripeStatus(
    hasAccount: row['stripe_account_id'] != null,
    chargesEnabled: row['stripe_charges_enabled'] as bool,
    payoutsEnabled: row['stripe_payouts_enabled'] as bool,
  );
});

/// Chama a Edge Function `create-connect-onboarding-link`
/// (`supabase/functions/create-connect-onboarding-link/`) e devolve o
/// URL de onboarding da Stripe a abrir no browser.
///
/// `return_url`/`refresh_url` têm de ser `https://` reais — ao contrário
/// de uma Checkout Session (que aceitava esquemas próprios como
/// `copodagua://` para redireccionar de volta à app), o
/// endpoint `account_links` da Stripe recusa qualquer URL que não seja
/// `http(s)`, confirmado ao testar contra a API real (`url_invalid`).
/// Sem nenhuma página web pública própria ainda para este projeto, usa-se
/// o domínio do próprio projeto Supabase como destino neutro — a Stripe
/// desaconselha depender do conteúdo desta página de qualquer forma,
/// recomendando voltar a verificar o estado da conta pela API depois do
/// utilizador regressar à app; é exatamente isso que o webhook
/// `account.updated` (`sync_stripe_account_status()`) já faz. Ver
/// `mobile-app/payments/stripe-connect.md`.
Future<String> createConnectOnboardingUrl() async {
  final response = await supabase.functions.invoke(
    'create-connect-onboarding-link',
    body: {
      'return_url': 'https://yknbtsmcmjxzzhijyiav.supabase.co',
      'refresh_url': 'https://yknbtsmcmjxzzhijyiav.supabase.co',
    },
  );
  final data = response.data as Map<String, dynamic>?;
  final url = data?['url'] as String?;
  if (url == null) {
    throw Exception('Onboarding sem URL devolvido');
  }
  return url;
}

/// Chama a Edge Function `create-connect-login-link` e devolve o URL do
/// Express Dashboard da Stripe — onde o parceiro vê o saldo real na
/// Stripe e pede levantamentos para o IBAN. Só funciona depois do
/// onboarding estar concluído (`stripe_account_id` já existe); o botão
/// que chama isto (`partner_payments_screen.dart`) já fica escondido
/// antes disso.
Future<String> createConnectLoginUrl() async {
  final response = await supabase.functions.invoke('create-connect-login-link');
  final data = response.data as Map<String, dynamic>?;
  final url = data?['url'] as String?;
  if (url == null) {
    throw Exception('Dashboard sem URL devolvido');
  }
  return url;
}

/// Saldo do parceiro — pedido explícito do utilizador (2026-09-04):
/// "adiciona um saldo... reflete os pagamentos que vão receber e quando".
///
/// Nota de arquitetura importante (decidida com o utilizador antes de
/// implementar): a integração Stripe atual usa *destination charges*
/// (`mobile-app/payments/stripe-connect.md`) — o valor do parceiro é
/// transferido para a conta Stripe dele no momento do pagamento, a
/// plataforma nunca o retém. Por isso este ecrã NÃO implementa a
/// retenção de 60%/3 dias descrita originalmente (isso exigiria mudar
/// para separate charges + transfers, ronda futura) — mostra só números
/// reais: sinais já pagos (já na conta Stripe do parceiro, disponíveis)
/// e sinais pendentes + o saldo por cobrar (diferença entre o valor
/// total e o sinal, que ainda não tem nenhum fluxo de cobrança em lado
/// nenhum da plataforma — só `deposit` é cobrado, ver `020_payments.sql`).
/// Um pagamento já pago pelo cliente, retido até ser libertado
/// ("A caminho" na página Pagamentos, pedido 2026-11-14).
class IncomingPayment {
  final String client;
  final bool deposit;
  final double amount;

  /// Quando é libertado: sinal 48 h depois de pago, o resto 3 dias
  /// depois do evento. `null` se não houver data.
  final DateTime? releaseAt;

  /// O que o parceiro recebe, sem a taxa de serviço da À Nossa!
  final double net;
  const IncomingPayment({required this.client, required this.deposit, required this.amount, this.releaseAt, double? net})
      : net = net ?? amount;
}

class PartnerBalanceData {
  final List<IncomingPayment> incoming;
  final double received;
  final double pendingDeposits;
  final double uncollectedBalance;

  /// Pago pelos organizadores mas ainda retido pela À Nossa! — o sinal é
  /// libertado 48 h depois de pago (migração 124), o restante 3 dias depois
  /// do evento, sem disputa (migração 119).
  final double held;

  /// Os mesmos valores sem a taxa de serviço da À Nossa! (pedido
  /// 2026-12-20: «descontas SEMPRE a comissão»).
  final double heldNet;
  final double pendingDepositsNet;
  final double uncollectedNet;

  const PartnerBalanceData({
    required this.received,
    required this.pendingDeposits,
    required this.uncollectedBalance,
    this.held = 0,
    this.heldNet = 0,
    this.pendingDepositsNet = 0,
    this.uncollectedNet = 0,
    this.incoming = const [],
  });
}

final partnerBalanceProvider = FutureProvider<PartnerBalanceData>((ref) async {
  final partnerId = _partnerId(ref);
  FeeConfig? feeCfg;
  try {
    feeCfg = await ref.watch(partnerFeeConfigProvider.future);
  } catch (_) {}
  double net(double v, double total) {
    if (feeCfg == null || v <= 0) return v;
    final r = v - feeCfg.feeForPayment(v, total > 0 ? total : v);
    return r < 0 ? 0 : r;
  }

  // Revisto 2026-10-19: contava só sinais e o "restante por cobrar" era
  // total − sinal mesmo depois de o restante estar pago. Agora, por
  // reserva ativa: recebido = pagamentos pagos (sinal + restante),
  // sinais a aguardar = sinais pendentes, por cobrar = o que sobra.
  List<dynamic> rows;
  var detailed = true;
  try {
    rows = await supabase
        .from('bookings')
        .select('total_amount, status, event_date, profiles!bookings_couple_id_fkey(full_name), events(partner_name_1, partner_name_2), '
            'payments(type, status, amount, released_at, paid_at)')
        .eq('partner_id', partnerId)
        .inFilter('status', ['awaiting_deposit', 'confirmed', 'completed']);
  } on PostgrestException {
    detailed = false;
    try {
    rows = await supabase
        .from('bookings')
        .select('total_amount, status, payments(type, status, amount, released_at)')
        .eq('partner_id', partnerId)
        .inFilter('status', ['awaiting_deposit', 'confirmed', 'completed']);
    } on PostgrestException {
      rows = await supabase
          .from('bookings')
          .select('total_amount, status, payments(type, status, amount)')
          .eq('partner_id', partnerId)
          .inFilter('status', ['awaiting_deposit', 'confirmed', 'completed']);
    }
  }

  final incoming = <IncomingPayment>[];
  double received = 0;
  double pendingDeposits = 0;
  double uncollectedBalance = 0;
  double held = 0;
  double heldNet = 0;
  double pendingNet = 0;
  double uncollectedNet = 0;
  for (final row in rows.cast<Map<String, dynamic>>()) {
    final total = (row['total_amount'] as num).toDouble();
    double paid = 0;
    double pendingDeposit = 0;
    for (final p in ((row['payments'] as List?) ?? const []).cast<Map<String, dynamic>>()) {
      final amount = (p['amount'] as num).toDouble();
      if (p['status'] == 'paid') paid += amount;
      if (p['status'] == 'paid' && p.containsKey('released_at') && p['released_at'] == null) {
        held += amount;
        heldNet += net(amount, total);
        if (detailed) {
          final deposit = p['type'] == 'deposit';
          final paidAt = DateTime.tryParse((p['paid_at'] as String?) ?? '');
          final event = DateTime.tryParse((row['event_date'] as String?) ?? '');
          incoming.add(IncomingPayment(
            client: _clientDisplayName(row['events'] as Map<String, dynamic>?, row['profiles'] as Map<String, dynamic>?),
            deposit: deposit,
            amount: amount,
            releaseAt: deposit ? paidAt?.add(const Duration(hours: 48)) : event?.add(const Duration(days: 3)),
            net: net(amount, total),
          ));
        }
      }
      if (p['status'] == 'pending' && p['type'] == 'deposit') {
        pendingDeposit += amount;
        pendingNet += net(amount, total);
      }
    }
    received += paid;
    pendingDeposits += pendingDeposit;
    final rest = total - paid - pendingDeposit;
    if (rest > 0.009) {
      uncollectedBalance += rest;
      uncollectedNet += net(rest, total);
    }
  }

  return PartnerBalanceData(
    received: received,
    pendingDeposits: pendingDeposits,
    uncollectedBalance: uncollectedBalance,
    held: held,
    heldNet: heldNet,
    pendingDepositsNet: pendingNet,
    uncollectedNet: uncollectedNet,
    incoming: incoming..sort((a, b) => (a.releaseAt ?? DateTime(9999)).compareTo(b.releaseAt ?? DateTime(9999))),
  );
});

/// Modo de preços + pacotes reais de um parceiro
/// (`database/migrations/028_partner_service_packages.sql`) — substitui
/// `MockBackend.servicePackages`/`serviceExtras` (100% mock). Desenho
/// pedido explícito do utilizador: "up to 3 options or por orcamento
/// only. partner can choose" — só existe o conceito de "pacote"
/// (`packages`) ou "só orçamento" (`quote_only`), nunca os dois ao mesmo
/// tempo; `ServiceExtra` (mock) não tinha equivalente pedido, por isso
/// foi removido em vez de deixado a fingir que é real.
class PartnerPricingData {
  final String pricingMode;
  final List<ServicePackage> packages;

  /// Só relevante quando [pricingMode] é `'quote_only'` — ver
  /// `database/migrations/049_partner_average_quote_price.sql`. `null`
  /// enquanto o parceiro ainda não o preencheu.
  final double? averageQuotePrice;

  /// Para que tipo de evento é o valor de referência (migração 203).
  final String? referenceNote;

  const PartnerPricingData({
    required this.pricingMode,
    required this.packages,
    this.averageQuotePrice,
    this.referenceNote,
  });
}

final partnerPricingProvider = FutureProvider<PartnerPricingData>((ref) async {
  final partnerId = _partnerId(ref);
  Map<String, dynamic> profileRow;
  try {
    profileRow = await supabase
        .from('partner_profiles')
        .select('pricing_mode, average_quote_price, reference_note')
        .eq('id', partnerId)
        .single();
  } on PostgrestException {
    // Antes da migração 203 (sem `reference_note`).
    profileRow = await supabase
        .from('partner_profiles')
        .select('pricing_mode, average_quote_price')
        .eq('id', partnerId)
        .single();
  }
  final rows = await supabase
      .from('partner_service_packages')
      .select()
      .eq('partner_id', partnerId)
      .order('position', ascending: true);
  return PartnerPricingData(
    pricingMode: profileRow['pricing_mode'] as String,
    packages: rows.map(_servicePackageFromRow).toList(),
    averageQuotePrice: (profileRow['average_quote_price'] as num?)?.toDouble(),
    referenceNote: profileRow['reference_note'] as String?,
  );
});

ServicePackage _servicePackageFromRow(Map<String, dynamic> row) => ServicePackage.fromRow(row);

/// Escreve numa tabela tentando primeiro com os campos novos (188); se a
/// migração ainda não correu (coluna em falta), volta a tentar só com os
/// campos antigos.
Future<void> _writeWithFallback(
  Future<void> Function(Map<String, dynamic> data) write,
  Map<String, dynamic> base,
  Map<String, dynamic> extra,
) async {
  try {
    await write({...base, ...extra});
  } on PostgrestException catch (e) {
    if (e.code == '42703' || e.code == 'PGRST204') {
      await write(base);
    } else {
      rethrow;
    }
  }
}

/// Como o [_writeWithFallback], mas por camadas: tenta com todas e, se
/// faltar uma coluna (migração por correr), tira a última camada e tenta
/// outra vez — assim a foto (259) nunca leva o resto atrás.
Future<void> _writeLayers(
  Future<void> Function(Map<String, dynamic> data) write,
  Map<String, dynamic> base,
  List<Map<String, dynamic>> layers,
) async {
  for (var n = layers.length; n >= 0; n--) {
    try {
      await write({...base, for (final l in layers.take(n)) ...l});
      return;
    } on PostgrestException catch (e) {
      final missing = e.code == '42703' || e.code == 'PGRST204';
      if (n == 0 || !missing) rethrow;
    }
  }
}

/// Foto de um menu, pacote ou extra (259): sobe para o `portfolio` (pasta
/// do parceiro) e devolve o link público.
Future<String> uploadMenuImage(XFile file) async {
  final partnerId = supabase.auth.currentUser!.id;
  final bytes = await file.readAsBytes();
  final ext = file.name.contains('.') ? file.name.split('.').last.toLowerCase() : 'jpg';
  final path = '$partnerId/menus/${DateTime.now().microsecondsSinceEpoch}.$ext';
  await uploadImageBinary('portfolio', path, bytes,
      fileOptions: FileOptions(contentType: 'image/${ext == 'jpg' ? 'jpeg' : ext}'));
  return supabase.storage.from('portfolio').getPublicUrl(path);
}

Map<String, dynamic> _packageDetail({
  List<String> includes = const [],
  String? excludes,
  String priceUnit = 'total',
  int? minPeople,
  int? maxPeople,
}) => {
      'includes': includes,
      'excludes': excludes,
      'price_unit': priceUnit,
      'min_people': minPeople,
      'max_people': maxPeople,
    };

Future<void> setPartnerPricingMode(String pricingMode) async {
  final partnerId = supabase.auth.currentUser!.id;
  await supabase
      .from('partner_profiles')
      .update({
        'pricing_mode': pricingMode,
        'updated_at': DateTime.now().toIso8601String(),
      })
      .eq('id', partnerId);
}

/// Ver `PartnerPricingData.averageQuotePrice` — só faz sentido em
/// `pricing_mode = 'quote_only'`, mas escreve sem validar isso aqui (o
/// valor só é lido/mostrado nesse modo, ver `partner_pricing_screen.dart`/
/// `partner_detail_screen.dart`).
Future<void> setAverageQuotePrice(double? price, {String? note}) async {
  final partnerId = supabase.auth.currentUser!.id;
  // A nota (migração 203) vai junto; antes da migração guarda só o valor.
  await _writeWithFallback(
    (data) async => await supabase.from('partner_profiles').update(data).eq('id', partnerId),
    {
      'average_quote_price': price,
      'updated_at': DateTime.now().toIso8601String(),
    },
    {'reference_note': (note == null || note.trim().isEmpty) ? null : note.trim()},
  );
}

/// Insere um pacote — `enforce_partner_package_limit()`
/// (`028_partner_service_packages.sql`) recusa do lado da base de dados
/// um 4º pacote; este método deixa esse erro propagar para quem chama
/// tratar (mesmo padrão de [uploadPortfolioMedia] com o limite de vídeo).
Future<void> addServicePackage({
  required String name,
  required String description,
  required double price,
  required bool isStartingPrice,
  required int position,
  List<String> includes = const [],
  String? excludes,
  String priceUnit = 'total',
  int? minPeople,
  int? maxPeople,
  String? imageUrl,
}) async {
  final partnerId = supabase.auth.currentUser!.id;
  await _writeLayers(
    (data) async => await supabase.from('partner_service_packages').insert(data),
    {
      'partner_id': partnerId,
      'name': name,
      'description': description,
      'price': price,
      'is_starting_price': isStartingPrice,
      'position': position,
    },
    [
      _packageDetail(includes: includes, excludes: excludes, priceUnit: priceUnit, minPeople: minPeople, maxPeople: maxPeople),
      {'image_url': imageUrl},
    ],
  );
}

Future<void> editServicePackage(
  String id, {
  required String name,
  required String description,
  required double price,
  required bool isStartingPrice,
  List<String> includes = const [],
  String? excludes,
  String priceUnit = 'total',
  int? minPeople,
  int? maxPeople,
  String? imageUrl,
}) async {
  await _writeLayers(
    (data) async => await supabase.from('partner_service_packages').update(data).eq('id', id),
    {
      'name': name,
      'description': description,
      'price': price,
      'is_starting_price': isStartingPrice,
      'updated_at': DateTime.now().toIso8601String(),
    },
    [
      _packageDetail(includes: includes, excludes: excludes, priceUnit: priceUnit, minPeople: minPeople, maxPeople: maxPeople),
      {'image_url': imageUrl},
    ],
  );
}

/// Extras do próprio parceiro (188). Vazio antes da migração.
final partnerOwnExtrasProvider = FutureProvider<List<ServiceExtra>>((ref) async {
  final partnerId = _partnerId(ref);
  try {
    final rows = await supabase
        .from('partner_service_extras')
        .select()
        .eq('partner_id', partnerId)
        .order('position', ascending: true);
    return rows.map(ServiceExtra.fromRow).toList();
  } catch (_) {
    return const <ServiceExtra>[];
  }
});

Future<void> saveServiceExtra({
  String? id,
  required String name,
  required List<String> details,
  required double price,
  required String priceUnit,
  required List<String> packageIds,
  int position = 0,
  String section = 'other',
  String? imageUrl,
}) async {
  final data = <String, dynamic>{
    'name': name,
    'details': details,
    'price': price,
    'price_unit': priceUnit,
    'package_ids': packageIds,
    'updated_at': DateTime.now().toIso8601String(),
  };
  Future<void> write(Map<String, dynamic> d) async {
    if (id == null) {
      await supabase.from('partner_service_extras').insert({
        ...d,
        'partner_id': supabase.auth.currentUser!.id,
        'position': position,
      });
    } else {
      await supabase.from('partner_service_extras').update(d).eq('id', id);
    }
  }

  // A secção (258) e a foto (259); sem as migrações, guarda o resto.
  await _writeLayers(write, data, [
    {'section': section},
    {'image_url': imageUrl},
  ]);
}

Future<void> removeServiceExtra(String id) async {
  await supabase.from('partner_service_extras').delete().eq('id', id);
}

Future<void> removeServicePackage(String id) async {
  await supabase.from('partner_service_packages').delete().eq('id', id);
}
