"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";

export type CardState = { error: string | null; id?: string };

// Modo criador (migrações 257 e 260). Três peças, cada uma só no seu lugar:
// A, caixa verde do topo (sugestão da app, sem «Patrocinado»); B, foto a toda
// a largura entre a 1.ª e a 2.ª secção; C, cartão no 3.º lugar do carrossel.
// As regras finais (um B por página, zona e datas; no máximo 2 lugares com
// cartão por página; o C de parceiro precisa do parceiro) estão no gatilho
// app_cards_check — aqui só se mostra a mensagem dele.
export type Kind = "A" | "B" | "C";

export type CardInput = {
  id?: string;
  kind: Kind;
  page: "explorar" | "parceiros";
  kicker?: string;
  title: string;
  body?: string;
  ctaLabel?: string;
  ctaRoute?: string;
  mascot?: string;
  imageUrl?: string;
  partnerId?: string;
  zones: string[];
  starts?: string;
  ends?: string;
  publish: boolean;
};

const ANCHOR: Record<Kind, Record<CardInput["page"], string>> = {
  A: { explorar: "explorar.topo", parceiros: "parceiros.topo" },
  B: { explorar: "explorar.meio", parceiros: "parceiros.meio" },
  C: { explorar: "explorar.para_ti", parceiros: "parceiros.destaque" },
};

const MASCOTS = ["feliz", "ideia", "parabens", "apaixonada", "fixe", "piscar", "surpresa", "contente"];

function dbMessage(message: string | undefined): string {
  if (!message) return "Não foi possível guardar.";
  if (!/«|já tem|só|precisa/.test(message)) return "Não foi possível guardar. A migração 260 já correu?";
  return message;
}

function check(c: CardInput): string | null {
  const title = c.title.trim();
  if (!title) return "Escreve o título.";
  if (title.length > 40) return "O título tem no máximo 40 letras.";
  if ((c.body ?? "").length > 80) return "A frase tem no máximo 80 letras.";
  if ((c.ctaLabel ?? "").length > 22) return "O botão tem no máximo 22 letras.";
  if ((c.kicker ?? "").length > 24) return "O rótulo tem no máximo 24 letras.";
  if (c.kind === "A" && c.ctaRoute && !c.ctaRoute.startsWith("/")) return "O link do botão começa por / (uma página da app, p.ex. /novo-evento).";
  if (c.kind === "A" && !c.ctaRoute) return "Escolhe para onde vai o botão.";
  if (c.kind === "B" && !c.imageUrl) return "A foto grande precisa de uma foto.";
  if (c.kind === "C" && c.page === "parceiros" && !c.partnerId) return "Nos Parceiros o cartão é de um parceiro: escolhe qual.";
  if (c.kind === "C" && c.page === "explorar" && !c.partnerId && !c.imageUrl) return "Escolhe um parceiro ou junta uma foto.";
  if ((c.kind === "B" || c.kind === "C") && !c.partnerId && !c.ctaRoute) return "Escolhe o parceiro (o toque abre a página dele).";
  if (c.starts && c.ends && c.ends < c.starts) return "A data do fim vem antes do início.";
  return null;
}

export async function saveCard(c: CardInput): Promise<CardState> {
  await requireAdmin();
  const err = check(c);
  if (err) return { error: err };
  const ad = c.kind !== "A";
  const row = {
    anchor: ANCHOR[c.kind][c.page],
    design: c.kind === "A" ? "hero_green" : c.kind === "B" ? "photo_banner" : c.partnerId ? "partner" : "event",
    tone: ad ? "white" : "green",
    kicker: c.kind === "A" ? c.kicker?.trim() || null : null,
    title: c.title.trim(),
    body: c.kind === "A" ? null : c.body?.trim() || null,
    cta_label: c.kind === "C" ? null : c.ctaLabel?.trim() || "Ver",
    cta_route: c.ctaRoute?.trim() || null,
    mascot: c.kind === "A" ? (MASCOTS.includes(c.mascot ?? "") ? c.mascot : "feliz") : null,
    image_url: c.kind === "A" ? null : c.imageUrl || null,
    partner_id: c.kind === "A" ? null : c.partnerId || null,
    sponsored: ad,
    zones: c.zones,
    starts_at: c.starts ? `${c.starts}T00:00:00Z` : null,
    ends_at: c.ends ? `${c.ends}T23:59:59Z` : null,
    status: c.publish ? "published" : "draft",
  };
  const supabase = await createClient();
  const res = c.id
    ? await supabase.from("app_cards").update(row).eq("id", c.id).select("id").single()
    : await supabase.from("app_cards").insert(row).select("id").single();
  if (res.error) return { error: dbMessage(res.error.message) };
  revalidatePath("/ads");
  return { error: null, id: res.data.id as string };
}

export async function setCardStatus(id: string, status: "published" | "draft"): Promise<CardState> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from("app_cards").update({ status }).eq("id", id);
  if (error) return { error: dbMessage(error.message) };
  revalidatePath("/ads");
  return { error: null, id };
}

export async function deleteCard(id: string): Promise<CardState> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from("app_cards").delete().eq("id", id);
  if (error) return { error: "Não foi possível apagar." };
  revalidatePath("/ads");
  return { error: null };
}
