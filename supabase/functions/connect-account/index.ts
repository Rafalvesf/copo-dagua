import { createClient } from "jsr:@supabase/supabase-js@2";
import { corsHeaders } from "../_shared/cors.ts";
import { stripeClient } from "../_shared/stripe.ts";
import { applyDetails, applyDocument, type Details, ensureAccount, prefill, stripeMessage } from "../_shared/connect_details.ts";

// Conta Stripe do parceiro DENTRO da app (pedido 2026-10-19: "algo
// semelhante para os parceiros, botão para levantar; inicialmente uma
// página para confirmar todos os dados que a Stripe precisa").
// Substitui os Account Links / login links que abriam o browser.
//
// action:
//  - "status"  → resumo da conta: o que a Stripe ainda pede, IBAN (só os
//                últimos 4), saldo disponível/pendente e últimos levantamentos.
//  - "prefill" / "details" / "document" → dados pedidos com o UI da app
//                (2026-10-25), enviados à Stripe pela API.
//  - "payout"  → levanta já o saldo disponível para o IBAN, em modo
//                manual ou automático (2026-11-14).
//
// Sempre com o JWT do parceiro: só mexe na conta do próprio.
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

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch { /* vazio */ }
  const action = typeof body.action === "string" ? body.action : "status";

  // Organizadores que vendem bilhetes (migração 149): conta em `profiles`.
  const organizer = body.scope === "organizer";
  const table = organizer ? "profiles" as const : "partner_profiles" as const;
  const { data: profile, error: profileError } = organizer
    ? await supabase
      .from("profiles")
      .select("id, stripe_account_id, full_name, phone, role")
      .eq("id", user.id)
      .single()
    : await supabase
      .from("partner_profiles")
      .select("id, stripe_account_id, contact_email, business_name, phone, address_line, postal_code, city, description, website_url, instagram_url")
      .eq("id", user.id)
      .single();
  if (profileError || !profile) return json({ error: "not_found" }, 404);
  if (organizer && (profile as Record<string, unknown>).role !== "couple") return json({ error: "forbidden" }, 403);
  const contactEmail = organizer ? user.email ?? null : ((profile as Record<string, unknown>).contact_email as string | null) ?? user.email ?? null;
  const displayName = organizer
    ? ((profile as Record<string, unknown>).full_name as string | null) ?? null
    : ((profile as Record<string, unknown>).business_name as string | null) ?? null;

  const stripe = stripeClient();
  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );
  let accountId = profile.stripe_account_id as string | null;

  // Uma só conta Stripe por pessoa (2026-12-19): quem já tem conta como
  // parceiro e passa a vender bilhetes (ou o contrário) reutiliza a mesma —
  // os dados verificados, o IBAN e o saldo ficam num só sítio. O webhook já
  // atualiza o estado nas duas tabelas pelo id da conta (migração 149).
  if (!accountId) {
    const other = organizer ? "partner_profiles" : "profiles";
    const { data: o } = await admin.from(other).select("stripe_account_id").eq("id", user.id).maybeSingle();
    const otherId = (o as { stripe_account_id?: string | null } | null)?.stripe_account_id ?? null;
    if (otherId) {
      try {
        const acc = await stripe.accounts.retrieve(otherId);
        await admin.from(table).update({
          stripe_account_id: acc.id,
          stripe_charges_enabled: acc.charges_enabled,
          stripe_payouts_enabled: acc.payouts_enabled,
        }).eq("id", user.id);
        accountId = acc.id;
      } catch {
        // conta apagada na Stripe: segue sem ela
      }
    }
  }

  async function syncFlags(acc: { id: string; charges_enabled: boolean; payouts_enabled: boolean }) {
    await admin.rpc("sync_stripe_account_status", {
      p_account_id: acc.id,
      p_charges_enabled: acc.charges_enabled,
      p_payouts_enabled: acc.payouts_enabled,
    });
  }

  try {
    // Antigo formulário embutido da Stripe — a app já não o usa (2026-10-25).
    if (action === "session") {
      const publishableKey = Deno.env.get("STRIPE_PUBLISHABLE_KEY");
      if (!publishableKey) return json({ error: "not_configured" }, 503);
      accountId = await ensureAccount(
        stripe,
        admin,
        user.id,
        contactEmail,
        displayName,
        accountId,
        table,
      );
      const session = await stripe.accountSessions.create({
        account: accountId,
        components: {
          account_onboarding: {
            enabled: true,
            features: { external_account_collection: true, disable_stripe_user_authentication: true },
          },
        },
      } as never);
      return json({ client_secret: session.client_secret, publishable_key: publishableKey, account_id: accountId });
    }

    // Dados pedidos com o UI da app (2026-10-25): sem formulários da Stripe.
    if (action === "prefill") {
      // O que já deu no onboarding da À Nossa! preenche o que a Stripe ainda
      // não tem (2026-12-19): nome, email, telefone, morada, descrição e site.
      const fromApp = appDefaults(profile as Record<string, unknown>, organizer, user.email ?? null);
      if (!accountId) return json({ prefill: fromApp });
      const a = await stripe.accounts.retrieve(accountId);
      return json({ prefill: mergeDefaults(await prefill(stripe, a), fromApp) });
    }
    if (action === "details") {
      const d = body.details as Details | undefined;
      if (!d || !d.person || (d.business_type !== "individual" && d.business_type !== "company")) {
        return json({ error: "validation_error" }, 400);
      }
      accountId = await ensureAccount(
        stripe,
        admin,
        user.id,
        contactEmail,
        displayName,
        accountId,
        table,
      );
      try {
        await applyDetails(stripe, accountId, d, {
          ip: (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "0.0.0.0",
          userAgent: req.headers.get("user-agent") ?? "",
        });
      } catch (e) {
        console.error("details rejected", (e as Error).message);
        return json({ error: "invalid_details", message: stripeMessage(e) }, 400);
      }
    }
    if (action === "document") {
      if (!accountId) return json({ error: "no_account" }, 409);
      const front = body.front as { data: string; type: string } | undefined;
      if (!front?.data) return json({ error: "validation_error" }, 400);
      try {
        await applyDocument(stripe, accountId, front, (body.back as { data: string; type: string } | undefined) ?? null);
      } catch (e) {
        console.error("document rejected", (e as Error).message);
        return json({ error: "invalid_document", message: "A Stripe não aceitou a fotografia. Tenta outra mais nítida." }, 400);
      }
    }

    if (!accountId) return json({ has_account: false });
    const acc = await stripe.accounts.retrieve(accountId);
    await syncFlags(acc);

    // Manual ou automático — o parceiro escolhe (2026-10-19).
    if (action === "schedule") {
      const interval = body.interval;
      if (interval !== "manual" && interval !== "daily" && interval !== "weekly" && interval !== "monthly") {
        return json({ error: "validation_error" }, 400);
      }
      const schedule: Record<string, unknown> = { interval };
      if (interval === "weekly") schedule.weekly_anchor = "friday";
      if (interval === "monthly") schedule.monthly_anchor = 1;
      const updated = await stripe.accounts.update(accountId, { settings: { payouts: { schedule } } });
      return json({ payout_schedule: updated.settings?.payouts?.schedule?.interval ?? interval });
    }

    if (action === "payout") {
      if (!acc.payouts_enabled) return json({ error: "payouts_disabled" }, 409);
      const bal = await stripe.balance.retrieve({ stripeAccount: accountId });
      const available = bal.available.find((b) => b.currency === "eur")?.amount ?? 0;
      const requested = typeof body.amount_cents === "number" ? Math.floor(body.amount_cents) : available;
      if (available <= 0 || requested <= 0) return json({ error: "no_balance" }, 409);
      if (requested > available) return json({ error: "insufficient_balance" }, 409);
      // Levantar já também em automático (pedido 2026-11-14): a Stripe só
      // aceita levantamentos pedidos em modo manual, por isso passa a
      // manual, levanta e volta ao modo que o parceiro escolheu.
      const previous = acc.settings?.payouts?.schedule;
      const wasAutomatic = previous?.interval !== undefined && previous.interval !== "manual";
      if (wasAutomatic) {
        await stripe.accounts.update(accountId, { settings: { payouts: { schedule: { interval: "manual" } } } });
      }
      let payout;
      try {
        payout = await stripe.payouts.create(
          {
            amount: requested,
            currency: "eur",
            description: "Levantamento À Nossa!",
            metadata: organizer ? { organizer_id: user.id } : { partner_id: user.id },
          },
          { stripeAccount: accountId, idempotencyKey: `payout-${accountId}-${requested}-${new Date().toISOString().slice(0, 16)}` },
        );
      } finally {
        if (wasAutomatic) {
          const schedule: Record<string, unknown> = { interval: previous!.interval };
          if (previous!.interval === "weekly") schedule.weekly_anchor = previous!.weekly_anchor ?? "friday";
          if (previous!.interval === "monthly") schedule.monthly_anchor = previous!.monthly_anchor ?? 1;
          await stripe.accounts.update(accountId, { settings: { payouts: { schedule } } });
        }
      }
      return json({
        payout: { id: payout.id, amount_cents: payout.amount, arrival_date: payout.arrival_date, status: payout.status },
      });
    }

    // status
    const reqs = acc.requirements;
    const bank = acc.external_accounts?.data?.find((x) => x.object === "bank_account") as
      | { last4?: string; bank_name?: string | null }
      | undefined;
    let balance = { available_cents: 0, pending_cents: 0 };
    let payouts: unknown[] = [];
    if (acc.details_submitted) {
      try {
        const bal = await stripe.balance.retrieve({ stripeAccount: accountId });
        balance = {
          available_cents: bal.available.find((b) => b.currency === "eur")?.amount ?? 0,
          pending_cents: bal.pending.find((b) => b.currency === "eur")?.amount ?? 0,
        };
        const list = await stripe.payouts.list({ limit: 10 }, { stripeAccount: accountId });
        payouts = list.data.map((p) => ({
          id: p.id,
          amount_cents: p.amount,
          arrival_date: p.arrival_date,
          created: p.created,
          status: p.status,
        }));
      } catch (e) {
        console.error("balance/payouts failed", e);
      }
    }
    return json({
      has_account: true,
      details_submitted: acc.details_submitted,
      charges_enabled: acc.charges_enabled,
      payouts_enabled: acc.payouts_enabled,
      business_type: acc.business_type ?? null,
      payout_schedule: acc.settings?.payouts?.schedule?.interval ?? "daily",
      payout_delay_days: acc.settings?.payouts?.schedule?.delay_days ?? null,
      email: acc.email ?? null,
      requirements: {
        currently_due: reqs?.currently_due ?? [],
        eventually_due: reqs?.eventually_due ?? [],
        past_due: reqs?.past_due ?? [],
        pending_verification: reqs?.pending_verification ?? [],
        disabled_reason: reqs?.disabled_reason ?? null,
        current_deadline: reqs?.current_deadline ?? null,
      },
      bank: bank ? { last4: bank.last4 ?? null, bank_name: bank.bank_name ?? null } : null,
      balance,
      payouts,
    });
  } catch (err) {
    console.error("connect-account failed", action, err);
    return json({ error: "stripe_error" }, 502);
  }
});

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

