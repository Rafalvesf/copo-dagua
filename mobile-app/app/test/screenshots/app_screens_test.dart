// Capturas de todos os ecrãs da app (casal, parceiro, convidado) com
// dados de exemplo, num ecrã de telemóvel 390×844. Não faz parte da
// suite normal: só corre com
//
//   flutter test --update-goldens --tags screenshots test/screenshots
//
// (workflow `app-screenshots.yml`), e as imagens saem como artefacto do
// GitHub Actions. Serve para rever o design de ponta a ponta sem
// precisar de contas reais nem de browser.
@Tags(['screenshots'])
library;

import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_riverpod/misc.dart' show Override;
import 'package:flutter_test/flutter_test.dart';
import 'package:go_router/go_router.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:supabase_flutter/supabase_flutter.dart' show Supabase, FlutterAuthClientOptions;

import 'package:copo_dagua_app/core/auth/auth_controller.dart';
import 'package:copo_dagua_app/core/budget/budget_controller.dart';
import 'package:copo_dagua_app/core/budget/expense_controller.dart';
import 'package:copo_dagua_app/core/chat/chat_list_controller.dart';
import 'package:copo_dagua_app/core/chat/chat_thread_controller.dart';
import 'package:copo_dagua_app/core/chat/partner_chat_thread_controller.dart';
import 'package:copo_dagua_app/core/checklist/checklist_controller.dart';
import 'package:copo_dagua_app/core/gallery/gallery_providers.dart';
import 'package:copo_dagua_app/core/gallery/gallery_social.dart';
import 'package:copo_dagua_app/features/gallery/widgets/gallery_social_ui.dart';
import 'package:copo_dagua_app/core/guest_home/guest_home_providers.dart';
import 'package:copo_dagua_app/core/guests/guest_controller.dart';
import 'package:copo_dagua_app/core/home/home_providers.dart';
import 'package:copo_dagua_app/core/models/models.dart';
import 'package:copo_dagua_app/core/notifications/partner_notifications_providers.dart';
import 'package:copo_dagua_app/core/partner_app/partner_analytics.dart';
import 'package:copo_dagua_app/core/partner_app/partner_app_providers.dart';
import 'package:copo_dagua_app/core/payments/partner_connect.dart';
import 'package:copo_dagua_app/core/partner_profile/partner_profile_controller.dart';
import 'package:copo_dagua_app/core/partner_venue_tables/partner_venue_tables_controller.dart';
import 'package:copo_dagua_app/core/partners/favorite_partners_controller.dart';
import 'package:copo_dagua_app/core/partners/partner_providers.dart';
import 'package:copo_dagua_app/core/partner_app/extra_layout.dart' show partnerExtraStructureProvider;
import 'package:copo_dagua_app/core/table/table_draft.dart';
import 'package:copo_dagua_app/core/platform/maintenance_controller.dart';
import 'package:copo_dagua_app/core/reviews/review_providers.dart';
import 'package:copo_dagua_app/core/router.dart';
import 'package:copo_dagua_app/core/invite/public_invite.dart';
import 'package:copo_dagua_app/core/seating/seating_controller.dart';
import 'package:copo_dagua_app/core/tasks/task_engine_controller.dart';
import 'package:copo_dagua_app/core/tasks/task_models.dart';
import 'package:copo_dagua_app/core/event/event_controller.dart';
import 'package:copo_dagua_app/features/partners/screens/partner_detail_screen.dart';
import 'package:copo_dagua_app/features/partners/screens/partners_list_screen.dart';
import 'package:copo_dagua_app/features/invite/screens/rsvp_page_screen.dart';
import 'package:copo_dagua_app/core/event/menu_style.dart';
import 'package:copo_dagua_app/main.dart';
import 'package:copo_dagua_app/features/guests/widgets/menu_gifts.dart';
import 'package:copo_dagua_app/core/event/panel_request.dart';
import 'package:copo_dagua_app/shared/widgets/page_header.dart' show AddActionButton;

// ---------------------------------------------------------------- dados

final _now = DateTime.now();
DateTime _days(int d) => _now.add(Duration(days: d));

const _coupleProfile = Profile(
  id: 'u-couple',
  fullName: 'Sofia Silva',
  email: 'sofia@exemplo.com',
  password: '',
  role: UserRole.couple,
  emailVerified: true,
  onboardingComplete: true,
);

const _partnerProfile = Profile(
  id: 'u-partner',
  fullName: 'Miguel Costa',
  email: 'miguel@exemplo.com',
  password: '',
  role: UserRole.partner,
  emailVerified: true,
  onboardingComplete: true,
  businessName: 'Quinta do Lago Azul',
  businessDescription: 'Quinta para casamentos com jardins e vista para o rio.',
  location: 'Sintra',
  categoryLabels: ['Espaços', 'Catering'],
  serviceAreas: ['Lisboa', 'Sintra', 'Cascais'],
  yearsExperience: 8,
  partnerProfileStatus: 'published',
  pricingMode: 'packages',
);

const _guestProfile = Profile(
  id: 'u-guest',
  fullName: 'Rita Mendes',
  email: 'rita@exemplo.com',
  password: '',
  role: UserRole.guest,
  emailVerified: true,
  onboardingComplete: true,
);

Event _event = _baseEvent;

final _baseEvent = Event(
  id: 'w1',
  ownerId: 'u-couple',
  partnerName1: 'Sofia',
  partnerName2: 'Tiago',
  eventDate: _days(214),
  location: 'Sintra',
  venue: 'Quinta do Lago Azul',
  estimatedGuests: 120,
  estimatedBudget: 25000,
  quote: 'O melhor ainda está para vir.',
  guestCode: 'SOFIATIAGO24',
);

final _guests = [
  for (final (i, g) in const [
    ('Ana Ribeiro', 'Família', RsvpStatus.confirmed),
    ('Bruno Lopes', 'Amigos', RsvpStatus.confirmed),
    ('Carla Dias', 'Trabalho', RsvpStatus.pending),
    ('Diogo Faria', 'Amigos', RsvpStatus.declined),
    ('Eva Martins', 'Família', RsvpStatus.confirmed),
    ('Filipe Sousa', 'Família', RsvpStatus.pending),
    ('Gabriela Pinto', 'Amigos', RsvpStatus.confirmed),
    ('Hugo Neves', 'Trabalho', RsvpStatus.pending),
  ].indexed)
    Guest(
      id: 'g$i',
      eventId: 'w1',
      name: g.$1,
      group: g.$2,
      rsvpStatus: g.$3,
      plusOneAllowed: i.isEven,
      createdAt: _days(-30 + i),
      onboardingCompletedAt: _days(-3),
      nickname: i == 5 ? 'Tio Filipe' : null,
    ),
];

final _checklist = [
  ChecklistItem(id: 'c1', eventId: 'w1', title: 'Escolher o local', category: 'Espaço', done: true, dueDate: _days(-20)),
  ChecklistItem(id: 'c2', eventId: 'w1', title: 'Reservar fotógrafo', category: 'Fotografia', dueDate: _days(12), progressPercent: 40),
  ChecklistItem(id: 'c3', eventId: 'w1', title: 'Provar o menu', category: 'Catering', dueDate: _days(30)),
  ChecklistItem(id: 'c4', eventId: 'w1', title: 'Enviar convites', category: 'Convidados', dueDate: _days(45)),
];

EventTask _task(String id, String title, String category, {int due = 10, TaskStatus status = TaskStatus.active}) => EventTask(
      id: id,
      eventId: 'w1',
      source: TaskSource.system,
      title: title,
      description: 'Sugestão com base no que já fizeste.',
      category: category,
      priority: TaskPriority.normal,
      status: status,
      dueDate: _days(due),
      availableAt: _days(-5),
      createdAt: _days(-5),
    );

final _taskState = TaskEngineState(
  systemActive: [
    _task('t1', 'Definir o orçamento', 'budget', due: 3),
    _task('t2', 'Pedir orçamento a fotógrafos', 'photography', due: 14),
    _task('t3', 'Adicionar convidados', 'guests', due: 21),
  ],
  systemDone: [_task('t4', 'Escolher a data', 'wedding', due: -10, status: TaskStatus.completed)],
  notifications: [
    AppNotification(id: 'n1', eventId: 'w1', type: 'task', title: 'Nova tarefa: pedir orçamentos', read: false, createdAt: _days(-1)),
  ],
);

const _budget = Budget(
  eventId: 'w1',
  total: 25000,
  categories: [
    BudgetCategory(name: 'Espaço', amount: 8000, allocated: 9000, partnerCategory: PartnerCategory.venue),
    BudgetCategory(name: 'Catering', amount: 6200, allocated: 7000, partnerCategory: PartnerCategory.catering),
    BudgetCategory(name: 'Fotografia', amount: 1800, allocated: 2500, partnerCategory: PartnerCategory.photography),
    BudgetCategory(name: 'Música', amount: 900, allocated: 1500, partnerCategory: PartnerCategory.music),
    BudgetCategory(name: 'Outros', amount: 400, allocated: 1000),
  ],
);

