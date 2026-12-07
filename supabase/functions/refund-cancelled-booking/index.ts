import { createClient } from "jsr:@supabase/supabase-js@2";
import { corsHeaders } from "../_shared/cors.ts";
import { stripeClient } from "../_shared/stripe.ts";

// Valores como nas notificações da base de dados (migração 157): "4 500 €".
const fmtEur = (v: number) => {
  const r = Math.round(v * 100) / 100;
  const int = Math.trunc(r).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  const c = Math.round((r - Math.trunc(r)) * 100);
  return `${int}${c ? "," + String(c).padStart(2, "0") : ""}\u00a0€`;
};

// Reembolso automático (regras de 2026-10-21, migração 112):
// - organizador cancela nas primeiras 48 h depois de pagar o sinal → o
//   sinal é devolvido (se o parceiro o marcou como reembolsável);
// - organizador cancela com 30+ dias de antecedência → o restante já
//   pago é devolvido;
// - parceiro cancela → reembolso sempre;
// - cativo (ainda não cobrado) → é libertado todo, sem cobrar nada (pedido do
//   Rafael, 2026-11-23); já cobrado → devolve-se tudo menos a taxa de
//   serviço (2026-11-09) e a parte do parceiro é recuperada da conta dele.
// - pago por inteiro (sem sinal) e cancelado depois das 48 h (migração 252,
//   pedido do Rafael, 2026-12-07): devolve-se o valor menos a taxa de
//   serviço e menos a parte do parceiro (`partner_keep_pct`: 2,5 % com mais
//   de 30 dias, 10 % entre 7 e 30, 25 % a menos de 7 dias), que lhe é
//   transferida.
//
// A decisão "há direito a reembolso" NÃO é feita aqui: vem de
// `booking_events.metadata.refund_required`, gravado pelas RPCs
// `cancel_booking_by_couple()`/`cancel_booking_by_partner()` no momento do
// cancelamento. Esta função só executa. Idempotente (chave por pagamento),
// por isso a app pode voltar a chamá-la sem risco.
//
// Chamada pela app logo a seguir a cancelar, e de novo quando o casal ou o
// parceiro abrem as reservas (plano B se a primeira chamada falhar).
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return json({ error: "forbidden" }, 403);

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: authHeader } } },
  );
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return json({ error: "forbidden" }, 403);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "validation_error" }, 400);
  }
  const bookingId = typeof body.booking_id === "string" ? body.booking_id : null;
  if (!bookingId) return json({ error: "validation_error" }, 400);
  // Restaurantes (migração 246): um convidado sai da reserva e devolve-se
  // o que pagou nas últimas 48 h — `cancel_my_share()` grava quais.
  const share = body.share === true;

  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const { data: booking } = await admin
    .from("bookings")
    .select("id, booking_number, status, couple_id, partner_id, wedding_id, partner_profiles(business_name, stripe_account_id)")
    .eq("id", bookingId)
    .maybeSingle();
  if (!booking) return json({ error: "not_found" }, 404);

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!share && booking.couple_id !== user.id && booking.partner_id !== user.id && isAdmin !== true) {
    return json({ error: "forbidden" }, 403);
  }
  if (!share && booking.status !== "cancelled_by_couple" && booking.status !== "cancelled_by_partner") {
    return json({ error: "invalid_state" }, 409);
  }

  let evq = admin
    .from("booking_events")
    .select("metadata, created_at")
    .eq("booking_id", bookingId)
    .eq("event_type", share ? "guest_share_cancelled" : booking.status);
  if (share) evq = evq.eq("actor_id", user.id);
  const { data: events } = await evq
    .order("created_at", { ascending: false })
    .limit(1);
  const meta = (events?.[0]?.metadata as Record<string, unknown> | undefined) ?? {};
  const refundRequired = meta.refund_required === true;
  // 252: a parte do parceiro num cancelamento parcial (só no pagamento por inteiro).
  const keepPct = Math.max(0, Math.min(100, Number(meta.partner_keep_pct ?? 0) || 0));
  const ppRow = (booking as { partner_profiles?: { stripe_account_id?: string | null } | { stripe_account_id?: string | null }[] | null }).partner_profiles;
  const partnerAccount = (Array.isArray(ppRow) ? ppRow[0] : ppRow)?.stripe_account_id ?? null;
  const pendingComp: { payment_id: string; cents: number }[] = [];

  const { data: paidRows } = await admin
    .from("payments")
    .select("id, amount, status, type, provider_payment_id")
    .eq("booking_id", bookingId)
    .eq("status", "paid");
  // Regras de 2026-10-21 (migração 112): o cancelamento grava o que se
  // devolve — o sinal (`refund_deposit`, nas primeiras 48 h depois de o
  // pagar) e o restante (`refund_final`, com 30+ dias de antecedência).
  // Cancelamentos antigos sem esses campos seguem a regra anterior.
  const hasSplit = "refund_deposit" in meta || "refund_final" in meta;
  // Restaurantes (246): a lista exata do que se devolve (pago há 48 h ou menos).
  const ids = Array.isArray(meta.refund_payment_ids) ? (meta.refund_payment_ids as string[]) : null;
  if (share && !ids) return json({ refunded: [], skipped: "not_eligible" });
  const payments = ids
    ? (paidRows ?? []).filter((p) => ids.includes(p.id as string))
    : hasSplit
    ? (paidRows ?? []).filter((p) => (p.type === "deposit" ? meta.refund_deposit === true : meta.refund_final === true))
    : refundRequired
      ? (paidRows ?? [])
      : (paidRows ?? []).filter((p) => p.type !== "deposit");
  if (payments.length === 0) return json({ refunded: [], skipped: "not_eligible" });

  const stripe = stripeClient();
  const refunded: string[] = [];
  const manual: string[] = [];
  const failed: string[] = [];
  // Devolvido ao organizador e taxa de serviço que fica connosco.
  let refundedCents = 0;
  let released = false;
  let keptCents = 0;

  for (const p of payments) {
    const sid = p.provider_payment_id as string | null;
    if (!sid || !(sid.startsWith("pi_") || sid.startsWith("cs_"))) {
      // Pago fora da Stripe (ex: dados de demonstração) — fica para o admin.
      manual.push(p.id as string);
      continue;
    }
    try {
      let pi = sid;
      if (sid.startsWith("cs_")) {
        const session = await stripe.checkout.sessions.retrieve(sid);
        pi = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? "";
      }
      if (!pi) {
        manual.push(p.id as string);
        continue;
      }
      const intent = await stripe.paymentIntents.retrieve(pi);
      const commissionCents = Number(intent.metadata?.commission_cents ?? 0) ||
        (intent.application_fee_amount ?? 0);
      // Nunca devolvemos na totalidade (2026-11-09): a taxa de serviço fica
      // sempre connosco, cancele quem cancelar.
      const keepCents = Math.min(commissionCents, intent.amount);
      // 252: a parte do parceiro, em percentagem do valor da reserva.
      const partnerKeepCents = keepPct > 0 && p.type === "deposit"
        ? Math.min(Math.round(Number(p.amount) * keepPct), Math.max(0, intent.amount - keepCents))
        : 0;
      if (partnerKeepCents > 0) {
        // Cobra-se só a taxa de serviço e a parte do parceiro; o resto volta.
        let chargeId: string | null = null;
        let refundCents = 0;
        if (intent.status === "requires_capture") {
          const cap = await stripe.paymentIntents.capture(
            pi,
            { amount_to_capture: keepCents + partnerKeepCents, expand: ["latest_charge"] },
            { idempotencyKey: `partial-capture-${p.id}` },
          );
          const ch = cap.latest_charge;
          chargeId = typeof ch === "string" ? ch : ch?.id ?? null;
          refundCents = intent.amount - keepCents - partnerKeepCents;
        } else {
          refundCents = Math.max(0, intent.amount - keepCents - partnerKeepCents);
          if (refundCents > 0) {
            await stripe.refunds.create(
              {
                payment_intent: pi,
                reason: "requested_by_customer",
                amount: refundCents,
                metadata: { payment_id: p.id as string, booking_id: bookingId, partner_keep_cents: String(partnerKeepCents) },
              },
              { idempotencyKey: `refund-${p.id}` },
            );
          }
          const lc = intent.latest_charge;
          chargeId = typeof lc === "string" ? lc : lc?.id ?? null;
        }
        await payPartnerShare(stripe, admin, p.id as string, bookingId, partnerAccount, chargeId, partnerKeepCents, pendingComp);
        await admin
          .from("payments")
          .update({ status: "refunded", refunded_amount: refundCents / 100, is_held: false, updated_at: new Date().toISOString() })
          .eq("id", p.id)
          .eq("status", "paid");
        refunded.push(p.id as string);
        refundedCents += refundCents;
        keptCents += keepCents;
        continue;
      }
      if (intent.status === "requires_capture") {
        // Cativo: liberta-se tudo, sem cobrar nada (nem a taxa de serviço).
        await stripe.paymentIntents.cancel(pi, { cancellation_reason: "requested_by_customer" }, { idempotencyKey: `release-hold-${p.id}` });
        const freed = intent.amount;
        await admin
          .from("payments")
          .update({ status: "refunded", refunded_amount: freed / 100, is_held: false, updated_at: new Date().toISOString() })
          .eq("id", p.id)
          .eq("status", "paid");
        refunded.push(p.id as string);
        refundedCents += freed;
        released = true;
        continue;
      }
      const hasTransfer = Boolean(intent.transfer_data?.destination);
      // Já cobrado: devolve-se tudo menos a taxa de serviço.
      const refundCents = Math.max(0, intent.amount - keepCents);
      if (refundCents <= 0) continue;
      await stripe.refunds.create(
        {
          payment_intent: pi,
          reason: "requested_by_customer",
          amount: refundCents,
          ...(hasTransfer ? { reverse_transfer: true } : {}),
          metadata: { payment_id: p.id as string, booking_id: bookingId },
        },
        { idempotencyKey: `refund-${p.id}` },
      );
      // O parceiro devolve tudo o que recebeu deste pagamento.
      await reverseReleasedShare(stripe, admin, p.id as string, refundCents, refundCents);
      const { error } = await admin
        .from("payments")
        .update({ status: "refunded", refunded_amount: refundCents / 100, updated_at: new Date().toISOString() })
        .eq("id", p.id)
        .eq("status", "paid");
      if (error) {
        console.error("refund ok but payment update failed", p.id, error);
        failed.push(p.id as string);
        continue;
      }
      refunded.push(p.id as string);
      refundedCents += refundCents;
      keptCents += keepCents;
    } catch (e) {
      const msg = String((e as Error).message ?? e);
      // Já reembolsado na Stripe (ex: à mão no painel) — alinha a base de dados.
      if (msg.includes("already been refunded") || (e as { code?: string }).code === "charge_already_refunded") {
        // Grava quanto foi mesmo devolvido (antes ficava refunded_amount = 0)
        // e recupera a parte do parceiro, se já lhe tinha sido transferida.
        let doneCents = Math.round(Number(p.amount) * 100);
        let chargeCents = doneCents;
        try {
          const id = sid.startsWith("cs_")
            ? String((await stripe.checkout.sessions.retrieve(sid)).payment_intent ?? "")
            : sid;
          const it = await stripe.paymentIntents.retrieve(id, { expand: ["latest_charge"] });
          const ch = typeof it.latest_charge === "object" ? it.latest_charge : null;
          if (ch) {
            doneCents = ch.amount_refunded;
            chargeCents = ch.amount;
          }
        } catch (_) { /* fica o valor do pagamento */ }
        await reverseReleasedShare(stripe, admin, p.id as string, doneCents, chargeCents);
        await admin.from("payments")
          .update({ status: "refunded", refunded_amount: doneCents / 100, updated_at: new Date().toISOString() })
          .eq("id", p.id).eq("status", "paid");
        refunded.push(p.id as string);
        refundedCents += doneCents;
        continue;
      }
      console.error("refund failed", p.id, msg);
      failed.push(p.id as string);
    }
  }

  if (refunded.length > 0) {
    const total = refundedCents / 100;
    const pp = (booking as { partner_profiles?: { business_name?: string } | { business_name?: string }[] | null }).partner_profiles;
    const partnerName = (Array.isArray(pp) ? pp[0] : pp)?.business_name ?? "parceiro";
    await admin.from("booking_events").insert({
      booking_id: bookingId,
      event_type: "refunded",
      old_status: booking.status,
      new_status: booking.status,
      actor_type: "system",
      metadata: {
        payment_ids: refunded,
        amount: total,
        service_fee_kept: keptCents / 100,
        ...(keepPct > 0 ? { partner_keep_pct: keepPct } : {}),
        ...(pendingComp.length ? { partner_compensation_pending: pendingComp } : {}),
      },
    }).then(({ error }) => error && console.error("booking_events insert failed", error));
    // Contratação em segredo (migração 116): só quem a fez é avisado.
    // Consulta à parte para não falhar antes de a migração correr.
    const { data: priv } = await admin.from("bookings").select("private_owner").eq("id", bookingId).maybeSingle();
    const owner = (priv as { private_owner?: string | null } | null)?.private_owner;
    await admin.from("notifications").insert({
      wedding_id: booking.wedding_id,
      ...(share ? { profile_id: user.id } : owner ? { profile_id: owner } : {}),
      type: "booking_refunded",
      title: released ? "Valor libertado" : "Reembolso enviado",
      body: (released
        ? `${fmtEur(total)} de ${partnerName} deixaram de estar cativos no teu cartão.`
        : `${fmtEur(total)} de ${partnerName}. Chega à tua conta em 5 a 10 dias úteis.`) +
        (keptCents > 0 ? ` A taxa de serviço (${fmtEur(keptCents / 100)}) não é reembolsável.` : "") +
        (keepPct > 0 ? ` ${String(keepPct).replace(".", ",")} % do valor fica para ${partnerName} pelo cancelamento.` : ""),
    }).then(({ error }) => error && console.error("notification insert failed", error));
  }

  return json({ refunded, manual, failed });
});

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