type Prefill = Record<string, unknown>;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

/// Os dados que a pessoa já deu na À Nossa!, no formato do `prefill`.
function appDefaults(p: Record<string, unknown>, organizer: boolean, authEmail: string | null): Prefill {
  const address = str(p.address_line) || str(p.postal_code) || str(p.city)
    ? { line1: str(p.address_line), line2: "", postal_code: str(p.postal_code), city: str(p.city) }
    : null;
  const email = str(p.contact_email) || authEmail || "";
  const phone = str(p.phone);
  if (organizer) {
    const parts = str(p.full_name).split(/\s+/).filter(Boolean);
    return {
      business_type: null,
      person: {
        first_name: parts[0] ?? "",
        last_name: parts.length > 1 ? parts[parts.length - 1] : "",
        email,
        phone,
      },
      company: null,
    };
  }
  return {
    business_type: null,
    person: { email, phone, address },
    company: { name: str(p.business_name), phone, address },
    product_description: str(p.description).slice(0, 300),
    url: str(p.website_url) || str(p.instagram_url),
  };
}

/// Junta: o que a Stripe já tem manda; os campos vazios vêm da À Nossa!.
function mergeDefaults(stripe: Prefill, app: Prefill): Prefill {
  const out: Prefill = { ...stripe };
  for (const [k, v] of Object.entries(app)) {
    const cur = out[k];
    if (v && typeof v === "object" && !Array.isArray(v)) {
      out[k] = cur && typeof cur === "object" ? mergeDefaults(cur as Prefill, v as Prefill) : v;
    } else if (cur === undefined || cur === null || cur === "") {
      out[k] = v;
    }
  }
  return out;
}
