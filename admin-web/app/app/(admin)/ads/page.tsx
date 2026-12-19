import Link from "next/link";
import { requireAdmin } from "@/lib/dal";
import { createClient } from "@/lib/supabase/server";
import { Card, PageHeader } from "@/components/ui";
import { Studio, type StudioAnchor, type StudioCard } from "./studio";

// Por agora o editor mostra o Explorar e os Parceiros; Mensagens e Perfil
// precisam do «Ver como» com uma conta de teste (parte 2).
const PAGES = ["explorar", "parceiros"];

export default async function CreatorPage({ searchParams }: { searchParams: Promise<{ card?: string }> }) {
  await requireAdmin();
  const { card: initialCard } = await searchParams;
  const supabase = await createClient();
  const today = new Date().toISOString().slice(0, 10);

  const [anchorsRes, cardsRes, partnersRes, orderRes] = await Promise.all([
    supabase.from("app_anchors").select("key, page, label, position, designs, ads_only").in("page", PAGES).order("position"),
    supabase
      .from("app_cards")
      .select(
        "id, anchor, design, kicker, title, body, cta_label, cta_route, mascot, big_text, image_url, partner_id, zones, starts_at, ends_at, status, paid_amount, advertiser",
      )
      .neq("status", "archived")
      .order("priority", { ascending: false })
      .order("created_at", { ascending: false }),
    supabase
      .from("partner_profiles")
      .select("id, business_name, cover_photo_url, city")
      .eq("status", "published")
      .order("business_name")
      .limit(1000),
    supabase.from("app_featured_order").select("partner_id").order("position"),
  ]);

  // A 261 junta os estilos de cada lugar, o valor pago e a ordem do destaque.
  const ready = !orderRes.error && !cardsRes.error;
  const anchors = ((anchorsRes.data ?? []) as StudioAnchor[]).filter((a) => a.designs.length > 0);
  const cards = ((cardsRes.data ?? []) as StudioCard[]).filter((c) => anchors.some((a) => a.key === c.anchor));
  const partners = ((partnersRes.data ?? []) as { id: string; business_name: string | null; cover_photo_url: string | null; city: string | null }[]).map(
    (p) => ({ id: p.id, name: p.business_name || "Sem nome", image: p.cover_photo_url, city: p.city }),
  );
  const featured = ((orderRes.data ?? []) as { partner_id: string }[]).map((r) => r.partner_id);
  const ads = cards.filter((c) => ["photo_banner", "partner", "event"].includes(c.design));
  const live = ads.filter((c) => c.status === "published").length;

  return (
    <div className="page">
      <PageHeader
        title="Modo criador"
        subtitle="A app ao vivo, como as pessoas a veem. Toca num lugar da app (ou na lista) e escolhe um dos estilos que a app já tem; editas ao lado e a app mostra logo como fica."
        actions={
          <Link href="/ads/numeros" className="btn btn-secondary">
            Publicidade e números ({live} ativos de {ads.length})
          </Link>
        }
      />
      {!ready && (
        <Card tone="warning" title="Falta a migração 261">
          <p>Corre a 260 e a 261 em Migrações pendentes. Sem elas não há os lugares da publicidade, os estilos novos nem a ordem do «Em destaque».</p>
        </Card>
      )}
      <Studio
        anchors={anchors}
        cards={cards}
        partners={partners}
        featured={featured}
        today={today}
        ready={ready}
        initialCard={initialCard}
      />
    </div>
  );
}