final _expenses = [
  Expense(id: 'e1', eventId: 'w1', title: 'Sinal da quinta', category: PartnerCategory.venue, amount: 2400, dueDate: _days(-40), paid: true),
  Expense(id: 'e2', eventId: 'w1', title: 'Catering — 1.ª prestação', category: PartnerCategory.catering, amount: 3100, dueDate: _days(20)),
  Expense(id: 'e3', eventId: 'w1', title: 'Fotógrafo — sinal', category: PartnerCategory.photography, amount: 600, dueDate: _days(8)),
  Expense(id: 'e4', eventId: 'w1', title: 'DJ', category: PartnerCategory.music, amount: 900, dueDate: _days(60)),
];

final _partners = [
  for (final (i, p) in const [
    ('Quinta do Lago Azul', 'Espaços', 'venue', 'Sintra', 4.9, 32, 8500.0),
    ('Luz & Grão Fotografia', 'Fotografia', 'photography', 'Lisboa', 4.8, 21, 1800.0),
    ('Sabores da Serra', 'Catering', 'catering', 'Cascais', 4.7, 18, 55.0),
    ('Som de Verão', 'Música', 'music', 'Lisboa', 4.6, 12, 900.0),
    ('Flor de Sal', 'Decoração', 'decoration', 'Sintra', 4.9, 9, 1200.0),
  ].indexed)
    Partner(
      id: 'p$i',
      name: p.$1,
      categoryLabels: [p.$2],
      categorySlugs: [p.$3],
      location: p.$4,
      rating: p.$5,
      reviewCount: p.$6,
      startingPrice: p.$7,
      description: 'Trabalhamos com quem quer um dia simples e bonito, '
          'com tudo tratado ao pormenor.',
    ),
];

// Restaurante com menus por pessoa (abas Menus / Sobre / Avaliações).
const _tasca = Partner(
  id: 'pt',
  name: 'Tasca do Bairro',
  categoryLabels: ['Restaurante'],
  categorySlugs: ['restaurants'],
  location: 'Lisboa',
  rating: 4.8,
  reviewCount: 32,
  startingPrice: 9,
  description: '',
);

final _reviews = [
  Review(
    id: 'r1',
    bookingId: 'b9',
    partnerId: 'p0',
    rating: 5,
    comment: 'Tudo impecável, do início ao fim. Recomendamos!',
    createdAt: _days(-40),
    coupleDisplayName: 'Inês & João',
    accountCreatedAt: _days(-300),
    eventDate: _days(-50),
    location: 'Sintra',
    estimatedGuests: 90,
  ),
  Review(
    id: 'r2',
    bookingId: 'b8',
    partnerId: 'p0',
    rating: 4,
    comment: 'Equipa muito simpática e espaço lindo.',
    createdAt: _days(-90),
    coupleDisplayName: 'Marta & Rui',
    accountCreatedAt: _days(-400),
  ),
];

final _conversations = [
  ChatConversation(id: 'cv1', name: 'Quinta do Lago Azul', avatarSeed: 'a', eventId: 'w1', partnerId: 'p0', lastMessage: 'Temos disponibilidade para essa data!', lastMessageAt: _days(0), unreadCount: 2),
  ChatConversation(id: 'cv2', name: 'Luz & Grão Fotografia', avatarSeed: 'b', eventId: 'w1', partnerId: 'p1', lastMessage: 'Enviei a proposta, vê quando puderes.', lastMessageAt: _days(-1)),
  ChatConversation(id: 'cv3', name: 'Sabores da Serra', avatarSeed: 'c', eventId: 'w1', partnerId: 'p2', lastMessage: 'Obrigado!', lastMessageAt: _days(-4)),
];

final _messages = [
  ChatMessage(id: 'm1', conversationId: 'cv1', fromPartner: false, isQuoteRequestNotice: true, text: 'Pediu um orçamento para Quinta do Lago Azul. 18/05/2027, 120 convidados', sentAt: _days(-2)),
  ChatMessage(id: 'm2', conversationId: 'cv1', fromPartner: false, text: 'Olá! Ainda têm disponibilidade para maio?', sentAt: _days(-2)),
  ChatMessage(id: 'm3', conversationId: 'cv1', fromPartner: true, text: 'Olá Sofia! Temos disponibilidade para essa data!', sentAt: _days(-1)),
  ChatMessage(id: 'm4', conversationId: 'cv1', fromPartner: true, proposalId: 'pr1', proposalTitle: 'Pacote Jardim', proposalPrice: 8500, proposalDepositAmount: 2550, sentAt: _days(0)),
];

final _bookings = [
  Booking(id: 'b1', partnerId: 'u-partner', eventId: 'w1', clientName: 'Sofia & Tiago', avatarSeed: 'a', eventDate: _days(214), city: 'Sintra', category: 'Espaços', packageLabel: 'Pacote Jardim', messageFromCouple: 'Olá! Queríamos saber se têm disponibilidade para a nossa data, somos cerca de 120 pessoas.', fromQuoteRequest: true),
  Booking(id: 'b2', partnerId: 'u-partner', eventId: 'w2', clientName: 'Inês & João', avatarSeed: 'b', eventDate: _days(120), city: 'Cascais', category: 'Espaços', packageLabel: 'Pacote Clássico', status: BookingStatus.emAnalise, fromQuoteRequest: true, proposalSent: true),
  Booking(id: 'b3', partnerId: 'u-partner', eventId: 'w3', clientName: 'Marta & Rui', avatarSeed: 'c', eventDate: _days(40), city: 'Lisboa', category: 'Espaços', packageLabel: 'Pacote Jardim', status: BookingStatus.confirmado),
  Booking(id: 'b4', partnerId: 'u-partner', eventId: 'w4', clientName: 'Ana & Pedro', avatarSeed: 'd', eventDate: _days(-30), city: 'Sintra', category: 'Espaços', packageLabel: 'Pacote Clássico', status: BookingStatus.concluido),
];

List<Booking> _bookingsFor(BookingStatus? s) {
  if (s == null) return _bookings;
  return _bookings.where((b) => b.status == s).toList();
}

PartnerAnalytics _analytics(AnalyticsPeriod period) {
  final n = period == AnalyticsPeriod.year ? 12 : period.days;
  List<AnalyticsPoint> series(double base, double wave, int seed) => [
        for (var i = 0; i < n; i++)
          AnalyticsPoint(
            period == AnalyticsPeriod.year
                ? DateTime(_now.year, _now.month - (n - 1 - i), 1)
                : _days(-(n - 1 - i)),
            (base + wave * ((i * 7 + seed) % 5)).toDouble(),
          ),
      ];
  final rev = series(period == AnalyticsPeriod.year ? 9000 : 300, 400, 1);
  final prev = series(period == AnalyticsPeriod.year ? 7000 : 250, 300, 3);
  double sum(List<AnalyticsPoint> s) => s.fold(0, (a, p) => a + p.value);
  return PartnerAnalytics(
    period: period,
    revenue: sum(rev),
    previousRevenue: sum(prev),
    revenueSeries: rev,
    previousRevenueSeries: prev,
    bookings: 6,
    previousBookings: 4,
    bookingsSeries: series(0, 1, 2),
    requests: 18,
    previousRequests: 14,
    requestsSeries: series(0, 1, 4),
    proposals: 11,
    accepted: 6,
    requestsByWeek: [
      for (var i = 0; i < 8; i++) AnalyticsPoint(_days(-7 * (7 - i)), [2, 3, 1, 4, 3, 5, 2, 4][i].toDouble()),
    ],
    averageRating: 4.8,
    reviewCount: 32,
  );
}

const _guestEvent = GuestEvent(
  eventId: 'w1',
  partnerName1: 'Sofia',
  partnerName2: 'Tiago',
  venue: 'Quinta do Lago Azul',
  location: 'Sintra',
  quote: 'O melhor ainda está para vir.',
  ceremonyTime: '16:00',
  welcomeMessage: 'Estamos muito felizes por partilhar este dia convosco.',
);

// --------------------------------------------------------------- fakes

class _FakeAuth extends AuthController {
  _FakeAuth(this.initial);
  final AuthState initial;
  @override
  AuthState build() => initial;
}

class _FakeEvent extends EventController {
  _FakeEvent(this.event);
  final Event? event;
  @override
  EventState build() => EventState(event: event);
}

class _FakeGuests extends GuestsController {
  @override
  GuestsState build() => GuestsState(guests: _guests);
}

class _FakeBudget extends BudgetController {
  @override
  BudgetState build() => const BudgetState(budget: _budget);
}

class _FakeExpenses extends ExpenseController {
  @override
  ExpenseState build() => ExpenseState(expenses: _expenses);
}

class _FakeChecklist extends ChecklistController {
  @override
  ChecklistState build() => ChecklistState(items: _checklist);
}

class _FakeTasks extends TaskEngineController {
  @override
  TaskEngineState build() => _taskState;
  @override
  Future<void> recompute() async {}
}

class _FakeChatList extends ChatListController {
  @override
  ChatListState build() => ChatListState(conversations: _conversations);
  @override
  Future<void> load(String eventId) async {}
}