// Se o dinheiro já tinha sido libertado ao parceiro (migração 119),
// recupera a parte dele na mesma proporção do reembolso. Usa o valor que
// foi mesmo transferido (já sem a taxa do parceiro, migração 123).
async function reverseReleasedShare(
  stripe: ReturnType<typeof stripeClient>,
  // deno-lint-ignore no-explicit-any
  admin: any,
  paymentId: string,
  refundedCents: number,
  chargeCents: number,
): Promise<void> {
  const { data } = await admin.from("payments").select("transfer_id").eq("id", paymentId).maybeSingle();
  const transferId = (data as { transfer_id?: string | null } | null)?.transfer_id;
  if (!transferId || !transferId.startsWith("tr_") || chargeCents <= 0) return;
  try {
    const tr = await stripe.transfers.retrieve(transferId);
    const left = tr.amount - tr.amount_reversed;
    // O que o parceiro devia ter devolvido no total, menos o que já devolveu
    // (p. ex. num reembolso feito antes pelo admin): nunca a dobrar.
    const target = Math.round((refundedCents * tr.amount) / chargeCents);
    const share = Math.max(0, Math.min(left, target - tr.amount_reversed));
    if (share <= 0) return;
    await stripe.transfers.createReversal(transferId, { amount: share }, { idempotencyKey: `reverse-${paymentId}-${refundedCents}` });
  } catch (e) {
    console.error("transfer reversal failed", paymentId, (e as Error).message);
  }
}

