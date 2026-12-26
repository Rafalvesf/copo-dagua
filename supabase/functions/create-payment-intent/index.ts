import { createClient } from "jsr:@supabase/supabase-js@2";
import { corsHeaders } from "../_shared/cors.ts";
import { stripeClient } from "../_shared/stripe.ts";
import { cardRegion, type FeeTier, fixedFeeCents, organizerTiersForCard, parseTiers, paymentFeeCents } from "../_shared/fees.ts";

// Pagamento DENTRO da app (pedido 2026-10-19: "não quero que a app abra o
// browser"). Em vez de uma Checkout Session hospedada, cria um
// PaymentIntent para o método escolhido no ecrã de seleção e devolve o
// `client_secret` — a app monta o Payment Element da Stripe (Stripe.js,
// iframe da própria Stripe: nenhum dado de cartão passa pela app nem por
// este código) e confirma ali mesmo.
//
// Só o pagador, só
// pagamentos `pending` (sinal ou restante), destination charge com a
// comissão POR CIMA do valor do parceiro.
//
// Um pagamento só tem uma tentativa viva: ao trocar de método, o
// PaymentIntent/Checkout anterior é cancelado/expirado para nunca se
// cobrar duas vezes.
// `all` (2026-10-21): todos os métodos ativos na conta Stripe no mesmo
// formulário — cartão, Apple Pay, Google Pay, Link e os restantes que
// forem ativados no painel. Sem métodos que saem para uma página da
// Stripe ou do banco (pedido 2026-10-21: tudo dentro da app).
// Os outros três ficam para compatibilidade.
//
// 2026-10-25 ("quero tudo feito na app"): a app desenha o ecrã todo.
// - `card` / `wallet`: só cartão (Apple Pay e Google Pay são cartões); a
//   app confirma com os campos de cartão da Stripe ou a janela do telemóvel.
// - `mb_way`: a app manda o telemóvel (`phone`) e o pedido é enviado daqui.
// - `multibanco`: a referência é gerada aqui e a app mostra-a.
// - `config`: só devolve a chave pública (para preparar o ecrã).
const METHODS: Record<string, string> = {
  all: "all",
  card: "card",
  wallet: "card",
  mb_way: "mb_way",
  multibanco: "multibanco",
};