class _FakeFavorites extends FavoritePartnersController {
  @override
  FavoritePartnersState build() => const FavoritePartnersState(partnerIds: {'p1'});
}

class _FakeSeating extends SeatingController {
  @override
  SeatingState build() => SeatingState(
        hasVenue: true,
        totalTables: 12,
        tables: [
          SeatingTable(id: 's1', eventId: 'w1', name: 'Família da noiva', guestIds: [for (var i = 0; i < 8; i++) 'g$i']),
          const SeatingTable(id: 's2', eventId: 'w1', name: 'Amigos da faculdade', guestIds: ['g0', 'g1', 'g4']),
        ],
        venueTypes: const [
          VenueTableType(id: 'vt1', partnerId: 'p0', shape: TableShape.round, seats: 8, quantity: 6),
          VenueTableType(id: 'vt2', partnerId: 'p0', shape: TableShape.square, seats: 8, quantity: 4),
          VenueTableType(id: 'vt3', partnerId: 'p0', shape: TableShape.rectangular, seats: 8, quantity: 2),
        ],
      );
}

bool _maintenanceOn = false;

class _FakeMaintenance extends MaintenanceController {
  @override
  MaintenanceState build() => MaintenanceState(couple: _maintenanceOn);
}

class _FakeVenueTables extends PartnerVenueTablesController {
  @override
  PartnerVenueTablesState build() => const PartnerVenueTablesState(tableTypes: [
        VenueTableType(id: 'vt1', partnerId: 'u-partner', shape: TableShape.round, seats: 10, quantity: 12),
        VenueTableType(id: 'vt2', partnerId: 'u-partner', shape: TableShape.rectangular, seats: 20, quantity: 1),
      ]);
}

class _FakeChatThread extends ChatThreadController {
  _FakeChatThread(super.conversationId);
  @override
  ChatThreadState build() => ChatThreadState(messages: _messages);
}

class _FakePartnerChatThread extends PartnerChatThreadController {
  _FakePartnerChatThread(super.conversationId);
  @override
  ChatThreadState build() => ChatThreadState(messages: _messages);
}

// ------------------------------------------------------------ overrides

