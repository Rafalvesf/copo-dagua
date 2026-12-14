import 'package:copo_dagua_app/shared/hero_icons.dart';
import 'package:copo_dagua_app/shared/utils_clipboard.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/chat/group_chat.dart' show openDirectChat, DirectChatUnavailable;
import '../../../core/guest_home/guest_home_providers.dart' show guestCompanionsProvider, ageGroupLabel, GuestCompanion;
import '../../../core/guests/guest_controller.dart';
import '../../../core/models/models.dart';
import '../../../core/theme/app_theme.dart';
import '../../../shared/public_link.dart';
import '../../../shared/widgets/guest_widgets.dart' show showGuestFormSheet;
import '../../../shared/widgets/island_sheet.dart';
import '../../../shared/widgets/pay_alert_card.dart' show SoftPill, SoftTone;
import '../../../shared/widgets/press_scale.dart';
import '../../../shared/widgets/snappy_tap.dart';
import '../../../shared/widgets/v2_kit.dart' show V2Avatar;

/// Ficha do convidado em popup (pedido do Rafael, 2026-12-14, mockup
/// «Ficha do convidado, em popup»): quem é, quatro ações, a resposta, quem
/// vem, a nota e «Tirar do evento» + «Guardar». Abre a partir das linhas da
/// aba Convidados do painel e da página dos convidados.
Future<void> showGuestSheet(BuildContext context, Guest guest) => showIslandSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (_) => _GuestSheet(guestId: guest.id),
    );

const _months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
String _day(DateTime d) {
  final l = d.toLocal();
  return '${l.day} ${_months[l.month - 1]}';
}

class _GuestSheet extends ConsumerStatefulWidget {
  final String guestId;
  const _GuestSheet({required this.guestId});

  @override
  ConsumerState<_GuestSheet> createState() => _GuestSheetState();
}

class _GuestSheetState extends ConsumerState<_GuestSheet> {
  RsvpStatus? _status;
  TextEditingController? _note;
  bool _busy = false;

  @override
  void dispose() {
    _note?.dispose();
    super.dispose();
  }