// 252: a parte do parceiro num cancelamento parcial. Se o dinheiro já lhe foi
// transferido, ele devolve o resto e fica só com a sua parte; se ainda não,
// transfere-se agora essa parte. Sem conta Stripe ativa, fica registado em
// `partner_compensation_pending` para a equipa tratar.
async function payPartnerShare(
  stripe: ReturnType<typeof stripeClient>,
  // deno-lint-ignore no-explicit-any
  admin: any,
  paymentId: string,
  bookingId: string,
  account: string | null,
  chargeId: string | null,
  shareCents: number,
  pending: { payment_id: string; cents: number }[],
): Promise<void> {
  const { data } = await admin.from("payments").select("transfer_id").eq("id", paymentId).maybeSingle();
  const transferId = (data as { transfer_id?: string | null } | null)?.transfer_id;
  try {
    if (transferId && transferId.startsWith("tr_")) {
      const tr = await stripe.transfers.retrieve(transferId);
      const left = tr.amount - tr.amount_reversed;
      const back = Math.max(0, left - shareCents);
      if (back > 0) {
        await stripe.transfers.createReversal(transferId, { amount: back }, { idempotencyKey: `reverse-partial-${paymentId}` });
      }
      return;
    }
    if (!account || !chargeId) {
      pending.push({ payment_id: paymentId, cents: shareCents });
      return;
    }
    const acc = await stripe.accounts.retrieve(account);
    if (acc.capabilities?.transfers !== "active") {
      pending.push({ payment_id: paymentId, cents: shareCents });
      return;
    }
    const transfer = await stripe.transfers.create(
      {
        amount: shareCents,
        currency: "eur",
        destination: account,
        source_transaction: chargeId,
        transfer_group: bookingId,
        description: "Cancelamento pelo cliente",
        metadata: { payment_id: paymentId, booking_id: bookingId, kind: "cancellation_share" },
      },
      { idempotencyKey: `cancel-share-${paymentId}` },
    );
    await admin.from("payments")
      .update({ transfer_id: transfer.id, transferred_amount: shareCents / 100, released_at: new Date().toISOString() })
      .eq("id", paymentId);
  } catch (e) {
    console.error("partner share failed", paymentId, (e as Error).message);
    pending.push({ payment_id: paymentId, cents: shareCents });
  }
}