List<Override> _overrides(AuthState auth) => [
      authControllerProvider.overrideWith(() => _FakeAuth(auth)),
      maintenanceControllerProvider.overrideWith(_FakeMaintenance.new),
      eventControllerProvider.overrideWith(
        () => _FakeEvent(auth.profile?.role == UserRole.couple && auth.status == AuthStatus.active ? _event : null),
      ),
      guestsControllerProvider.overrideWith(_FakeGuests.new),
      budgetControllerProvider.overrideWith(_FakeBudget.new),
      expenseControllerProvider.overrideWith(_FakeExpenses.new),
      checklistControllerProvider.overrideWith(_FakeChecklist.new),
      taskEngineControllerProvider.overrideWith(_FakeTasks.new),
      chatListControllerProvider.overrideWith(_FakeChatList.new),
      favoritePartnersControllerProvider.overrideWith(_FakeFavorites.new),
      seatingControllerProvider.overrideWith(_FakeSeating.new),
      partnerVenueTablesControllerProvider.overrideWith(_FakeVenueTables.new),
      chatThreadControllerProvider('cv1').overrideWith(() => _FakeChatThread('cv1')),
      partnerChatThreadControllerProvider('cv1').overrideWith(() => _FakePartnerChatThread('cv1')),
      // Menus por dar (276): 4 pagos sem nome, dois convidados com menu.
      unnamedMenusProvider.overrideWith((ref, id) async => const [
            UnnamedMenu('b1', 'Menu Tasca', 'Tasca do Bairro', null, ['c1', 'c2', 'c3']),
            UnnamedMenu('b1', 'Menu Petiscos', 'Tasca do Bairro', null, ['c4']),
          ]),
      eventMenuHoldersProvider.overrideWith((ref, id) async => const {'g0': 'Menu Tasca', 'g1': 'Menu Criança'}),
      myEventMenusProvider.overrideWith((ref, id) async => const [
            MyEventMenu('c5', 'b1', 'Menu Criança', 'Tasca do Bairro', null, true, false, 'Rafael'),
          ]),
      unreadMessagesCountProvider.overrideWith((ref) async => 2),
      partnerUnreadMessagesCountProvider.overrideWith((ref) async => 1),
      coupleBookingsProvider.overrideWith((ref) async => [
            CoupleBooking(id: 'cb1', eventId: 'w1', partnerName: 'Quinta do Lago Azul', category: 'Espaços', serviceDate: _days(214), amount: 8500, status: BookingStatus.confirmado),
            CoupleBooking(id: 'cb2', eventId: 'w1', partnerName: 'Luz & Grão Fotografia', category: 'Fotografia', serviceDate: _days(214), amount: 1800, status: BookingStatus.aceite, pendingDepositPaymentId: 'pay1', depositAmount: 540),
          ]),
      pendingProposalsProvider.overrideWith((ref) async => [
            ReceivedProposal(id: 'pr1', eventId: 'w1', partnerName: 'Sabores da Serra', category: 'Catering', title: 'Menu Primavera', description: 'Entradas, prato principal e sobremesa.', price: 6600, depositAmount: 1980, eventDate: _days(214)),
          ]),
      platformCommissionPercentageProvider.overrideWith((ref) async => 10),
      platformDepositPercentageProvider.overrideWith((ref) async => 30),
      coupleSupportTicketsProvider.overrideWith((ref) async => const []),
      partnerSupportTicketsProvider.overrideWith((ref) async => const []),
      reviewForBookingProvider.overrideWith((ref, id) async => null),
      partnersProvider.overrideWith((ref, slug) async =>
          slug == null ? _partners : _partners.where((p) => p.categorySlugs.contains(slug)).toList()),
      partnerByIdProvider.overrideWith((ref, id) async => id == 'pt' ? _tasca : _partners.firstWhere((p) => p.id == id, orElse: () => _partners.first)),
      partnerCategoryOptionsProvider.overrideWith((ref) async => const [
            PartnerCategoryOption(id: '1', label: 'Espaços', slug: 'venue'),
            PartnerCategoryOption(id: '2', label: 'Fotografia', slug: 'photography'),
            PartnerCategoryOption(id: '3', label: 'Catering', slug: 'catering'),
            PartnerCategoryOption(id: '4', label: 'Música', slug: 'music'),
            PartnerCategoryOption(id: '5', label: 'Decoração', slug: 'decoration'),
          ]),
      partnerPackagesForProvider.overrideWith((ref, id) async => id == 'pt'
          ? const [
              ServicePackage(id: 'tm1', partnerId: 'pt', name: 'Menu Tasca', price: 18, priceUnit: 'person', includes: ['Prato do dia', 'uma bebida', 'café']),
              ServicePackage(id: 'tm2', partnerId: 'pt', name: 'Menu Petiscos', price: 22, priceUnit: 'person', includes: ['5 petiscos para partilhar e bebida'], position: 1),
              ServicePackage(id: 'tm3', partnerId: 'pt', name: 'Menu Criança', price: 9, priceUnit: 'person', includes: ['Prato pequeno e sumo'], position: 2),
            ]
          : const [
              ServicePackage(id: 'sp1', partnerId: 'p0', name: 'Pacote Jardim', price: 8500, isStartingPrice: true),
              ServicePackage(id: 'sp2', partnerId: 'p0', name: 'Pacote Clássico', price: 11000),
            ]),
      partnerVenueCapacityProvider.overrideWith((ref, id) async => 140),
      // Reservar mesa (17–20): os extras e o que vem incluído na Tasca.
      partnerExtrasForProvider.overrideWith((ref, id) async => const [
            ServiceExtra(id: 'x1', partnerId: 'pt', name: 'Pão e azeitonas', price: 2.5, section: 'starters'),
            ServiceExtra(id: 'x2', partnerId: 'pt', name: 'Tábua de queijos', price: 9, section: 'starters', position: 1),
            ServiceExtra(id: 'x5', partnerId: 'pt', name: 'Água das Pedras', price: 1.8, section: 'drinks', position: 2),
            ServiceExtra(id: 'x4', partnerId: 'pt', name: 'Vinho da casa, copo', price: 3, section: 'drinks', position: 3),
            ServiceExtra(id: 'x3', partnerId: 'pt', name: 'Jarro de sangria', price: 14, section: 'drinks', position: 4),
            ServiceExtra(id: 'x6', partnerId: 'pt', name: 'Arroz doce', price: 4, section: 'desserts', position: 5),
          ]),
      partnerExtraStructureProvider.overrideWith((ref, id) async => (const <ExtraGroup>[], const <ExtraPlacement>[])),
      partnerPackageLinksForProvider.overrideWith((ref, id) async => const [
            PackageLink(id: 'l1', packageId: 'tm1', relation: 'includes', extraId: 'x5'),
            PackageLink(id: 'l2', packageId: 'tm2', relation: 'includes', extraId: 'x5'),
          ]),
      partnerPortfolioForProvider.overrideWith((ref, id) async => const []),
      partnerRelationshipStatusProvider.overrideWith((ref, id) async => PartnerRelationshipStatus.none),
      publicReviewsForPartnerProvider.overrideWith((ref, id) async => _reviews),
      eventGalleryPhotosProvider.overrideWith((ref, id) async => [
            for (var i = 0; i < 9; i++)
              GalleryPhoto(id: 'ph$i', eventId: 'w1', uploadedBy: 'u-guest', storagePath: 'x/$i.jpg', imageUrl: 'https://example.invalid/$i.jpg', status: i < 2 ? 'pending' : 'approved', createdAt: _days(-i)),
          ]),
      // Publicações (galeria social): autor, gostos e comentários.
      galleryFeedMetaProvider.overrideWith((ref, id) async => {
            for (var i = 0; i < 9; i++)
              'ph$i': GalleryPostMeta(
                photoId: 'ph$i',
                uploadedBy: 'u-guest',
                authorName: i.isEven ? 'Carolina Faria' : 'Sofia Silva',
                authorIsCouple: i.isOdd,
                likeCount: 31 - i,
                likedByMe: i == 2,
                commentCount: 6,
              ),
          }),
      galleryLikersProvider.overrideWith((ref, id) async => const [
            (profileId: 'u-ar', name: 'Avó Rosa', avatarUrl: null),
            (profileId: 'u-mc', name: 'Miguel Costa', avatarUrl: null),
          ]),
      galleryCommentsProvider.overrideWith((ref, id) async => [
            GalleryComment(id: 'cm1', profileId: 'u-ar', authorName: 'Avó Rosa', body: 'Que bonito!', createdAt: _days(0)),
          ]),
      guestEventsProvider.overrideWith((ref) async => const [_guestEvent]),
      myGuestRowProvider.overrideWith((ref, id) async => _guests.first),
      mySeatingTableProvider.overrideWith((ref, id) async => 3),
      myTableRosterProvider.overrideWith((ref, id) async => const [
            TableMate(guestId: 'g1', fullName: 'Bruno Lopes', group: 'Amigos', plusOneAllowed: false),
            TableMate(guestId: 'g4', fullName: 'Eva Martins', group: 'Família', plusOneAllowed: true, plusOneName: 'Nuno'),
          ]),
      partnerBookingsProvider.overrideWith((ref, s) async => _bookingsFor(s)),
      partnerAnalyticsProvider.overrideWith((ref, period) async => _analytics(period)),
      partnerConversationsProvider.overrideWith((ref) async => _conversations),
      partnerNotificationsProvider.overrideWith((ref) async => [
            PartnerNotification(id: 'pn1', title: 'Novo pedido de Sofia & Tiago', read: false, createdAt: _days(0)),
          ]),
      partnerPortfolioProvider.overrideWith((ref) async => const []),
      partnerReviewsProvider.overrideWith((ref) async => _reviews),
      partnerStripeStatusProvider.overrideWith((ref) async => const PartnerStripeStatus(hasAccount: true, chargesEnabled: true, payoutsEnabled: false)),
      partnerConnectStatusProvider.overrideWith((ref) async => const ConnectStatus(
            hasAccount: true,
            detailsSubmitted: true,
            chargesEnabled: true,
            payoutsEnabled: true,
            bankLast4: '4821',
            availableCents: 124000,
            pendingCents: 25500,
            eventuallyDue: ['individual.verification.document'],
            payouts: [ConnectPayout(id: 'po1', amountCents: 80000, status: 'paid')],
          )),
      partnerBalanceProvider.overrideWith((ref) async => const PartnerBalanceData(received: 12400, pendingDeposits: 2550, uncollectedBalance: 5950)),
      // Menus e preços como nos mockups 08, 42 e 44 (Tasca do Bairro).
      partnerPricingProvider.overrideWith((ref) async => const PartnerPricingData(
            pricingMode: 'packages',
            packages: [
              ServicePackage(id: 'sp1', partnerId: 'u-partner', name: 'Menu Tasca', price: 18, priceUnit: 'person', includes: ['Prato do dia'], excludes: null,
                  isGroup: true, groupPrice: 20),
              ServicePackage(id: 'sp2', partnerId: 'u-partner', name: 'Menu Petiscos', price: 22, priceUnit: 'person', includes: ['5 petiscos para partilhar e bebida'], position: 1,
                  isGroup: true, groupOnly: true),
              ServicePackage(id: 'sp3', partnerId: 'u-partner', name: 'Menu Criança', price: 9, priceUnit: 'person', includes: ['Prato pequeno e sumo'], position: 2),
            ],
          )),
      partnerOwnExtrasProvider.overrideWith((ref) async => const [
            ServiceExtra(id: 'x1', partnerId: 'u-partner', name: 'Pão e azeitonas', price: 2.5, section: 'starters'),
            ServiceExtra(id: 'x2', partnerId: 'u-partner', name: 'Pica-pau', price: 12, section: 'starters', position: 1),
            ServiceExtra(id: 'x3', partnerId: 'u-partner', name: 'Jarro de sangria', price: 14, section: 'drinks', position: 2, vatRate: 23),
            ServiceExtra(id: 'x4', partnerId: 'u-partner', name: 'Vinho da casa, copo', price: 3, section: 'drinks', position: 3, vatRate: 23),
            ServiceExtra(id: 'x5', partnerId: 'u-partner', name: 'Água das Pedras', price: 1.8, section: 'drinks', position: 4, vatRate: 23),
            ServiceExtra(id: 'x6', partnerId: 'u-partner', name: 'Arroz doce', price: 4, section: 'desserts', position: 5),
          ]),
      partnerExtraGroupsProvider.overrideWith((ref) async => const [
            ExtraGroup(id: 'g1', partnerId: 'u-partner', kind: 'part', base: 'drinks', name: 'Vinhos'),
            ExtraGroup(id: 'g2', partnerId: 'u-partner', kind: 'part', base: 'drinks', name: 'Cervejas', position: 1),
            ExtraGroup(id: 'g3', partnerId: 'u-partner', kind: 'part', base: 'drinks', name: 'Sumos e águas', position: 2),
            ExtraGroup(id: 'g4', partnerId: 'u-partner', kind: 'section', name: 'Petiscos para partilhar'),
          ]),
      partnerExtraPlacementsProvider.overrideWith((ref) async => const [
            ExtraPlacement(extraId: 'x1', base: 'starters'),
            ExtraPlacement(extraId: 'x2', base: 'starters'),
            ExtraPlacement(extraId: 'x3', base: 'drinks'),
            ExtraPlacement(extraId: 'x4', groupId: 'g1'),
            ExtraPlacement(extraId: 'x5', groupId: 'g3'),
            ExtraPlacement(extraId: 'x6', base: 'desserts'),
          ]),
      partnerPackageLinksProvider.overrideWith((ref) async => const [
            PackageLink(id: 'l1', packageId: 'sp1', relation: 'includes', extraId: 'x4'),
            PackageLink(id: 'l2', packageId: 'sp1', relation: 'excludes', base: 'starters'),
            PackageLink(id: 'l3', packageId: 'sp1', relation: 'excludes', base: 'desserts'),
            PackageLink(id: 'l4', packageId: 'sp1', relation: 'group_includes', extraId: 'x1'),
            PackageLink(id: 'l5', packageId: 'sp1', relation: 'group_includes', extraId: 'x3'),
          ]),
      partnerGroupThresholdProvider.overrideWith((ref) async => 9),
      partnerIngredientsProvider.overrideWith((ref) async => const [
            Ingredient(id: 'i1', name: 'Bacalhau', unitPrice: 14, unit: 'kg'),
            Ingredient(id: 'i2', name: 'Batata', unitPrice: 0.9, unit: 'kg'),
            Ingredient(id: 'i3', name: 'Azeite', unitPrice: 7.5, unit: 'l'),
            Ingredient(id: 'i4', name: 'Ovo', unitPrice: 0.25, unit: 'un'),
            Ingredient(id: 'i5', name: 'Vinho, copo', unitPrice: 6.8, unit: 'un'),
          ]),
      partnerItemIngredientsProvider.overrideWith((ref) async => const [
            ItemIngredient(id: 'ii1', packageId: 'sp1', ingredientId: 'i1', qty: 0.18),
            ItemIngredient(id: 'ii2', packageId: 'sp1', ingredientId: 'i2', qty: 0.2),
            ItemIngredient(id: 'ii3', packageId: 'sp1', ingredientId: 'i3', qty: 0.03),
            ItemIngredient(id: 'ii4', packageId: 'sp1', ingredientId: 'i4', qty: 1),
            ItemIngredient(id: 'ii5', packageId: 'sp1', ingredientId: 'i5', qty: 0.2),
          ]),
      partnerItemTargetsProvider.overrideWith((ref) async => const {'sp1': 75.0}),
    ];

// ------------------------------------------------------------- harness