  void _snack(String t) => ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(t)));

  Future<void> _message(Guest g) async {
    final id = g.linkedProfileId;
    if (id == null) {
      _snack('Ainda não tem conta na app. Envia-lhe o convite.');
      return;
    }
    try {
      final chat = await openDirectChat(id);
      if (!mounted) return;
      final router = GoRouter.of(context);
      Navigator.of(context).pop();
      await router.push('/group/${chat.id}', extra: chat);
    } on DirectChatUnavailable catch (e) {
      if (mounted) _snack(e.message);
    } catch (_) {
      if (mounted) _snack('Não foi possível abrir a conversa.');
    }
  }

  Future<void> _resend(Guest g) async {
    await copyText(publicLink('/rsvp/${g.rsvpToken}'));
    if (mounted) _snack('Link do convite copiado. Envia-o à ${g.name.split(' ').first}.');
  }

  Future<void> _edit(Guest g) async {
    final r = await showGuestFormSheet(context, existing: g);
    if (r == null) return;
    await ref.read(guestsControllerProvider.notifier).updateGuest(g.copyWith(
          name: r.name,
          email: r.email,
          phone: r.phone,
          group: r.group,
          side: r.side,
          plusOneAllowed: r.plusOneAllowed,
          maxCompanions: r.maxCompanions,
        ));
  }

  Future<void> _remove(Guest g) async {
    final ok = await showIslandDialog<bool>(
      context: context,
      builder: (d) => IslandAlert(
        title: const Text('Tirar do evento?'),
        content: Text('${g.name} sai da lista de convidados. Não dá para desfazer.'),
        actions: [
          PressScale(child: TextButton(onPressed: () => Navigator.of(d).pop(false), child: const Text('Cancelar'))),
          PressScale(child: FilledButton(
            style: FilledButton.styleFrom(backgroundColor: AppStatusColors.declined),
            onPressed: () => Navigator.of(d).pop(true),
            child: const Text('Tirar'),
          )),
        ],
      ),
    );
    if (ok != true || !mounted) return;
    await ref.read(guestsControllerProvider.notifier).removeGuest(g.id);
    if (mounted) Navigator.of(context).pop();
  }

  Future<void> _save(Guest g) async {
    setState(() => _busy = true);
    final c = ref.read(guestsControllerProvider.notifier);
    try {
      final note = _note!.text.trim();
      if (note != (g.notes ?? '').trim()) {
        await c.updateGuest(g.copyWith(notes: note.isEmpty ? null : note));
      }
      if (_status != null && _status != g.rsvpStatus) await c.simulateRsvp(g.id, _status!);
      if (mounted) Navigator.of(context).pop();
    } catch (_) {
      if (mounted) {
        setState(() => _busy = false);
        _snack('Não foi possível guardar.');
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final g = ref.watch(guestsControllerProvider).guests.where((x) => x.id == widget.guestId).firstOrNull;
    if (g == null) return const SizedBox(height: 120);
    _note ??= TextEditingController(text: g.notes ?? '');
    final status = _status ?? g.rsvpStatus;
    final companions = ref.watch(guestCompanionsProvider(g.id)).value ?? const <GuestCompanion>[];
    final (pill, tone) = switch (g.rsvpStatus) {
      RsvpStatus.confirmed => ('Vai', SoftTone.green),
      RsvpStatus.declined => ('Não vai', SoftTone.urgent),
      _ => (g.inviteSentAt == null ? 'Por enviar' : 'Por responder', SoftTone.pending),
    };
    final history = [
      if (g.rsvpRespondedAt != null) 'Respondeu a ${_day(g.rsvpRespondedAt!)}.',
      if (g.inviteSentAt != null) 'Convite enviado a ${_day(g.inviteSentAt!)}.' else 'Convite ainda por enviar.',
    ].join(' ');

    Widget action(IconData icon, String label, VoidCallback? onTap) => Expanded(
          child: Opacity(
            opacity: onTap == null ? 0.4 : 1,
            child: SnappyTap(
              onTap: onTap,
              child: Column(children: [
                Container(
                  width: 52,
                  height: 52,
                  decoration: const BoxDecoration(color: AppTheme.inset, shape: BoxShape.circle),
                  alignment: Alignment.center,
                  child: Icon(icon, size: 20, color: AppTheme.ink),
                ),
                const SizedBox(height: 6),
                Text(label, style: const TextStyle(fontSize: 13, color: AppTheme.ink)),
              ]),
            ),
          ),
        );

    Widget caps(String t) => Padding(
          padding: const EdgeInsets.only(top: 20, bottom: 8),
          child: Text(t, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, letterSpacing: 2, color: AppTheme.inkMuted)),
        );

    Widget person(String name, String meta, List<String> allergies) => Padding(
          padding: const EdgeInsets.symmetric(vertical: 11),
          child: Row(children: [
            V2Avatar(name, size: 44),
            const SizedBox(width: 12),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(name, maxLines: 1, overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                Text(meta, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
              ]),
            ),
            const SizedBox(width: 8),
            allergies.isEmpty
                ? const SoftPill('Sem alergias', SoftTone.green)
                : SoftPill(allergies.join(', '), SoftTone.pending),
          ]),
        );

    final guestAllergies = [
      for (final a in (g.dietaryRestrictions ?? '').split(',')) if (a.trim().isNotEmpty) a.trim(),
    ];
    final people = <Widget>[
      if (status == RsvpStatus.confirmed || companions.isEmpty)
        person(g.name, ['Convidado', ageGroupLabel(g.ageGroup).toLowerCase()].join(', '), guestAllergies),
      for (final c in companions)
        person(
          c.name,
          [
            c.isChild ? 'Criança' : 'Acompanhante',
            if (c.isChild && c.childAge != null) '${c.childAge} ${c.childAge == 1 ? 'ano' : 'anos'}' else if (!c.isChild) ageGroupLabel(c.ageGroup).toLowerCase(),
            if (c.highChair) 'cadeirinha',
          ].join(', '),
          c.allergies,
        ),
    ];

    Widget seg(RsvpStatus s, String label) {
      final on = status == s;
      return Expanded(
        child: SnappyTap(
          onTap: () => setState(() => _status = s),
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 150),
            height: 40,
            alignment: Alignment.center,
            decoration: ShapeDecoration(
              color: on ? AppTheme.action : Colors.transparent,
              shape: const RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(6))),
            ),
            child: Text(label,
                style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: on ? Colors.white : AppTheme.ink)),
          ),
        ),
      );
    }

    final btnText = const TextStyle(fontFamily: AppTheme.fontFamily, fontFamilyFallback: AppTheme.fontFamilyFallback, fontSize: 15, fontWeight: FontWeight.w700);
    const btnShape = RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(AppRadius.button)));

    return Padding(
      padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 12, 20, 24),
        child: Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Row(children: [
            V2Avatar(g.name, size: 76),
            const SizedBox(width: 14),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(g.name, maxLines: 2, overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: AppTheme.ink)),
                Text(g.group.isEmpty ? 'Convidado' : g.group, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
                const SizedBox(height: 6),
                SoftPill(pill, tone),
              ]),
            ),
          ]),
          const SizedBox(height: 18),
          Row(children: [
            action(Hi.chatBubbleOvalLeft, 'Mensagem', () => _message(g)),
            action(Hi.paperAirplane, 'Reenviar', g.rsvpToken == null ? null : () => _resend(g)),
            action(Hi.tableCells, 'Mudar mesa', () {
              final router = GoRouter.of(context);
              Navigator.of(context).pop();
              router.push('/seating');
            }),
            action(Hi.pencil, 'Editar', () => _edit(g)),
          ]),
          caps('A RESPOSTA'),
          Container(
            padding: const EdgeInsets.all(4),
            decoration: const ShapeDecoration(
              color: AppTheme.inset,
              shape: RoundedSuperellipseBorder(borderRadius: BorderRadius.all(Radius.circular(6))),
            ),
            child: Row(children: [
              seg(RsvpStatus.confirmed, 'Vai'),
              seg(RsvpStatus.pending, 'Por responder'),
              seg(RsvpStatus.declined, 'Não vai'),
            ]),
          ),
          const SizedBox(height: 8),
          Text(history, style: const TextStyle(fontSize: 13, color: AppTheme.inkMuted)),
          caps(people.length > 1 ? 'QUEM VEM (${people.length})' : 'QUEM VEM'),
          for (final (i, p) in people.indexed) ...[
            if (i > 0) const Divider(height: 1, thickness: 1, color: AppTheme.line),
            p,
          ],
          caps('NOTA'),
          TextField(
            controller: _note,
            minLines: 1,
            maxLines: 4,
            style: const TextStyle(fontSize: 15, color: AppTheme.ink),
            decoration: const InputDecoration(
              hintText: 'Ex.: chega mais tarde, depois da cerimónia.',
              filled: true,
              fillColor: AppTheme.inset,
              contentPadding: EdgeInsets.symmetric(horizontal: 14, vertical: 12),
              border: OutlineInputBorder(borderSide: BorderSide.none, borderRadius: BorderRadius.all(Radius.circular(6))),
              enabledBorder: OutlineInputBorder(borderSide: BorderSide.none, borderRadius: BorderRadius.all(Radius.circular(6))),
              focusedBorder: OutlineInputBorder(borderSide: BorderSide.none, borderRadius: BorderRadius.all(Radius.circular(6))),
            ),
          ),
          const SizedBox(height: 20),
          Row(children: [
            Expanded(
              child: PressScale(child: OutlinedButton(
                onPressed: _busy ? null : () => _remove(g),
                style: OutlinedButton.styleFrom(
                  backgroundColor: Colors.white,
                  foregroundColor: AppStatusColors.declined,
                  minimumSize: const Size.fromHeight(52),
                  side: const BorderSide(color: AppStatusColors.declined, width: 1.5),
                  shape: btnShape,
                  textStyle: btnText,
                ),
                child: const Text('Tirar do evento'),
              )),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: PressScale(child: FilledButton(
                onPressed: _busy ? null : () => _save(g),
                style: FilledButton.styleFrom(
                  backgroundColor: AppTheme.action,
                  foregroundColor: Colors.white,
                  minimumSize: const Size.fromHeight(52),
                  shape: btnShape,
                  textStyle: btnText,
                ),
                child: const Text('Guardar'),
              )),
            ),
          ]),
        ]),
      ),
    );
  }
}