function e164(raw: string): string | null {
  let d = raw.replace(/[^\d+]/g, "");
  if (d.startsWith("00")) d = "+" + d.slice(2);
  if (!d.startsWith("+")) d = "+351" + d;
  return /^\+\d{9,15}$/.test(d) ? d : null;
}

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

  const publishableKey = Deno.env.get("STRIPE_PUBLISHABLE_KEY");
  if (!publishableKey) return json({ error: "not_configured" }, 503);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "validation_error" }, 400);
  }
  if (body.method === "config") return json({ publishable_key: publishableKey });
  const paymentId = body.payment_id;
  const method = typeof body.method === "string" ? METHODS[body.method] : undefined;
  const phone = method === "mb_way" ? e164(typeof body.phone === "string" ? body.phone : "") : null;
  if (method === "mb_way" && !phone) return json({ error: "invalid_phone" }, 400);
  if (typeof paymentId !== "string" || !method) {
    return json({ error: "validation_error" }, 400);
  }
  // Pagamentos de reservas podem ter de ser devolvidos: só cartão (e Apple
  // Pay / Google Pay), que ficam cativos. MB WAY e Multibanco cobram logo e
  // um reembolso perde a taxa da Stripe (pedido do Rafael, 2026-11-20).
  if (method === "mb_way" || method === "multibanco") {
    return json({ error: "method_not_allowed" }, 409);
  }

  const { data: payment, error: paymentError } = await supabase
    .from("payments")
    .select(
      "id, booking_id, quote_request_id, payer_id, partner_id, amount, type, status, due_at, provider_payment_id, bookings(booking_number, total_amount, couple_id), quote_requests(total_amount, couple_id), partner_profiles(stripe_account_id, stripe_charges_enabled, business_name, created_at)",
    )
    .eq("id", paymentId)
    .single();
  if (paymentError || !payment) return json({ error: "not_found" }, 404);
  if (payment.payer_id !== user.id) return json({ error: "forbidden" }, 403);
  if (
    // `guest_share` (190): a parte de um convidado quando «cada um paga
    // o seu». O convidado é o `payer_id`; o resto é igual ao restante.
    (payment.type !== "deposit" && payment.type !== "final_payment" && payment.type !== "guest_share") ||
    payment.status !== "pending"
  ) {
    return json({ error: "invalid_state" }, 409);
  }
  // O resto (e o pagamento único das categorias sem sinal) só se paga nos
  // 6 dias antes do prazo (migrações 204/205): assim pode ficar cativo
  // dentro dos 7 dias que a Stripe deixa.
  // Sinal pago ao pedir (207): ainda sem reserva, o total vem do pedido.
  const bookingTotal = Number(
    (payment.bookings as unknown as { total_amount?: number } | null)?.total_amount ??
      (payment.quote_requests as unknown as { total_amount?: number } | null)?.total_amount ?? 0,
  );
  const payInFull = payment.type === "deposit" && bookingTotal > 0 && Number(payment.amount) >= bookingTotal - 0.005;
  // Restaurantes (246, 2026-11-28): paga-se logo, ao escolher os menus.
  let restaurant = false;
  if (payment.booking_id) {
    const { data: r } = await supabase.rpc("booking_is_restaurant", { p_booking_id: payment.booking_id });
    restaurant = r === true;
  }
  if (!restaurant && (payment.type === "final_payment" || payInFull) && payment.due_at) {
    const opensAt = new Date(payment.due_at as string).getTime() - 6 * 24 * 3600 * 1000;
    if (Date.now() < opensAt) {
      return json({ error: "not_open_yet", opens_at: new Date(opensAt).toISOString() }, 409);
    }
  }

  const partner = payment.partner_profiles as unknown as {
    stripe_account_id: string | null;
    stripe_charges_enabled: boolean;
    business_name: string;
    created_at?: string;
  } | null;
  if (!partner) return json({ error: "not_found" }, 404);
  // O organizador pode pagar mesmo que o parceiro ainda não tenha ativado
  // os pagamentos (2026-10-25): o dinheiro fica na À Nossa! até 3 dias
  // depois do evento e só é transferido quando a conta dele estiver ativa.

  const stripe = stripeClient();
  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  // Tentativa anterior: se já foi paga, confirma e recusa nova; senão
  // anula-a para não haver duas cobranças possíveis.
  const prev = payment.provider_payment_id as string | null;
  try {
    if (prev?.startsWith("pi_")) {
      const pi = await stripe.paymentIntents.retrieve(prev);
      if (pi.status === "succeeded" || pi.status === "requires_capture") {
        await admin.rpc("confirm_stripe_deposit_payment", { p_session_id: pi.id, p_payment_intent_id: pi.id });
        return json({ error: "invalid_state" }, 409);
      }
      if (pi.status === "processing") return json({ error: "processing" }, 409);
      // Referência Multibanco já emitida: mostra a mesma em vez de criar
      // outra (o casal pode ter apontado a primeira).
      const mb = (pi.next_action as any)?.multibanco_display_details;
      if (method === "multibanco" && pi.status === "requires_action" && mb) {
        return json({
          client_secret: pi.client_secret,
          publishable_key: publishableKey,
          payment_intent_id: pi.id,
          amount_cents: pi.amount,
          email: user.email ?? null,
          multibanco: { entity: mb.entity, reference: mb.reference, expires_at: mb.expires_at },
        });
      }
      if (pi.status !== "canceled") await stripe.paymentIntents.cancel(pi.id);
    } else if (prev?.startsWith("cs_")) {
      const cs = await stripe.checkout.sessions.retrieve(prev);
      if (cs.payment_status === "paid") {
        const piId = typeof cs.payment_intent === "string" ? cs.payment_intent : cs.payment_intent?.id ?? cs.id;
        await admin.rpc("confirm_stripe_deposit_payment", { p_session_id: cs.id, p_payment_intent_id: piId });
        return json({ error: "invalid_state" }, 409);
      }
      if (cs.status === "open") await stripe.checkout.sessions.expire(cs.id);
    }
  } catch (e) {
    console.error("previous attempt cleanup failed", e);
    return json({ error: "stripe_error" }, 502);
  }

  const { data: settings } = await supabase
    .from("platform_settings")
    .select("*")
    .eq("id", 1)
    .single();
  const commissionPct = Number((settings as Record<string, unknown> | null)?.platform_commission_percentage ?? 0);
  // Taxa do parceiro (migração 123): gravada aqui, descontada na libertação.
  const partnerFeePct = Number((settings as Record<string, unknown> | null)?.partner_fee_percentage ?? 0);
  const partnerAmountCents = Math.round((payment.amount as number) * 100);
  // Sinal pago ao pedir (migração 207): ainda sem reserva — o total é o do
  // pedido (pacote + extras).
  const request = payment.quote_requests as unknown as { total_amount?: number; couple_id?: string } | null;
  const bookingTotalCents = Math.round(
    Number((payment.bookings as unknown as { total_amount?: number } | null)?.total_amount ?? request?.total_amount ?? payment.amount) * 100,
  );
  const sett = (settings as Record<string, unknown> | null) ?? {};
  // Taxa do organizador por escalões (migração 127), parte proporcional
  // deste pagamento; sem escalões, a percentagem fixa.
  // + valor fixo por transação (4% + 1 €, 3% + 1 €; 2026-11-08).
  const fixedCents = fixedFeeCents(sett);
  // Migração 181: a taxa do organizador depende do cartão. A app cria
  // primeiro o método de pagamento (`payment_method`) e só então pede o
  // pagamento; cartões do Espaço Económico Europeu pagam sempre a taxa base
  // (a lei não deixa cobrar mais), só os do Reino Unido e de fora da Europa
  // pagam mais. Sem cartão (MB WAY, Multibanco, Apple/Google Pay): base.
  const pmId = method === "card" && typeof body.payment_method === "string" && body.payment_method.startsWith("pm_")
    ? body.payment_method
    : null;
  let region: "EEA" | "GB" | "OTHER" = "EEA";
  if (pmId) {
    try {
      const pm = await stripe.paymentMethods.retrieve(pmId);
      region = cardRegion(pm.card?.country ?? null);
    } catch (e) {
      console.error("payment method lookup failed", e);
      return json({ error: "card_error" }, 400);
    }
  }
  // Migração 193: 50 % na taxa de serviço da 1.ª transação; migração
  // 210: prémio de convites = 2 pontos a menos na percentagem (4 % + 1 €
  // → 2 % + 1 €; 6 % + 1 € → 4 % + 1 €). Reserva um crédito do pagador e
  // outro do parceiro.
  // Os vales do restaurante (265) nunca servem a quem paga.
  const payerCredit = await takeFeeDiscount(admin, user.id, payment.id as string, true);
  // Migração 264 (pedido do Rafael, 2026-12-20): o prémio de convites
  // volta a ser metade da taxa de serviço numa reserva — a percentagem e o
  // valor fixo de 1 € a metade (4 % + 1 € → 2 % + 0,50 €). O valor fixo dos
  // pedidos pequenos (0,50 €) e o +% do destaque não mudam.
  const payerHalf = payerCredit.kind === "invite" ? payerCredit.pct / 100 : 0;
  const payerDiscountPct = payerHalf > 0 ? 0 : payerCredit.pct;
  const payerFixedCents = Math.round(fixedCents * (1 - payerHalf));
  const feeFor = (tiers: FeeTier[]) => paymentFeeCents(
    partnerAmountCents,
    Math.max(bookingTotalCents, partnerAmountCents),
    scaleTiers(proTiers(tiers, payerCredit.points), payerHalf),
    Math.max(0, commissionPct - payerCredit.points) * (1 - payerHalf),
  ) + payerFixedCents;
  const discounted = (cents: number, pct: number) => Math.round(cents * (1 - pct / 100));
  const applicationFeeCents = discounted(feeFor(organizerTiersForCard(sett, region)), payerDiscountPct);
  const baseChargeCents = partnerAmountCents + discounted(feeFor(organizerTiersForCard(sett, "EEA")), payerDiscountPct);
  const partnerTiers: FeeTier[] = parseTiers((settings as Record<string, unknown> | null)?.partner_fee_tiers);
  const totalChargeCents = partnerAmountCents + applicationFeeCents;
  // Escalões sobre o valor total da reserva (migração 126); cada pagamento
  // leva a parte proporcional. Sem escalões, a percentagem fixa (123).
  // Nunca há meses sem taxa (pedido do Rafael, 2026-11-21; migração 208).
  // Só dos clientes trazidos pelo próprio parceiro (link /p/CODIGO, antes de
  // qualquer pedido), a cada `referral_free_every` (5) um fica sem comissão
  // do parceiro (migração 151).
  const coupleId = (payment.bookings as unknown as { couple_id?: string } | null)?.couple_id ?? request?.couple_id ?? null;
  // Plano Pro (migração 161): comissão 1 ponto mais baixa, cliente
  // trazido sem comissão a cada 3 (em vez de 5) e destaque a +4%.
  const isPro = await partnerIsPro(admin, payment.partner_id as string);
  const partnerFree = await isReferredClient(admin, payment.partner_id as string, coupleId, sett, isPro);
  // Migração 155: reserva que veio do destaque pago do parceiro → +6%.
  // Sinal pago ao pedir (migração 207): ainda sem reserva, conta-se a
  // partir do pedido (`request_promotion_extra`).
  const promoExtraPct = partnerFree
    ? 0
    : payment.booking_id
    ? await promotionExtraPct(admin, payment.booking_id as string)
    : payment.quote_request_id
    ? await requestPromotionExtraPct(admin, payment.quote_request_id as string)
    : 0;
  // Lançamento (pedido do Rafael, 2026-12-14; migração 255): a taxa do
  // parceiro é 4 % (Premium 2 %) + 0,50 € nos pedidos até 15 € e + 1 € acima.
  const smallOrderCents = Number(sett.partner_small_order_cents ?? 1500);
  const partnerFixedCents = bookingTotalCents <= smallOrderCents
    ? Math.max(0, Math.round(Number(sett.partner_small_fixed_fee_cents ?? 50)))
    : fixedCents;
  // O crédito do parceiro só se gasta quando ele paga taxa.
  const partnerCredit = partnerFree
    ? { pct: 0, points: 0, kind: null as string | null }
    // Vale do restaurante (265): nunca na mesma venda em que o cliente usa
    // um desconto dele; fica para a venda seguinte.
    : await takeFeeDiscount(admin, payment.partner_id as string, payment.id as string, payerCredit.kind !== null || payerCredit.pct > 0 || payerCredit.points > 0);
  // Convites (264): metade da percentagem e do 1 € fixo; o fixo pequeno fica.
  // Vale do restaurante (265): só a percentagem a 0 (pedido 2026-12-26:
  // «só a %»); o valor fixo e o +% do destaque pagam-se na mesma.
  const partnerVoucher = partnerCredit.kind === "voucher";
  const partnerHalf = partnerVoucher ? 1 : partnerCredit.kind === "invite" ? partnerCredit.pct / 100 : 0;
  const partnerDiscountPct = partnerHalf > 0 ? 0 : partnerCredit.pct;
  const partnerPoints = (isPro ? Number(sett.pro_fee_discount ?? 1) : 0) + partnerCredit.points;
  const partnerFixedNow = partnerVoucher
    ? partnerFixedCents
    : bookingTotalCents <= smallOrderCents
    ? partnerFixedCents
    : Math.round(partnerFixedCents * (1 - partnerHalf));
  const partnerFeeCents = partnerFree ? 0 : discounted(Math.min(
    partnerAmountCents,
    paymentFeeCents(
      partnerAmountCents,
      Math.max(bookingTotalCents, partnerAmountCents),
      scaleTiers(proTiers(partnerTiers, partnerPoints), partnerHalf),
      Math.max(0, partnerFeePct - partnerPoints) * (1 - partnerHalf),
    ) + Math.round((partnerAmountCents * promoExtraPct) / 100) + partnerFixedNow,
  ), partnerDiscountPct);
  const bookingNumber = (payment.bookings as unknown as { booking_number: string } | null)?.booking_number ?? "";
  const label = payment.type === "deposit" ? "Sinal" : payment.type === "guest_share" ? "A tua parte" : "Pagamento final";

  // Sinal pago com cartão (Apple Pay e Google Pay incluídos) fica CATIVO
  // durante a janela de reembolso (2026-11-08): só é cobrado quando ela
  // fecha (`release-partner-funds`); cancelado antes, é libertado sem
  // reembolso nem taxa da Stripe. MB WAY e Multibanco não permitem
  // cativar — esses cobram logo, como antes.
  // Regras de cancelamento do parceiro (migração 174): com cartão, também
  // o restante fica cativo até ao fim do prazo de cancelamento grátis,
  // enquanto a Stripe deixar (7 dias; até 30 com autorização estendida,
  // quando a Stripe a aceita). Depois cobra-se e, se cancelarem a tempo,
  // reembolsa-se.
  const cardLike = method === "card" || method === "all";
  let holdUntilMs = 0;
  if (cardLike) {
    try {
      const { data: hu } = await admin.rpc("payment_hold_until", { p_payment_id: payment.id });
      holdUntilMs = hu ? new Date(hu as string).getTime() : 0;
    } catch (_) { /* migração 174 por correr */ }
  }
  const holdDeposit = cardLike && (payment.type === "deposit" || holdUntilMs > Date.now() + 3600 * 1000);
  const wantExtended = holdDeposit && holdUntilMs > Date.now() + 6 * 24 * 3600 * 1000;

  // Chave de idempotência (2026-11-25): a app manda uma por tentativa de
  // pagar; dois toques ou um pedido repetido dão o mesmo PaymentIntent.
  const idemKey = typeof body.idempotency_key === "string" && /^[A-Za-z0-9-]{8,64}$/.test(body.idempotency_key)
    ? body.idempotency_key
    : null;
  let intent;
  const createIntent = (extended: boolean) => stripe.paymentIntents.create({
      amount: totalChargeCents,
      ...(extended ? { payment_method_options: { card: { request_extended_authorization: "if_available" } } as never } : {}),
      currency: "eur",
      ...(pmId ? { payment_method: pmId } : {}),
      ...(holdDeposit ? { capture_method: "manual" as const } : {}),
      // «all» = o formulário da Stripe: só cartões (Apple Pay e Google
      // Pay incluídos), para poder cativar.
      ...(method === "all"
        ? { payment_method_types: ["card"] }
        : { payment_method_types: [method] }),
      // MB WAY e Multibanco confirmados já aqui: a app não mostra nenhum
      // formulário da Stripe.
      ...(method === "mb_way"
        ? { payment_method_data: { type: "mb_way" as never, billing_details: { phone: phone! } }, confirm: true }
        : method === "multibanco"
        ? { payment_method_data: { type: "multibanco", billing_details: { email: user.email ?? undefined } }, confirm: true }
        : {}),
      description: (bookingNumber
        ? `${label} — reserva ${bookingNumber} · ${partner.business_name}`
        : `${label} — pedido de reserva · ${partner.business_name}`).trim(),
      receipt_email: user.email ?? undefined,
      // Pagamento antecipado (2026-10-25, migração 119): o dinheiro fica na
      // À Nossa! e só é transferido ao parceiro 3 dias depois do evento,
      // sem disputa (`release-partner-funds`). Antes ia logo para o parceiro.
      ...(payment.booking_id ? { transfer_group: payment.booking_id as string } : {}),
      metadata: {
        payment_id: payment.id,
        booking_id: (payment.booking_id as string | null) ?? "",
        quote_request_id: (payment.quote_request_id as string | null) ?? "",
        kind: "booking_payment",
        partner_account: partner.stripe_account_id ?? "",
        partner_amount_cents: String(partnerAmountCents),
        commission_cents: String(applicationFeeCents),
        partner_fee_cents: String(partnerFeeCents),
        fixed_fee_cents: String(fixedCents),
        payer_fixed_fee_cents: String(payerFixedCents),
        held: holdDeposit ? "1" : "0",
        card_region: region,
      },
    }, {
      ...(method === "mb_way" ? { apiVersion: "2025-09-30.clover" as never } : {}),
      ...(idemKey ? { idempotencyKey: `pi-${payment.id}-${idemKey}-${extended ? "x" : "n"}` } : {}),
    });
  try {
    try {
      intent = await createIntent(wantExtended);
    } catch (e) {
      // Conta sem autorização estendida: cativo normal (7 dias).
      if (!wantExtended) throw e;
      intent = await createIntent(false);
    }
  } catch (err) {
    console.error("paymentIntents.create failed", err);
    const code = (err as { code?: string; param?: string }).code;
    // MB WAY recusado logo (número sem MB WAY, por exemplo).
    if ((err as { type?: string }).type === "StripeCardError") {
      return json({ error: "declined", message: (err as Error).message }, 402);
    }
    // Método não ativado na conta Stripe (ex.: MB WAY/Multibanco).
    if (code === "payment_intent_invalid_parameter" || code === "parameter_invalid_empty" ||
        String((err as Error).message ?? "").includes("payment_method_types")) {
      return json({ error: "method_unavailable" }, 409);
    }
    return json({ error: "stripe_error" }, 502);
  }

  if (holdDeposit) {
    await admin.from("payments").update({ is_held: true }).eq("id", payment.id).then(() => {}, () => {});
  }
  // A taxa do parceiro deste pagamento (pedido 2026-12-20: a app mostra
  // sempre o que o parceiro recebe, sem a taxa). Na libertação é
  // substituída pela taxa final (release-partner-funds).
  await admin.from("payments").update({ partner_fee_amount: partnerFeeCents / 100 })
    .eq("id", payment.id).is("released_at", null).then(() => {}, () => {});

  const { error: recordError } = await supabase.rpc("record_stripe_checkout_session", {
    p_payment_id: payment.id,
    p_session_id: intent.id,
  });
  if (recordError) {
    await stripe.paymentIntents.cancel(intent.id).catch(() => {});
    return json({ error: "unknown_error" }, 500);
  }

  const mbNew = (intent.next_action as any)?.multibanco_display_details;
  return json({
    client_secret: intent.client_secret,
    publishable_key: publishableKey,
    payment_intent_id: intent.id,
    amount_cents: totalChargeCents,
    base_amount_cents: baseChargeCents,
    card_region: region,
    fee_discount_pct: payerHalf > 0 ? payerCredit.pct : payerDiscountPct,
    fee_discount_points: payerCredit.points,
    fee_discount_kind: payerCredit.kind,
    // A taxa que fica nesta transação (percentagem + fixo), para a app a
    // mostrar tal como é («2 % + 1 €»), não só o desconto.
    fee_pct_now: partnerAmountCents > 0
      ? Math.round(((applicationFeeCents - payerFixedCents) / partnerAmountCents) * 1000) / 10
      : 0,
    fee_fixed_cents: payerFixedCents,
    email: user.email ?? null,
    status: intent.status,
    ...(mbNew ? { multibanco: { entity: mbNew.entity, reference: mbNew.reference, expires_at: mbNew.expires_at } } : {}),
  });
});

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