Future<void> _loadFonts() async {
  final manifest = json.decode(await rootBundle.loadString('FontManifest.json')) as List;
  for (final family in manifest.cast<Map<String, dynamic>>()) {
    final loader = FontLoader(family['family'] as String);
    for (final font in (family['fonts'] as List).cast<Map<String, dynamic>>()) {
      loader.addFont(rootBundle.load(font['asset'] as String));
    }
    await loader.load();
  }
}

/// Mostra [location] para a conta [auth] e grava `goldens/<name>.png`.
/// [after] corre depois de o ecrã aparecer (ex: abrir uma folha).
Future<void> _shoot(
  WidgetTester tester,
  String name,
  AuthState auth,
  String location, {
  Object? extra,
  Future<void> Function(WidgetTester tester)? after,
  bool settle = true,
}) async {
  tester.view.physicalSize = const Size(1170, 2532);
  tester.view.devicePixelRatio = 3;
  // Barra das horas e da bateria (iPhone: 47 em cima, 34 em baixo), para
  // as capturas mostrarem o topo como no telemóvel.
  tester.view.padding = const FakeViewPadding(top: 141, bottom: 102);
  tester.view.viewPadding = const FakeViewPadding(top: 141, bottom: 102);
  addTearDown(tester.view.reset);

  final previousOnError = FlutterError.onError;
  final errors = <String>[];
  // Imagens de rede falham sempre em testes (não há rede) — não é um
  // problema do ecrã, por isso não deixa o teste falhar por isso.
  FlutterError.onError = (details) {
    final text = details.exceptionAsString();
    if (text.contains('HTTP') || text.contains('NetworkImage') || text.contains('ImageCodec')) return;
    errors.add(text);
  };
  debugDisableShadows = false;
  try {
    await tester.runAsync(preloadDeferredPages);
    await tester.pumpWidget(
      ProviderScope(
        overrides: _overrides(auth),
        child: const CopoDaguaApp(),
      ),
    );
    await tester.pump(const Duration(milliseconds: 50));
    final context = tester.element(find.byType(Navigator).first);
    GoRouter.of(context).go(location, extra: extra);
    // Ecrãs deferred (LazyPage): constrói-os e deixa o loadLibrary()
    // terminar fora do relógio falso; depois, as imagens locais (assets).
    await tester.pump();
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 400)));
    await tester.pump();
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 400)));
    for (var i = 0; i < 10; i++) {
      await tester.pump(const Duration(milliseconds: 120));
    }
    if (after != null) {
      await after(tester);
      // `settle: false` fotografa a meio de uma animação.
      for (var i = 0; settle && i < 10; i++) {
        await tester.pump(const Duration(milliseconds: 120));
      }
    }
    await expectLater(find.byType(CopoDaguaApp), matchesGoldenFile('goldens/$name.png'));
  } finally {
    debugDisableShadows = true;
    FlutterError.onError = previousOnError;
  }
  if (errors.isNotEmpty) {
    // ignore: avoid_print
    print('[$name] ${errors.length} erro(s) de layout/render:\n${errors.join('\n---\n')}');
  }
  // Desmonta para não deixar timers/animações pendentes.
  await tester.pumpWidget(const SizedBox());
  await tester.pump(const Duration(seconds: 2));
}

/// Fotografa a meio de uma animação de navegação (pedido do utilizador,
/// 2026-10-20: confirmar que as animações aparecem com sessão iniciada).
Future<void> _shootTransition(
  WidgetTester tester,
  String name,
  AuthState auth,
  String from,
  void Function(GoRouter router) navigate,
) async {
  tester.view.physicalSize = const Size(1170, 2532);
  tester.view.devicePixelRatio = 3;
  // Barra das horas e da bateria (iPhone: 47 em cima, 34 em baixo), para
  // as capturas mostrarem o topo como no telemóvel.
  tester.view.padding = const FakeViewPadding(top: 141, bottom: 102);
  tester.view.viewPadding = const FakeViewPadding(top: 141, bottom: 102);
  addTearDown(tester.view.reset);
  final previousOnError = FlutterError.onError;
  FlutterError.onError = (details) {
    final text = details.exceptionAsString();
    if (text.contains('HTTP') || text.contains('NetworkImage') || text.contains('ImageCodec')) return;
    previousOnError?.call(details);
  };
  debugDisableShadows = false;
  try {
    await tester.runAsync(preloadDeferredPages);
    await tester.pumpWidget(ProviderScope(overrides: _overrides(auth), child: const CopoDaguaApp()));
    await tester.pump(const Duration(milliseconds: 50));
    final router = GoRouter.of(tester.element(find.byType(Navigator).first));
    router.go(from);
    await tester.pump();
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 400)));
    await tester.pump();
    await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 400)));
    for (var i = 0; i < 10; i++) {
      await tester.pump(const Duration(milliseconds: 120));
    }
    navigate(router);
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 140));
    await expectLater(find.byType(CopoDaguaApp), matchesGoldenFile('goldens/$name.png'));
  } finally {
    debugDisableShadows = true;
    FlutterError.onError = previousOnError;
  }
  await tester.pumpWidget(const SizedBox());
  await tester.pump(const Duration(seconds: 2));
}

/// Toca no primeiro widget com este texto (ou ícone) — para fotografar as
/// páginas e folhas que só abrem a partir de um botão.
Future<void> Function(WidgetTester) _tapText(String text) => (t) async {
      final f = find.text(text);
      if (f.evaluate().isEmpty) return;
      await t.ensureVisible(f.first);
      await t.pump(const Duration(milliseconds: 100));
      await t.tap(f.first, warnIfMissed: false);
    };

/// Dá um casamento ao controlador (nos testes não há nenhum carregado e
/// os botões "+" não faziam nada) e toca no "+".
Future<void> Function(WidgetTester) _addWith(void Function(ProviderContainer c) setup) => (t) async {
      final c = ProviderScope.containerOf(t.element(find.byType(AddActionButton).first));
      setup(c);
      await t.tap(find.byType(AddActionButton).first, warnIfMissed: false);
    };

Future<void> Function(WidgetTester) _tapAdd() => (t) async {
      final f = find.byType(AddActionButton);
      if (f.evaluate().isEmpty) return;
      await t.tap(f.first, warnIfMissed: false);
    };

Future<void> Function(WidgetTester) _tapIcon(IconData icon) => (t) async {
      final f = find.byIcon(icon);
      if (f.evaluate().isEmpty) return;
      await t.tap(f.first, warnIfMissed: false);
    };

AuthState _active(Profile p) => AuthState(status: AuthStatus.active, profile: p);

