"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";

export type CardState = { error: string | null; id?: string };

// Modo criador (migrações 257, 260 e 261). Cada lugar da app aceita só os
// estilos que a app já tem (`app_anchors.designs`); as regras finais (um B
// por página, zona e datas; o C de parceiro precisa do parceiro; no máximo 2
// lugares com cartão por página) estão no gatilho app_cards_check — aqui só
// se mostra a mensagem dele.
export type CardInput = {
  id?: string;
  anchor: string;
  design: string;
  kicker?: string;
  title: string;
  body?: string;
  ctaLabel?: string;
  ctaRoute?: string;
  mascot?: string;
  bigText?: string;
  imageUrl?: string;
  partnerId?: string;
  zones: string[];
  starts?: string;
  ends?: string;
  paidAmount?: string;
  advertiser?: string;
  publish: boolean;
};

const MASCOTS = ["feliz", "ideia", "parabens", "apaixonada", "fixe", "piscar", "surpresa", "contente"];
const AD_DESIGNS = ["photo_banner", "partner", "event"];

function dbMessage(message: string | undefined): string {
  if (!message) return "Não foi possível guardar.";
  if (!/«|já tem|só|precisa/.test(message)) return "Não foi possível guardar. As migrações 260 e 261 já correram?";
  return message;
}

function check(c: CardInput): string | null {
  const title = c.title.trim();
  const ad = AD_DESIGNS.includes(c.design);
  if (!title) return "Escreve o título.";
  if (title.length > 40) return "O título tem no máximo 40 letras.";
  if ((c.body ?? "").length > 80) return "A frase tem no máximo 80 letras.";
  if ((c.ctaLabel ?? "").length > 22) return "O botão tem no máximo 22 letras.";
  if ((c.kicker ?? "").length > 24) return "O rótulo tem no máximo 24 letras.";
  if ((c.bigText ?? "").length > 8) return "O número tem no máximo 8 letras (p.ex. «19 DEZ» ou «75 %»).";
  if (c.design === "hero_info" && !c.bigText?.trim()) return "Escreve o número ou a data do quadrado verde.";
  if (!ad && !c.ctaRoute?.startsWith("/")) return "Escolhe para onde vai o toque.";
  if (c.design === "photo_banner" && !c.imageUrl) return "A foto grande precisa de uma foto.";
  if (c.design === "partner" && !c.partnerId) return "O cartão de parceiro precisa do parceiro.";
  if (c.design === "event" && !c.imageUrl) return "Junta uma foto.";
  if (ad && !c.partnerId && !c.ctaRoute) return "Escolhe o parceiro (o toque abre a página dele).";
  if (c.starts && c.ends && c.ends < c.starts) return "A data do fim vem antes do início.";
  if (c.paidAmount && !(Number(c.paidAmount.replace(",", ".")) >= 0)) return "O valor pago tem de ser um número.";
  return null;
}

export async function saveCard(c: CardInput): Promise<CardState> {
  await requireAdmin();
  const err = check(c);
  if (err) return { error: err };
  const ad = AD_DESIGNS.includes(c.design);
  const has = (k: string) =>
    ({
      kicker: c.design === "hero_green",
      body: c.design !== "hero_green" && c.design !== "hero_info",
      cta: c.design === "hero_green" || c.design === "hero_info" || c.design === "photo_banner",
      mascot: !ad,
    })[k];
  const row = {
    anchor: c.anchor,
    design: c.design,
    tone: ad ? "white" : "green",
    kicker: has("kicker") ? c.kicker?.trim() || null : null,
    title: c.title.trim(),
    body: has("body") ? c.body?.trim() || null : null,
    cta_label: has("cta") ? c.ctaLabel?.trim() || "Ver" : null,
    cta_route: c.ctaRoute?.trim() || null,
    mascot: has("mascot") ? (MASCOTS.includes(c.mascot ?? "") ? c.mascot : "feliz") : null,
    big_text: c.design === "hero_info" ? c.bigText?.trim() || null : null,
    image_url: ad ? c.imageUrl || null : null,
    partner_id: ad ? c.partnerId || null : null,
    sponsored: ad,
    zones: c.zones.filter(Boolean),
    starts_at: c.starts ? `${c.starts}T00:00:00Z` : null,
    ends_at: c.ends ? `${c.ends}T23:59:59Z` : null,
    status: c.publish ? "published" : "draft",
    paid_amount: ad && c.paidAmount ? Number(c.paidAmount.replace(",", ".")) : null,
    advertiser: ad ? c.advertiser?.trim() || null : null,
  };
  const supabase = await createClient();
  const res = c.id
    ? await supabase.from("app_cards").update(row).eq("id", c.id).select("id").single()
    : await supabase.from("app_cards").insert(row).select("id").single();
  if (res.error) return { error: dbMessage(res.error.message) };
  revalidatePath("/ads");
  revalidatePath("/ads/numeros");
  return { error: null, id: res.data.id as string };
}

export async function setCardStatus(id: string, status: "published" | "draft"): Promise<CardState> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from("app_cards").update({ status }).eq("id", id);
  if (error) return { error: dbMessage(error.message) };
  revalidatePath("/ads");
  revalidatePath("/ads/numeros");
  return { error: null, id };
}

export async function deleteCard(id: string): Promise<CardState> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from("app_cards").delete().eq("id", id);
  if (error) return { error: "Não foi possível apagar." };
  revalidatePath("/ads");
  revalidatePath("/ads/numeros");
  return { error: null };
}

// A ordem do «Em destaque» dos Parceiros: os escolhidos vêm primeiro, por
// esta ordem; os outros a seguir, pela regra de sempre.
export async function saveFeaturedOrder(ids: string[]): Promise<CardState> {
  await requireAdmin();
  const clean = [...new Set(ids)].slice(0, 50);
  const supabase = await createClient();
  const del = await supabase.from("app_featured_order").delete().not("partner_id", "is", null);
  if (del.error) return { error: "Não foi possível guardar. A migração 261 já correu?" };
  if (clean.length) {
    const { error } = await supabase
      .from("app_featured_order")
      .insert(clean.map((partner_id, i) => ({ partner_id, position: i + 1 })));
    if (error) return { error: "Não foi possível guardar a ordem." };
  }
  revalidatePath("/ads");
  return { error: null };
}