// Cliente trazido pelo próprio parceiro (migração 151): a cada N (5)
// clientes válidos, o N.º fica sem comissão do parceiro.
// deno-lint-ignore no-explicit-any
async function isReferredClient(admin: any, partnerId: string, coupleId: string | null, sett: Record<string, unknown>, isPro = false) {
  if (!coupleId || sett.referral_zero_fee === false) return false;
  const every = Math.max(1, Number((isPro ? sett.pro_referral_free_every ?? 3 : sett.referral_free_every ?? 5)) || 5);
  const { data } = await admin
    .from("partner_referrals")
    .select("valid, seq")
    .eq("partner_id", partnerId)
    .eq("profile_id", coupleId)
    .maybeSingle();
  const seq = Number(data?.seq ?? 0);
  return data?.valid === true && seq > 0 && seq % every === 0;
}

// +% de uma reserva que veio do destaque pago (migração 155); sem a
// migração, 0.
// deno-lint-ignore no-explicit-any
async function promotionExtraPct(admin: any, bookingId: string): Promise<number> {
  try {
    const { data, error } = await admin.rpc("booking_promotion_extra", { p_booking: bookingId });
    if (error) return 0;
    const v = Number(data ?? 0);
    return Number.isFinite(v) && v > 0 ? v : 0;
  } catch {
    return 0;
  }
}