void main() {
  setUpAll(() async {
    await _loadFonts();
    // Alguns ecrãs (Orçamento, Serviços tratados, Perfil do parceiro,
    // onboarding do parceiro) chamam o Supabase diretamente. Sem isto o
    // teste falhava com "You must initialize the supabase instance". Um
    // endereço local que não responde: os pedidos falham logo (nunca
    // chegam à base de dados real) e os ecrãs mostram o seu estado vazio.
    SharedPreferences.setMockInitialValues({});
    try {
      await Supabase.initialize(
        url: 'http://127.0.0.1:9',
        publishableKey: 'test',
        authOptions: const FlutterAuthClientOptions(autoRefreshToken: false),
      );
    } catch (_) {}
  });

  final couple = _active(_coupleProfile);
  final partner = _active(_partnerProfile);
  final guest = _active(_guestProfile);
  const signedOut = AuthState.unauthenticated();

  // Sem sessão
  testWidgets('00 boas-vindas', (t) => _shoot(t, '00_welcome', signedOut, '/welcome'));
  testWidgets('01 login', (t) => _shoot(t, '01_login', signedOut, '/login'));
  testWidgets('03 registo', (t) => _shoot(t, '03_register', signedOut, '/register?role=couple'));
  testWidgets('04 onboarding', (t) => _shoot(
        t,
        '04_onboarding',
        const AuthState(status: AuthStatus.onboardingIncomplete, profile: _coupleProfile),
        '/onboarding',
      ));
  // Casamento: 5 passos (o «Quem pode ir» só aparece em eventos abertos).
  for (var i = 1; i < 5; i++) {
    testWidgets('04 onboarding passo ${i + 1}', (t) => _shoot(
          t,
          '04_onboarding_${i + 1}',
          const AuthState(status: AuthStatus.onboardingIncomplete, profile: _coupleProfile),
          '/onboarding?step=$i',
        ));
  }

  // Casal
  for (final (name, path) in const [
    ('10_casal_perfil', '/home'),
    ('11_casal_casamento', '/wedding'),
    ('12_casal_tarefas', '/tasks'),
    ('13_casal_checklist', '/checklist'),
    ('14_casal_orcamento', '/budget'),
    ('15_casal_convidados', '/guests'),
    ('16_casal_convidado', '/guests/g0'),
    ('16b_casal_convidar', '/guests/convidar'),
    ('17_casal_lugares', '/seating'),
    ('18_casal_parceiros', '/partners'),
    ('19_casal_chat', '/chat'),
    ('21_casal_galeria', '/gallery'),
    ('22_casal_calendario', '/calendar'),
    ('23_casal_reservas', '/bookings'),
    ('24_casal_definicoes', '/settings'),
    ('25_casal_suporte', '/support'),
    ('28_casal_para_convidados', '/guest-page'),
    ('29_casal_presentes', '/gift-list'),
    ('29b_casal_pedidos', '/guests/pedidos'),
  ]) {
    testWidgets(name, (t) => _shoot(t, name, couple, path));
  }
  testWidgets('20_casal_conversa', (t) => _shoot(t, '20_casal_conversa', couple, '/chat/cv1', extra: _conversations.first));
  testWidgets('27_casal_parceiro_folha', (t) => _shoot(
        t,
        '27_casal_parceiro_folha',
        couple,
        '/partners',
        after: (t) async {
          final ctx = t.element(find.byType(PartnersListScreen));
          PartnerDetailScreen.show(ctx, _partners.first);
        },
      ));

  // Reservar mesa (17, 17e e 20).
  TableChooseArgs tableArgs({DateTime? date}) {
    const menus = [
      ServicePackage(id: 'tm1', partnerId: 'pt', name: 'Menu Tasca', price: 18, priceUnit: 'person', includes: ['Prato do dia', 'uma bebida', 'café']),
      ServicePackage(id: 'tm2', partnerId: 'pt', name: 'Menu Petiscos', price: 22, priceUnit: 'person', includes: ['5 petiscos para partilhar e bebida'], position: 1),
      ServicePackage(id: 'tm3', partnerId: 'pt', name: 'Menu Criança', price: 9, priceUnit: 'person', includes: ['Prato pequeno e sumo'], position: 2),
    ];
    final d = TableDraft(
      partnerId: 'pt',
      partnerName: 'Tasca do Bairro',
      date: date ?? DateTime(2027, 1, 9),
      time: '20:30',
      people: 6,
      eachPays: false,
    )
      ..setMenu('tm1', 4)
      ..setMenu('tm2', 1)
      ..setMenu('tm3', 1)
      ..setMenuExtra('tm1', 'x4', 2)
      ..setSplit('x1', 1);
    return TableChooseArgs(draft: d, menus: menus);
  }
  testWidgets('60_mesa_menu', (t) => _shoot(t, '60_mesa_menu', couple, '/reservar-mesa', extra: tableArgs()));
  Future<void> tapLabel(WidgetTester t, String label) async {
    final f = find.bySemanticsLabel(label);
    if (f.evaluate().isEmpty) return;
    await t.tap(f.first, warnIfMissed: false);
    for (var i = 0; i < 8; i++) {
      await t.pump(const Duration(milliseconds: 120));
    }
  }
  testWidgets('60e_mesa_sair', (t) => _shoot(t, '60e_mesa_sair', couple, '/reservar-mesa', extra: tableArgs(), after: (t) => tapLabel(t, 'Fechar')));
  testWidgets('60f_mesa_info', (t) => _shoot(t, '60f_mesa_info', couple, '/reservar-mesa', extra: tableArgs(), after: (t) => tapLabel(t, 'Saber mais: Os extras de cada menu')));
  testWidgets('60b_mesa_dividir', (t) => _shoot(t, '60b_mesa_dividir', couple, '/reservar-mesa', extra: tableArgs(),
      after: (t) async {
        for (final x in ['Próximo menu', 'Próximo menu', 'Para dividir']) {
          await _tapText(x)(t);
          for (var i = 0; i < 6; i++) {
            await t.pump(const Duration(milliseconds: 120));
          }
        }
      }));
  testWidgets('60c_mesa_resumo', (t) => _shoot(t, '60c_mesa_resumo', couple, '/reservar-mesa', extra: tableArgs(),
      after: (t) async {
        for (final x in ['Próximo menu', 'Próximo menu', 'Para dividir', 'Ver e pagar']) {
          await _tapText(x)(t);
          for (var i = 0; i < 6; i++) {
            await t.pump(const Duration(milliseconds: 120));
          }
        }
      }));
  // Menus por dar (276): o Resumo, a aba Convidados, «Para quem é?» e o menu dado.
  testWidgets('61_resumo_menus', (t) => _shoot(t, '61_resumo_menus', couple, '/evento'));
  // Topo preso ao descer (a meio e preso): painel e perfil do parceiro.
  Future<void> Function(WidgetTester) scrollBy(double dy) => (t) async {
        final s = find.byType(Scrollable).first;
        await t.drag(s, Offset(0, -dy), warnIfMissed: false);
        for (var i = 0; i < 6; i++) {
          await t.pump(const Duration(milliseconds: 60));
        }
      };
  testWidgets('60g_mesa_menu_preso', (t) => _shoot(t, '60g_mesa_menu_preso', couple, '/reservar-mesa', extra: tableArgs(), after: scrollBy(140), settle: false));
  testWidgets('62a0_painel_desce_40', (t) => _shoot(t, '62a0_painel_desce_40', couple, '/evento', after: scrollBy(58), settle: false));
  testWidgets('62a1_painel_desce_80', (t) => _shoot(t, '62a1_painel_desce_80', couple, '/evento', after: scrollBy(98), settle: false));
  testWidgets('62a_painel_desce_meio', (t) => _shoot(t, '62a_painel_desce_meio', couple, '/evento', after: scrollBy(120), settle: false));
  testWidgets('62a2_painel_desce_caixa', (t) => _shoot(t, '62a2_painel_desce_caixa', couple, '/evento', after: scrollBy(215), settle: false));
  testWidgets('62b_painel_preso', (t) => _shoot(t, '62b_painel_preso', couple, '/evento', after: scrollBy(520), settle: false));
  for (final (n, dy) in const [('0', 0.0), ('1', 90.0), ('2', 180.0), ('3', 270.0), ('4', 600.0)]) {
    testWidgets('63${n}_restaurante_desce', (t) => _shoot(t, '63${n}_restaurante_desce', couple, '/parceiro/pt', extra: _tasca, after: scrollBy(dy), settle: false));
  }
  testWidgets('62c0_parceiro_sobe_logo', (t) => _shoot(t, '62c0_parceiro_sobe_logo', couple, '/parceiro/${_partners.first.id}', extra: _partners.first, after: scrollBy(60), settle: false));
  testWidgets('62c1_parceiro_sobe_logo2', (t) => _shoot(t, '62c1_parceiro_sobe_logo2', couple, '/parceiro/${_partners.first.id}', extra: _partners.first, after: scrollBy(95), settle: false));
  testWidgets('62c_parceiro_desce_meio', (t) => _shoot(t, '62c_parceiro_desce_meio', couple, '/parceiro/${_partners.first.id}', extra: _partners.first, after: scrollBy(140), settle: false));
  testWidgets('62d_parceiro_preso', (t) => _shoot(t, '62d_parceiro_preso', couple, '/parceiro/${_partners.first.id}', extra: _partners.first, after: scrollBy(620), settle: false));
  testWidgets('61b_convidados_menus', (t) => _shoot(t, '61b_convidados_menus', couple, '/evento', after: (t) async => orgPanelRequest.value = 1));
  testWidgets('61c_para_quem_e', (t) => _shoot(t, '61c_para_quem_e', couple, '/evento', after: (t) async {
        // Abre o popup como o «Dar a…» do Menu Tasca (o botão fica por
        // baixo do «Convidar» fixo na captura).
        final ctx = t.element(find.byType(Scaffold).first);
        const menus = [UnnamedMenu('b1', 'Menu Tasca', 'Tasca do Bairro', null, ['c1', 'c2', 'c3'])];
        unawaited(showGiveMenuSheet(ctx, eventId: 'w1', menuName: 'Menu Tasca', choiceIds: const ['c1'], all: menus, eventName: 'Sofia & Tiago'));
      }));
  testWidgets('61d_menu_recebido', (t) => _shoot(t, '61d_menu_recebido', couple, '/menu-recebido',
      extra: GivenMenuInfo(
          giver: 'Rafael', menu: 'Menu Criança', event: 'Jantar na Tasca do Bairro', partnerName: 'Tasca do Bairro',
          date: DateTime(2027, 1, 9), time: '20:30:00', weddingId: 'w1', choiceId: 'c5')));
  // 20‴ Em cima da hora: amanhã, paga-se já (274).
  testWidgets('60d_mesa_resumo_amanha', (t) => _shoot(t, '60d_mesa_resumo_amanha', couple, '/reservar-mesa',
      extra: tableArgs(date: DateTime.now().add(const Duration(days: 1))),
      after: (t) async {
        for (final x in ['Próximo menu', 'Próximo menu', 'Para dividir', 'Ver e pagar']) {
          await _tapText(x)(t);
          for (var i = 0; i < 6; i++) {
            await t.pump(const Duration(milliseconds: 120));
          }
        }
      }));

  // Parceiro
  for (final (name, path) in const [
    ('30_parceiro_painel', '/partner-home'),
    ('31_parceiro_pedidos', '/partner-requests'),
    ('33_parceiro_mensagens', '/partner-messages'),
    ('35_parceiro_calendario', '/partner-calendar'),
    ('36_parceiro_perfil', '/partner-profile'),
    ('37_parceiro_pagamentos', '/partner-payments'),
    ('37b_parceiro_dados_stripe', '/partner-payments/setup'),
    ('38_parceiro_contratos', '/partner-contracts'),
    ('39_parceiro_resultados', '/partner-stats'),
    ('40_parceiro_avaliacoes', '/partner-reviews'),
    ('41_parceiro_precos', '/partner-pricing'),
    ('42_parceiro_portefolio', '/partner-portfolio'),
    ('43_parceiro_negocio', '/partner-business-info'),
    ('44_parceiro_mesas', '/partner-venue-tables'),
    ('47_parceiro_disponibilidade', '/partner-availability'),
    ('48_parceiro_localizacao', '/partner-location'),
  ]) {
    testWidgets(name, (t) => _shoot(t, name, partner, path));
  }
  // Menus e preços (bloco 1 dos menus): as páginas e popups dos mockups 42, 42a, 42c, 44 e 44a.
  Future<void> Function(WidgetTester) taps(List<String> texts) => (t) async {
        for (final x in texts) {
          // Se já se vê, toca sem deslizar (deslizar punha-o debaixo da barra do topo).
          final f = find.text(x);
          if (f.evaluate().isEmpty) continue;
          final r = t.getRect(f.first);
          if (r.top > 140 && r.bottom < 700) {
            await t.tap(f.first, warnIfMissed: false);
          } else {
            await _tapText(x)(t);
          }
          for (var i = 0; i < 8; i++) {
            await t.pump(const Duration(milliseconds: 120));
          }
        }
      };
  testWidgets('41b_parceiro_editar_menu', (t) => _shoot(t, '41b_parceiro_editar_menu', partner, '/partner-pricing', after: taps(['Menu Tasca'])));
  testWidgets('41c_parceiro_o_que_inclui', (t) => _shoot(t, '41c_parceiro_o_que_inclui', partner, '/partner-pricing', after: taps(['Menu Tasca', 'O que inclui'])));
  testWidgets('41d_parceiro_custo', (t) => _shoot(t, '41d_parceiro_custo', partner, '/partner-pricing', after: taps(['Menu Tasca', 'Custo (só tu vês)'])));
  testWidgets('41e_parceiro_extra', (t) => _shoot(t, '41e_parceiro_extra', partner, '/partner-pricing', after: taps(['Vinho da casa, copo'])));
  testWidgets('41f_parceiro_seccao', (t) => _shoot(t, '41f_parceiro_seccao', partner, '/partner-pricing', after: taps(['Vinho da casa, copo', 'Secção'])));
  testWidgets('41g_parceiro_vem_incluido', (t) => _shoot(t, '41g_parceiro_vem_incluido', partner, '/partner-pricing', after: taps(['Vinho da casa, copo', 'Vem incluído em'])));
  testWidgets('41h_parceiro_primeiro_menu', (t) => _shoot(t, '41h_parceiro_primeiro_menu', partner, '/partner-pricing/primeiro'));
  testWidgets('32_parceiro_pedido', (t) => _shoot(t, '32_parceiro_pedido', partner, '/partner-requests/b1', extra: _bookings.first));
  testWidgets('34_parceiro_conversa', (t) => _shoot(t, '34_parceiro_conversa', partner, '/partner-messages/cv1', extra: _conversations.first));
  testWidgets('45_parceiro_proposta', (t) => _shoot(t, '45_parceiro_proposta', partner, '/partner-requests/b1/proposal', extra: _bookings.first));

  // Convidado
  for (final (name, path) in const [
    ('50_convidado_inicio', '/guest-home'),
    ('51_convidado_galeria', '/guest-gallery'),
    ('52_convidado_perfil', '/guest-profile'),
    ('53_convidado_presentes', '/guest-gifts'),
    ('56_convidado_eventos', '/guest-events'),
  ]) {
    testWidgets(name, (t) => _shoot(t, name, guest, path));
  }
  testWidgets('62e_convidado_desce_caixa', (t) => _shoot(t, '62e_convidado_desce_caixa', guest, '/guest-home', after: scrollBy(215), settle: false));
  testWidgets('62f_convidado_preso', (t) => _shoot(t, '62f_convidado_preso', guest, '/guest-home', after: scrollBy(520), settle: false));
  for (var i = 0; i < 5; i++) {
    testWidgets('55 convidado onboarding ${i + 1}', (t) => _shoot(
          t,
          '55_convidado_onb_${i + 1}',
          guest,
          '/guest-onboarding/w1?step=$i',
          extra: Guest(
            id: 'g0',
            eventId: 'w1',
            name: 'Rita Mendes',
            rsvpStatus: RsvpStatus.pending,
            plusOneAllowed: true,
            createdAt: _days(-3),
          ),
        ));
  }
  for (var i = 0; i < 12; i++) {
    testWidgets('46 parceiro onboarding ${i + 1}', (t) => _shoot(
          t,
          '46_parceiro_onb_${(i + 1).toString().padLeft(2, '0')}',
          const AuthState(status: AuthStatus.onboardingIncomplete, profile: _partnerProfile),
          '/onboarding?step=$i',
        ));
  }
  testWidgets('54_convidado_detalhes', (t) => _shoot(t, '54_convidado_detalhes', guest, '/guest-wedding-details', extra: _guestEvent));

  // Páginas e folhas abertas por botões (revisão 2026-10-17: "cada
  // botão de cada página tem uma aba, alguns nem foram refeitos").
  for (final (name, auth, path, after) in [
    ('60_sub_editar_evento', couple, '/settings', _tapText('Detalhes do evento')),
    ('61_sub_novo_convidado', couple, '/guests', _addWith((c) => c.read(guestsControllerProvider.notifier).currentEventId = 'w1')),
    ('62_sub_nova_despesa', couple, '/budget', _addWith((c) => c.read(expenseControllerProvider.notifier).currentEventId = 'w1')),
    ('63_sub_categoria', couple, '/budget', _tapText('Catering')),
    ('64_sub_nova_tarefa', couple, '/tasks', _tapAdd()),
    ('65_sub_checklist_nova', couple, '/checklist', _addWith((c) => c.read(checklistControllerProvider.notifier).currentEventId = 'w1')),
    ('66_sub_mesa', couple, '/seating', _tapAdd()),
    ('67_sub_reserva', couple, '/bookings', _tapText('Quinta do Lago Azul')),
    ('68_sub_suporte_novo', couple, '/support', _tapText('Novo pedido de suporte')),
    ('69_sub_partilhar', couple, '/guests', _tapIcon(Hi.arrowUpOnSquare)),
    ('70_sub_modo_convidado', guest, '/guest-events', _tapText('Tenho um código')),
    ('71_sub_editar_convidado', couple, '/guests/g0', _tapText('Editar convidado')),
    ('72_sub_pacote', partner, '/partner-pricing', _tapText('+ Adicionar pacote')),
    ('73_sub_negocio_editar', partner, '/partner-business-info', _tapText('Quinta do Lago Azul')),
    ('74_sub_bloquear_data', partner, '/partner-calendar', _tapText('20')),
    ('75_sub_mesa_local', partner, '/partner-venue-tables', _tapAdd()),
    ('76_sub_avaliacao', partner, '/partner-reviews', _tapIcon(Hi.ellipsisHorizontal)),
    ('77_sub_tua_mesa', guest, '/guest-profile', _tapText('A tua mesa')),
    ('78_sub_editar_eu', guest, '/guest-profile', _tapText('Tu')),
    ('79_sub_icone_barra', couple, '/settings', _tapText('Ícone da barra')),
    ('80_sub_nome', couple, '/settings', _tapText('Nome')),
    ('81_sub_pedir_orcamento', couple, '/partners', (WidgetTester t) async {
      final ctx = t.element(find.byType(PartnersListScreen));
      PartnerDetailScreen.show(ctx, _partners.first);
      for (var i = 0; i < 8; i++) {
        await t.pump(const Duration(milliseconds: 120));
      }
      await _tapText('Pedir orçamento')(t);
    }),
  ]) {
    testWidgets(name, (t) => _shoot(t, name, auth, path, after: after));
  }
  testWidgets('83_verificar_email', (t) => _shoot(t, '83_verificar_email', const AuthState(status: AuthStatus.emailUnverified, profile: _coupleProfile), '/verify-email'));
  testWidgets('84_rsvp_publico', (t) async {
    // Os mesmos dados que get_rsvp_by_token devolve para um convite real.
    RsvpPageScreen.debugLoader = (_) async => {
          'guest_name': 'Ana',
          'plus_one_allowed': true,
          'plus_one_name': null,
          'dietary_restrictions': null,
          'guest_message': null,
          'rsvp_status': 'pending',
          'wedding_partner_name_1': 'Rafael',
          'wedding_partner_name_2': 'Ines',
          'wedding_date': '2027-07-15',
          'wedding_location': 'Madeira',
        };
    try {
      await _shoot(t, '84_rsvp_publico', signedOut, '/rsvp/token-de-teste');
    } finally {
      RsvpPageScreen.debugLoader = null;
    }
  });
  for (final (name, tap) in [
    ('84b_rsvp_percurso', 'Responder ao convite'),
    ('84c_rsvp_instalar_app', 'Instalar a app'),
  ]) {
    testWidgets(name, (t) async {
      RsvpPageScreen.debugLoader = (_) async => {
            'guest_id': 'g1',
            'wedding_id': 'w1',
            'guest_name': 'Ana Sousa',
            'max_companions': 2,
            'plus_one_allowed': true,
            'rsvp_status': 'pending',
            'event_type': 'wedding',
            'wedding_partner_name_1': 'Rafael',
            'wedding_partner_name_2': 'Ines',
            'wedding_date': '2027-07-15',
            'wedding_location': 'Madeira',
            'companions': const [],
          };
      try {
        await _shoot(t, name, signedOut, '/rsvp/token-de-teste', after: _tapText(tap));
      } finally {
        RsvpPageScreen.debugLoader = null;
      }
    });
  }
  // Convite com dados (envelope, convite aberto), sem rede.
  final sampleInvite = InviteEvent(
    eventId: 'w-demo',
    code: 'SOFIATIAGO24',
    eventType: EventType.wedding,
    name1: 'Sofia',
    name2: 'Tiago',
    date: DateTime(2027, 6, 12),
    time: '16:00',
    venue: 'Quinta da Ribafria',
    address: 'Estrada da Ribafria, 2710-000 Sintra',
    message: 'Vamos casar e queremos-te connosco.',
    dressCode: 'Formal',
    themeColors: const ['#A8B89A', '#E8D9C4'],
    maxCompanions: 1,
  );
  testWidgets('85a_convite_envelope', (t) async {
    debugInviteEventLoader = (_) => sampleInvite;
    addTearDown(() => debugInviteEventLoader = null);
    await _shoot(t, '85a_convite_envelope', signedOut, '/invite/SOFIATIAGO24',
        after: (t) => t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 600))));
  });
  for (final (name, ms) in const [('85c_selo_racha', 520), ('85d_selo_parte', 900)]) {
    testWidgets(name, (t) async {
      debugInviteEventLoader = (_) => sampleInvite;
      addTearDown(() => debugInviteEventLoader = null);
      await _shoot(t, name, signedOut, '/invite/SOFIATIAGO24', after: (t) async {
        await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 600)));
        for (var i = 0; i < 5; i++) {
          await t.pump(const Duration(milliseconds: 120));
        }
        final f = find.text('Abrir convite');
        if (f.evaluate().isEmpty) return;
        await t.tap(f.first);
        await t.pump();
        await t.pump(Duration(milliseconds: ms));
      }, settle: false);
    });
  }
  testWidgets('85b_convite_aberto', (t) async {
    debugInviteEventLoader = (_) => sampleInvite;
    addTearDown(() => debugInviteEventLoader = null);
    await _shoot(t, '85b_convite_aberto', signedOut, '/invite/SOFIATIAGO24', after: (t) async {
      await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 600)));
      for (var i = 0; i < 5; i++) {
        await t.pump(const Duration(milliseconds: 120));
      }
      for (final label in ['Abrir convite', 'Continuar aqui']) {
        final f = find.text(label);
        if (f.evaluate().isNotEmpty) {
          await t.tap(f.first);
          for (var i = 0; i < 20; i++) {
            await t.pump(const Duration(milliseconds: 120));
          }
        }
      }
    });
  });
  testWidgets('85_convite_publico', (t) => _shoot(t, '85_convite_publico', signedOut, '/invite/SOFIATIAGO24', after: (t) => t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 600)))));
  testWidgets('86_convite_individual', (t) => _shoot(t, '86_convite_individual', signedOut, '/i/token-de-teste'));
  testWidgets('87_juntar_par', (t) => _shoot(t, '87_juntar_par', signedOut, '/juntar/00000000-0000-0000-0000-000000000000'));
  for (final (name, layout, color) in [
    ('11b_menu_autocolantes', MenuLayout.stickers, 'eucalyptus'),
    ('11c_menu_mural', MenuLayout.mural, 'p-pink'),
    ('11f_menu_classico_pastel', MenuLayout.classic, 'p-sky'),
    ('11d_menu_estendal', MenuLayout.clothesline, 'blue'),
  ]) {
    testWidgets(name, (t) async {
      debugMenuStyle = EventMenuStyle(layout, MenuColor.fromId(color));
      try {
        await _shoot(t, name, couple, '/wedding');
      } finally {
        debugMenuStyle = null;
      }
    });
  }
  // Escolher o estilo do menu (Definições → Aparência do menu).
  testWidgets('11e_menu_aparencia', (t) => _shoot(t, '11e_menu_aparencia', couple, '/wedding?aparencia=1',
      after: (t) async {
        for (var i = 0; i < 10; i++) {
          await t.pump(const Duration(milliseconds: 80));
        }
      }));
  // Os 4 estilos do menu em 4 cores (para o vídeo de apresentação).
  for (final layout in [MenuLayout.classic, MenuLayout.stickers, MenuLayout.mural, MenuLayout.clothesline]) {
    for (final color in ['eucalyptus', 'pink', 'blue', 'gold']) {
      final name = '90_menu_${layout.name}_$color';
      testWidgets(name, (t) async {
        debugMenuStyle = EventMenuStyle(layout, MenuColor.fromId(color));
        try {
          await _shoot(t, name, couple, '/wedding');
        } finally {
          debugMenuStyle = null;
        }
      });
    }
  }
  // Menu principal de cada tipo de evento (canvas "Menu principal por tipo
  // de evento", 2026-10-20) — sempre em eucalipto.
  for (final (type, name1, name2) in const [
    (EventType.wedding, 'Inês', 'Tomás'),
    (EventType.baptism, 'Martim', null),
    (EventType.birthday, 'Sofia', null),
    (EventType.communion, 'Leonor', null),
    (EventType.engagement, 'Ana', 'Rui'),
    (EventType.vowRenewal, 'Marta', 'João'),
    (EventType.graduation, 'Medicina 2027', null),
    (EventType.corporate, 'Jantar anual', null),
    (EventType.babyShower, 'Bebé Rodrigo', null),
    (EventType.other, 'A nossa festa', null),
  ]) {
    final name = '95_menu_tipo_${type.name}';
    testWidgets(name, (t) async {
      _event = Event(
        id: 'w1',
        ownerId: 'u-couple',
        partnerName1: name1,
        partnerName2: name2,
        eventDate: _days(214),
        location: 'Sintra',
        estimatedGuests: 120,
        estimatedBudget: 25000,
        guestCode: 'SOFIATIAGO24',
        eventType: type,
      );
      debugMenuStyle = const EventMenuStyle(MenuLayout.classic, MenuColor('eucalyptus', 'Eucalipto', Color(0xFF4F6B4A), Color(0xFFDCE4D8), Color(0xFFF3EBDD)));
      try {
        await _shoot(t, name, couple, '/wedding');
      } finally {
        debugMenuStyle = null;
        _event = _baseEvent;
      }
    });
  }
  // Publicações (como o feed do Instagram), a abrir na 3.ª foto.
  testWidgets('91_publicacoes', (t) => _shoot(t, '91_publicacoes', couple, '/gallery', after: (t) async {
        final photos = [
          for (var i = 2; i < 9; i++)
            GalleryPhoto(id: 'ph$i', eventId: 'w1', uploadedBy: 'u-guest', storagePath: 'x/$i.jpg', imageUrl: 'https://example.invalid/$i.jpg', caption: i == 2 ? 'O brinde mais bonito do ano' : null, status: 'approved', createdAt: _days(-i)),
        ];
        Navigator.of(t.element(find.byType(Navigator).first)).push(
          MaterialPageRoute<void>(builder: (_) => GalleryPostsScreen(eventId: 'w1', photos: photos, initialIndex: 0)),
        );
      }));
  testWidgets('88_manutencao', (t) async {
    _maintenanceOn = true;
    try {
      await _shoot(t, '88_manutencao', couple, '/maintenance');
    } finally {
      _maintenanceOn = false;
    }
  });
  testWidgets('57_convidado_acompanhante', (t) => _shoot(
        t,
        '57_convidado_acompanhante',
        guest,
        '/guest-onboarding/w1?step=1',
        extra: Guest(
          id: 'g0',
          eventId: 'w1',
          name: 'Rita Mendes',
          rsvpStatus: RsvpStatus.pending,
          plusOneAllowed: true,
          maxCompanions: 2,
          createdAt: _days(-3),
        ),
        after: _tapText('Adicionar acompanhante'),
      ));
  testWidgets('93_transicao_navbar', (t) => _shootTransition(t, '93_transicao_navbar', couple, '/wedding', (r) => r.go('/chat')));
  testWidgets('94_transicao_botao', (t) => _shootTransition(t, '94_transicao_botao', couple, '/wedding', (r) => r.push('/budget')));
  testWidgets('82_esqueci_password', (t) => _shoot(t, '82_esqueci_password', signedOut, '/forgot-password'));
}
