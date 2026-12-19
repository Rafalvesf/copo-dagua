"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";

export type AdState = { error: string | null; ok?: boolean };

// Publicidade (migração 260): B, foto a toda a largura entre a 1.ª e a 2.ª
// secção; C, cartão no 3.º lugar do carrossel. As regras (um B por página,
// zona e datas; o C de parceiro precisa do parceiro) estão no gatilho
// app_cards_check da base de dados — aqui só se mostra a mensagem dele.
const PLACES: Record<string, { anchor: string; design: (partner: boolean) => string }> = {
  "B:explorar": { anchor: "explorar.meio", design: () => "photo_banner" },
  "B:parceiros": { anchor: "parceiros.meio", design: () => "photo_banner" },
  "C:explorar": { anchor: "explorar.para_ti", design: (p) => (p ? "partner" : "event") },
  "C:parceiros": { anchor: "parceiros.destaque", design: () => "partner" },
};

function dbMessage(message: string | undefined): string {
  if (!message) return "Não foi possível guardar.";
  if (/ads_only|parceiros\.destaque|explorar\.para_ti|foreign key/i.test(message) && !/«/.test(message))
    return "Falta correr a migração 260 (Migrações pendentes).";
  return message;
}

export async function createAd(_prev: AdState, formData: FormData): Promise<AdState> {
  await requireAdmin();
  const format = String(formData.get("format") ?? "");
  const page = String(formData.get("page") ?? "");
  const place = PLACES[`${format}:${page}`];
  if (!place) return { error: "Escolhe o formato e a página." };

  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const ctaLabel = String(formData.get("cta_label") ?? "").trim();
  const imageUrl = String(formData.get("image_url") ?? "").trim();
  const partnerId = String(formData.get("partner_id") ?? "").trim();
  const zones = String(formData.get("zones") ?? "")
    .split(",")
    .map((z) => z.trim())
    .filter(Boolean);
  const starts = String(formData.get("starts") ?? "");
  const ends = String(formData.get("ends") ?? "");
  const publish = formData.get("publish") === "on";

  if (!title) return { error: "Escreve o título." };
  if (title.length > 40) return { error: "O título tem no máximo 40 letras." };
  if (body.length > 80) return { error: "A frase tem no máximo 80 letras." };
  if (ctaLabel.length > 22) return { error: "O botão tem no máximo 22 letras." };
  if (format === "B" && !imageUrl) return { error: "A foto grande precisa de uma foto." };
  if (format === "C" && page === "parceiros" && !partnerId) return { error: "Nos Parceiros o cartão é de um parceiro: escolhe qual." };
  if (format === "C" && page === "explorar" && !partnerId && !imageUrl) return { error: "Escolhe um parceiro ou junta uma foto." };
  if (starts && ends && ends < starts) return { error: "A data do fim vem antes do início." };

  const supabase = await createClient();
  const { error } = await supabase.from("app_cards").insert({
    anchor: place.anchor,
    design: place.design(!!partnerId),
    tone: "white",
    title,
    body: body || null,
    cta_label: format === "B" ? ctaLabel || "Ver" : null,
    image_url: imageUrl || null,
    partner_id: partnerId || null,
    sponsored: true,
    zones,
    starts_at: starts ? `${starts}T00:00:00Z` : null,
    ends_at: ends ? `${ends}T23:59:59Z` : null,
    status: publish ? "published" : "draft",
  });
  if (error) return { error: dbMessage(error.message) };
  revalidatePath("/ads");
  return { error: null, ok: true };
}

export async function setAdStatus(id: string, status: "published" | "draft" | "archived"): Promise<AdState> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from("app_cards").update({ status }).eq("id", id).eq("sponsored", true);
  if (error) return { error: dbMessage(error.message) };
  revalidatePath("/ads");
  return { error: null };
}

export async function deleteAd(id: string): Promise<AdState> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from("app_cards").delete().eq("id", id).eq("sponsored", true);
  if (error) return { error: "Não foi possível apagar." };
  revalidatePath("/ads");
  return { error: null };
}