// O mesmo para o sinal pago ao pedir (migração 207). Sem a migração, 0.
// deno-lint-ignore no-explicit-any
async function requestPromotionExtraPct(admin: any, quoteRequestId: string): Promise<number> {
  try {
    const { data, error } = await admin.rpc("request_promotion_extra", { p_quote_request: quoteRequestId });
    if (error) return 0;
    const v = Number(data ?? 0);
    return Number.isFinite(v) && v > 0 ? v : 0;
  } catch {
    return 0;
  }
}

// Plano Pro (migração 161). Sem a migração, false.
// deno-lint-ignore no-explicit-any
async function partnerIsPro(admin: any, partnerId: string): Promise<boolean> {
  try {
    const { data, error } = await admin.from("partner_profiles").select("pro_until").eq("id", partnerId).maybeSingle();
    if (error || !data?.pro_until) return false;
    return new Date(data.pro_until as string) > new Date();
  } catch {
    return false;
  }
}

// Escalões do parceiro com o desconto do Pro (nunca abaixo de 0%).
// deno-lint-ignore no-explicit-any
/// Migração 210: crédito em percentagem (boas-vindas) ou em pontos
/// (convites). Antes da 210, só a percentagem (`take_fee_credit`).
async function takeFeeDiscount(
  admin: any,
  profileId: string | null,
  paymentId: string,
  noVoucher = false,
): Promise<{ pct: number; points: number; kind: string | null }> {
  if (!profileId) return { pct: 0, points: 0, kind: null };
  try {
    // Migração 265: com p_no_voucher; antes dela, a versão de 2 argumentos.
    let { data, error } = await admin.rpc("take_fee_discount", { p_profile: profileId, p_payment: paymentId, p_no_voucher: noVoucher });
    if (error) ({ data, error } = await admin.rpc("take_fee_discount", { p_profile: profileId, p_payment: paymentId }));
    if (error) return { pct: await takeFeeCredit(admin, profileId, paymentId), points: 0, kind: null };
    const d = data as Record<string, unknown> | null;
    const pct = Number(d?.pct ?? 0);
    const points = Number(d?.points ?? 0);
    const kind = d?.kind;
    return {
      pct: Number.isFinite(pct) && pct > 0 && pct <= 100 ? pct : 0,
      points: Number.isFinite(points) && points > 0 && points <= 100 ? points : 0,
      kind: typeof kind === "string" ? kind : null,
    };
  } catch {
    return { pct: 0, points: 0, kind: null };
  }
}

/// Convites (264): a percentagem de cada escalão a menos `half` (0,5 = metade).
function scaleTiers<T extends { pct: number }>(tiers: T[], half: number): T[] {
  if (!half || half <= 0) return tiers;
  return tiers.map((t) => ({ ...t, pct: t.pct * (1 - half) }));
}

async function takeFeeCredit(admin: any, profileId: string | null, paymentId: string): Promise<number> {
  if (!profileId) return 0;
  try {
    const { data, error } = await admin.rpc("take_fee_credit", { p_profile: profileId, p_payment: paymentId });
    if (error) return 0;
    const v = Number(data ?? 0);
    return Number.isFinite(v) && v > 0 && v <= 100 ? v : 0;
  } catch {
    return 0;
  }
}

function proTiers<T extends { pct: number }>(tiers: T[], discount: number): T[] {
  if (!discount || discount <= 0) return tiers;
  return tiers.map((t) => ({ ...t, pct: Math.max(0, t.pct - discount) }));
}
