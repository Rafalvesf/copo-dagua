import { requireAdmin } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";
import { Card, PageHeader } from "@/components/ui";
import { Studio, type StudioCard } from "./studio";

const ANCHORS = ["explorar.topo", "explorar.para_ti", "explorar.meio", "parceiros.topo", "parceiros.destaque", "parceiros.meio"];

export default async function CreatorPage() {
  await requireAdmin();
  const supabase = await createClient();
  const today = new Date().toISOString().slice(0, 10);

  const [anchorsRes, cardsRes, partnersRes] = await Promise.all([
    supabase.from("app_anchors").select("key, ads_only").in("key", ANCHORS),
    supabase
      .from("app_cards")
      .select("id, anchor, design, kicker, title, body, cta_label, cta_route, mascot, image_url, partner_id, zones, starts_at, ends_at, status")
      .in("anchor", ANCHORS)
      .neq("status", "archived")
      .order("priority", { ascending: false })
      .order("created_at", { ascending: false }),
    supabase
      .from("partner_profiles")
      .select("id, business_name, cover_photo_url, city")
      .eq("status", "published")
      .order("business_name")
      .limit(1000),
  ]);

  // A 260 junta os lugares do carrossel; sem ela não há onde pôr o C.
  const ready = !anchorsRes.error && (anchorsRes.data ?? []).some((a) => a.key === "explorar.para_ti" && a.ads_only);

  const cards = (cardsRes.data ?? []) as StudioCard[];
  const partners = ((partnersRes.data ?? []) as { id: string; business_name: string | null; cover_photo_url: string | null; city: string | null }[]).map(
    (p) => ({ id: p.id, name: p.business_name || "Sem nome", image: p.cover_photo_url, city: p.city }),
  );

  // Vistas (uma por sessão) e toques de cada cartão.
  const stats: Record<string, { views: number; taps: number }> = {};
  await Promise.all(
    cards.map(async (c) => {
      const [v, t] = await Promise.all([
        supabase.from("app_card_events").select("id", { count: "exact", head: true }).eq("card_id", c.id).eq("kind", "view"),
        supabase.from("app_card_events").select("id", { count: "exact", head: true }).eq("card_id", c.id).eq("kind", "tap"),
      ]);
      stats[c.id] = { views: v.count ?? 0, taps: t.count ?? 0 };
    }),
  );

  return (
    <div className="page">
      <PageHeader
        title="Modo criador"
        subtitle="A app ao vivo, como as pessoas a veem. Arrasta uma peça para um lugar verde e edita-a ao lado; a app mostra logo como fica. Guardar deixa em rascunho, Publicar põe na app."
      />
      {!ready && (
        <Card tone="warning" title="Falta a migração 260">
          <p>Corre a 260 em Migrações pendentes. Sem ela não há os lugares da publicidade nem as regras novas.</p>
        </Card>
      )}
      <Studio cards={cards} partners={partners} stats={stats} today={today} ready={ready} />
    </div>
  );
}
