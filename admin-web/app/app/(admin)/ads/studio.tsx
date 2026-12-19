"use client";

import { useEffect, useMemo, useRef, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { deleteCard, saveCard, saveFeaturedOrder, setCardStatus } from "./actions";

// Modo criador ao vivo (pedidos do Rafael, 2026-12-19): a app verdadeira
// num iframe (`?criador=1`). Toca-se num lugar da app (ou na lista) e
// escolhe-se um dos estilos que a app já tem para esse lugar; edita-se ao
// lado e a app mostra logo como fica. Sem arrastar.

export type StudioAnchor = { key: string; page: string; label: string; position: number; designs: string[]; ads_only: boolean | null };
export type StudioCard = {
  id: string;
  anchor: string;
  design: string;
  kicker: string | null;
  title: string;
  body: string | null;
  cta_label: string | null;
  cta_route: string | null;
  mascot: string | null;
  big_text: string | null;
  image_url: string | null;
  partner_id: string | null;
  zones: string[];
  starts_at: string | null;
  ends_at: string | null;
  status: string;
  paid_amount: number | null;
  advertiser: string | null;
};
type Partner = { id: string; name: string; image: string | null; city: string | null };
type Draft = {
  id?: string;
  anchor: string;
  design: string;
  kicker: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaRoute: string;
  mascot: string;
  bigText: string;
  imageUrl: string;
  partnerId: string;
  zones: string[];
  starts: string;
  ends: string;
  paidAmount: string;
  advertiser: string;
  status: string;
};

const GREEN = "#4C7758";
const INK = "#171713";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://rafalvesf.github.io/copo-dagua/";
const PHONE_W = 390;
const PHONE_H = 844;
const AD = ["photo_banner", "partner", "event"];
const PAGE_ROUTE: Record<string, string> = { explorar: "/eventos", parceiros: "/partners" };
const PAGE_NAME: Record<string, string> = { explorar: "Explorar", parceiros: "Parceiros" };

// Os estilos que a app já tem (nada de novo): nome e como é.
const STYLE: Record<string, { name: string; hint: string }> = {
  hero_green: { name: "Caixa verde", hint: "Rótulo, título, botão branco e a mascote numa meia-lua (como «Vais sair este fim de semana?»)." },
  hero_line: { name: "Caixa branca com seta", hint: "Título e uma frase, a mascote pequena e a seta num quadrado verde." },
  hero_info: { name: "Caixa verde clara com número", hint: "Um número ou uma data num quadrado verde, título, botão e a mascote." },
  photo_banner: { name: "Foto grande", hint: "Publicidade: foto a toda a largura com «Patrocinado», nome, frase e botão branco." },
  partner: { name: "Cartão de parceiro", hint: "Publicidade: o cartão de parceiro de sempre, com «Patrocinado»." },
  event: { name: "Cartão com foto", hint: "Publicidade: foto quadrada, nome e frase, como os outros cartões." },
};
const ROUTES = [
  { v: "/novo-evento", l: "Criar um evento" },
  { v: "/partners", l: "Parceiros" },
  { v: "/meus-eventos", l: "Meus eventos" },
  { v: "/eventos", l: "Explorar" },
  { v: "/bookings", l: "Reservas" },
];
const MASCOTS = [
  { v: "feliz", l: "Feliz" },
  { v: "ideia", l: "Ideia" },
  { v: "parabens", l: "Parabéns" },
  { v: "apaixonada", l: "Apaixonada" },
  { v: "fixe", l: "Fixe (óculos)" },
  { v: "piscar", l: "A piscar o olho" },
  { v: "surpresa", l: "Surpresa" },
  { v: "contente", l: "Contente" },
];
// Foto cortada ao tamanho em que aparece na app (× 3).
const SIZE: Record<string, { w: number; h: number }> = { photo_banner: { w: 1200, h: 540 }, event: { w: 600, h: 600 }, partner: { w: 1080, h: 540 } };

const day = (iso: string | null) => (iso ? iso.slice(0, 10) : "");

function fitsZone(zones: string[], zone: string) {
  const zs = zones.filter(Boolean);
  if (zs.length === 0) return true;
  const z = zone.trim().toLowerCase();
  if (!z) return false;
  return zs.some((x) => {
    const y = x.trim().toLowerCase();
    return y === z || z.includes(y) || y.includes(z);
  });
}
function fitsDay(c: { starts_at: string | null; ends_at: string | null }, d: string) {
  if (c.starts_at && day(c.starts_at) > d) return false;
  if (c.ends_at && day(c.ends_at) < d) return false;
  return true;
}

function toDraft(c: StudioCard): Draft {
  return {
    id: c.id,
    anchor: c.anchor,
    design: c.design,
    kicker: c.kicker ?? "",
    title: c.title,
    body: c.body ?? "",
    ctaLabel: c.cta_label ?? "",
    ctaRoute: c.cta_route ?? "",
    mascot: c.mascot ?? "feliz",
    bigText: c.big_text ?? "",
    imageUrl: c.image_url ?? "",
    partnerId: c.partner_id ?? "",
    zones: c.zones,
    starts: day(c.starts_at),
    ends: day(c.ends_at),
    paidAmount: c.paid_amount == null ? "" : String(c.paid_amount),
    advertiser: c.advertiser ?? "",
    status: c.status,
  };
}
function fromDraft(d: Draft): StudioCard {
  return {
    id: d.id ?? "draft",
    anchor: d.anchor,
    design: d.design,
    kicker: d.kicker || null,
    title: d.title,
    body: d.body || null,
    cta_label: d.ctaLabel || null,
    cta_route: d.ctaRoute || null,
    mascot: d.mascot || null,
    big_text: d.bigText || null,
    image_url: d.imageUrl || null,
    partner_id: d.partnerId || null,
    zones: d.zones.filter(Boolean),
    starts_at: d.starts || null,
    ends_at: d.ends || null,
    status: d.status,
    paid_amount: null,
    advertiser: d.advertiser || null,
  };
}
function blank(anchor: string, design: string, page: string, zone: string): Draft {
  const top = !AD.includes(design);
  return {
    anchor,
    design,
    kicker: design === "hero_green" ? (page === "explorar" ? "Planeia com amigos" : "Para o teu evento") : "",
    title: "",
    body: "",
    ctaLabel: design === "hero_line" || design === "partner" || design === "event" ? "" : "Ver",
    ctaRoute: top ? (page === "explorar" ? "/novo-evento" : "/partners") : "",
    mascot: design === "hero_line" ? "surpresa" : design === "hero_info" ? "piscar" : "feliz",
    bigText: "",
    imageUrl: "",
    partnerId: "",
    zones: zone ? [zone] : [],
    starts: "",
    ends: "",
    paidAmount: "",
    advertiser: "",
    status: "draft",
  };
}

async function cropTo(file: File, w: number, h: number): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  let sx = 0, sy = 0, sw = bitmap.width, sh = bitmap.height;
  const ratio = w / h;
  if (sw / sh > ratio) { const nw = sh * ratio; sx = (sw - nw) / 2; sw = nw; } else { const nh = sw / ratio; sy = (sh - nh) / 2; sh = nh; }
  const scale = Math.min(1, w / sw);
  const cw = Math.round(sw * scale), ch = Math.round(sh * scale);
  const canvas = document.createElement("canvas");
  canvas.width = cw; canvas.height = ch;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, sx, sy, sw, sh, 0, 0, cw, ch);
  bitmap.close();
  const toBlob = (type: string, q: number) => new Promise<Blob | null>((r) => canvas.toBlob(r, type, q));
  let blob = await toBlob("image/webp", 0.82);
  if (!blob || blob.type !== "image/webp") blob = await toBlob("image/jpeg", 0.84);
  if (!blob) throw new Error("encode");
  return blob;
}

export function Studio({
  anchors,
  cards,
  partners,
  featured: initialFeatured,
  today,
  ready,
  initialCard,
}: {
  anchors: StudioAnchor[];
  cards: StudioCard[];
  partners: Partner[];
  featured: string[];
  today: string;
  ready: boolean;
  initialCard?: string;
}) {
  const router = useRouter();
  const first = initialCard ? cards.find((c) => c.id === initialCard) : undefined;
  const [page, setPage] = useState(first ? first.anchor.split(".")[0] : "explorar");
  const [zone, setZone] = useState("");
  const [onDay, setOnDay] = useState(today);
  const [place, setPlace] = useState<string | null>(first?.anchor ?? null);
  const [draft, setDraft] = useState<Draft | null>(first ? toDraft(first) : null);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);
  const [busy, setBusy] = useState(false);
  const [pending, start] = useTransition();
  const [featured, setFeatured] = useState<string[]>(initialFeatured);
  const [featuredDirty, setFeaturedDirty] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const partnerById = useMemo(() => new Map(partners.map((p) => [p.id, p])), [partners]);
  const pageAnchors = anchors.filter((a) => a.page === page);
  const anchorOf = (key: string) => anchors.find((a) => a.key === key);
  const zones = useMemo(() => {
    const s = new Set<string>(["Lisboa", "Porto"]);
    for (const c of cards) for (const z of c.zones) if (z) s.add(z);
    return [...s].sort();
  }, [cards]);

  function inPlace(anchor: string) {
    const list = cards.filter((c) => c.anchor === anchor);
    const live = list.filter((c) => c.status === "published" && fitsZone(c.zones, zone) && fitsDay(c, onDay));
    return { list, live };
  }

  function open(c: StudioCard) {
    setPage(c.anchor.split(".")[0]);
    setPlace(c.anchor);
    setDraft(toDraft(c));
    setError(null);
    setMsg(null);
    setConfirmDel(false);
  }
  function choosePlace(anchor: string) {
    setPlace(anchor);
    setError(null);
    setMsg(null);
    setConfirmDel(false);
    // Com um cartão já no ar aqui, abre-o; senão, mostra os estilos.
    const { live, list } = inPlace(anchor);
    const c = live[0] ?? list[0];
    setDraft(c ? toDraft(c) : null);
  }
  function chooseStyle(design: string) {
    if (!place) return;
    setDraft(blank(place, design, page, zone));
    setError(null);
    setMsg(null);
    setConfirmDel(false);
  }
  function set<K extends keyof Draft>(k: K, v: Draft[K]) {
    setDraft((d) => (d ? { ...d, [k]: v } : d));
  }

  function save(publish: boolean) {
    if (!draft) return;
    setError(null);
    start(async () => {
      const r = await saveCard({ ...draft, zones: draft.zones.filter(Boolean), publish });
      if (r.error) return setError(r.error);
      setDraft({ ...draft, id: r.id, status: publish ? "published" : "draft" });
      setMsg(publish ? "Publicado. Já aparece na app." : "Guardado em rascunho.");
      router.refresh();
    });
  }
  function toggle() {
    if (!draft?.id) return;
    const next = draft.status === "published" ? "draft" : "published";
    start(async () => {
      const r = await setCardStatus(draft.id!, next);
      if (r.error) return setError(r.error);
      setDraft({ ...draft, status: next });
      setMsg(next === "published" ? "Publicado." : "Pausado: já não aparece na app.");
      router.refresh();
    });
  }
  function remove() {
    if (!draft) return;
    if (!draft.id) {
      setDraft(null);
      return;
    }
    start(async () => {
      const r = await deleteCard(draft.id!);
      if (r.error) return setError(r.error);
      setDraft(null);
      setConfirmDel(false);
      setMsg("Apagado.");
      router.refresh();
    });
  }
  function saveOrder() {
    start(async () => {
      const r = await saveFeaturedOrder(featured);
      if (r.error) return setMsg(r.error);
      setFeaturedDirty(false);
      setMsg("Ordem do «Em destaque» guardada.");
      router.refresh();
    });
  }
  function move(i: number, d: number) {
    const j = i + d;
    if (j < 0 || j >= featured.length) return;
    const f = [...featured];
    [f[i], f[j]] = [f[j], f[i]];
    setFeatured(f);
    setFeaturedDirty(true);
  }
  async function upload(file: File) {
    if (!draft) return;
    setBusy(true);
    setError(null);
    try {
      const size = SIZE[draft.design] ?? SIZE.event;
      const blob = await cropTo(file, size.w, size.h);
      const ext = blob.type === "image/webp" ? "webp" : "jpg";
      const path = `ads/${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${ext}`;
      const supabase = createClient();
      const { error: upErr } = await supabase.storage.from("team-media").upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
      if (upErr) throw upErr;
      set("imageUrl", supabase.storage.from("team-media").getPublicUrl(path).data.publicUrl);
    } catch {
      setError("Não foi possível enviar a foto.");
    } finally {
      setBusy(false);
    }
  }

  /* A app verdadeira no telemóvel (iframe com ?criador=1). */
  const frame = useRef<HTMLIFrameElement>(null);
  const [appReady, setAppReady] = useState(false);
  const appOrigin = useMemo(() => new URL(APP_URL).origin, []);
  const [src] = useState(() => `${APP_URL}?criador=1#${PAGE_ROUTE[page] ?? "/eventos"}`);

  // O que a app deve mostrar em cada lugar, com a zona e o dia escolhidos.
  const toSend = useMemo(() => {
    const rows: Record<string, unknown>[] = [];
    for (const a of anchors) {
      const editing = draft && draft.anchor === a.key ? fromDraft(draft) : null;
      const shown = editing ?? inPlace(a.key).live[0];
      if (!shown) continue;
      const partner = shown.partner_id ? partnerById.get(shown.partner_id) : undefined;
      rows.push({
        id: editing ? draft?.id ?? "draft" : shown.id,
        anchor: shown.anchor,
        design: shown.design,
        kicker: shown.kicker,
        title: shown.title || (AD.includes(shown.design) ? partner?.name : null) || "Escreve o título",
        body: shown.body,
        cta_label: shown.cta_label,
        cta_route: shown.cta_route,
        mascot: shown.mascot,
        big_text: shown.big_text,
        image_url: shown.image_url || partner?.image || null,
        partner_id: shown.partner_id,
        sponsored: AD.includes(shown.design),
        zones: [],
        audience: [],
        priority: 0,
      });
    }
    return rows;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [anchors, cards, draft, zone, onDay, partnerById]);

  const toSendRef = useRef(toSend);
  const featuredRef = useRef(featured);
  const cardsRef = useRef(cards);
  const openRef = useRef(open);
  const placeRef = useRef(choosePlace);
  useEffect(() => {
    toSendRef.current = toSend;
    featuredRef.current = featured;
    cardsRef.current = cards;
    openRef.current = open;
    placeRef.current = choosePlace;
  });
  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== appOrigin || !e.data || typeof e.data !== "object") return;
      const m = e.data as { type?: string; id?: string | null; anchor?: string };
      if (m.type === "ready") {
        setAppReady(true);
        frame.current?.contentWindow?.postMessage({ type: "cards", cards: toSendRef.current }, appOrigin);
        frame.current?.contentWindow?.postMessage({ type: "featured", ids: featuredRef.current }, appOrigin);
      }
      if (m.type === "pick" && m.anchor) placeRef.current(m.anchor);
      if (m.type === "select") {
        const c = m.id && m.id !== "draft" ? cardsRef.current.find((x) => x.id === m.id) : undefined;
        if (c) openRef.current(c);
        else if (m.anchor) placeRef.current(m.anchor);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [appOrigin]);
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: "cards", cards: toSend }, appOrigin);
  }, [toSend, appOrigin, appReady]);
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: "featured", ids: featured }, appOrigin);
  }, [featured, appOrigin, appReady]);
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: "go", path: PAGE_ROUTE[page] ?? "/eventos" }, appOrigin);
  }, [page, appOrigin, appReady]);

  // O telemóvel cabe no ecrã sem descer a página.
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.max(0.6, Math.min(1, (window.innerHeight - 170) / (PHONE_H + 20))));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const phone = (
    <div style={{ width: (PHONE_W + 20) * scale, height: (PHONE_H + 20) * scale }}>
      <div style={{ width: PHONE_W + 20, height: PHONE_H + 20, background: INK, borderRadius: 52, padding: 10, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        <div style={{ width: PHONE_W, height: PHONE_H, borderRadius: 42, overflow: "hidden", background: "#fff" }}>
          <iframe
            ref={frame}
            src={src}
            title="A app, ao vivo"
            style={{ width: PHONE_W, height: PHONE_H, border: 0, display: "block" }}
            onLoad={() => frame.current?.contentWindow?.postMessage({ type: "cards", cards: toSendRef.current }, appOrigin)}
          />
        </div>
      </div>
    </div>
  );

  /* Coluna da esquerda: os lugares da página e a ordem do «Em destaque». */
  const left = (
    <div className="stack">
      <div className="card">
        <div className="card-body stack-sm">
          <span className="field-label">Lugares do {PAGE_NAME[page]} (toca)</span>
          {pageAnchors.map((a) => {
            const { list, live } = inPlace(a.key);
            const on = place === a.key;
            return (
              <button
                key={a.key}
                type="button"
                onClick={() => choosePlace(a.key)}
                style={{
                  textAlign: "left",
                  border: on ? `2px solid ${GREEN}` : "1px solid var(--border)",
                  borderRadius: 8,
                  padding: "8px 10px",
                  background: "var(--surface)",
                  cursor: "pointer",
                  color: "inherit",
                }}
              >
                <div style={{ fontWeight: 600, fontSize: 13 }}>{a.label}</div>
                <div className="field-hint">
                  {live.length ? `${live.length} no ar` : "Vazio"}
                  {list.length > live.length ? `, ${list.length - live.length} em rascunho ou fora desta zona e dia` : ""}
                </div>
              </button>
            );
          })}
          <p className="field-hint" style={{ margin: 0 }}>Também podes tocar nos lugares a tracejado dentro da app.</p>
        </div>
      </div>
      {page === "parceiros" && (
        <div className="card">
          <div className="card-body stack-sm">
            <span className="field-label">«Em destaque»: ordem</span>
            {featured.length === 0 && <p className="field-hint" style={{ margin: 0 }}>Sem ordem escolhida: a app usa a regra de sempre.</p>}
            {featured.map((id, i) => (
              <div key={id} className="row" style={{ gap: 6, flexWrap: "nowrap", alignItems: "center" }}>
                <span style={{ width: 18, fontSize: 12 }}>{i + 1}.</span>
                <span style={{ flex: 1, minWidth: 0, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {partnerById.get(id)?.name ?? "Parceiro"}
                </span>
                <button type="button" className="btn btn-ghost btn-sm" aria-label="Subir" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                <button type="button" className="btn btn-ghost btn-sm" aria-label="Descer" disabled={i === featured.length - 1} onClick={() => move(i, 1)}>↓</button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  aria-label="Tirar"
                  onClick={() => {
                    setFeatured(featured.filter((x) => x !== id));
                    setFeaturedDirty(true);
                  }}
                >
                  ×
                </button>
              </div>
            ))}
            <select
              className="select"
              value=""
              onChange={(e) => {
                if (e.target.value) {
                  setFeatured([...featured, e.target.value]);
                  setFeaturedDirty(true);
                }
              }}
            >
              <option value="">Juntar um parceiro…</option>
              {partners
                .filter((p) => !featured.includes(p.id))
                .map((p) => (
                  <option key={p.id} value={p.id}>{p.name}{p.city ? `, ${p.city}` : ""}</option>
                ))}
            </select>
            <p className="field-hint" style={{ margin: 0 }}>
              Vêm primeiro, por esta ordem; os outros a seguir. O 3.º lugar fica sempre para a publicidade. Os que pagam o destaque mantêm «Patrocinado» onde os puseres.
            </p>
            <button type="button" className="btn btn-primary" disabled={!featuredDirty || pending || !ready} onClick={saveOrder}>
              Guardar a ordem
            </button>
          </div>
        </div>
      )}
      {msg && <p className="field-hint">{msg}</p>}
    </div>
  );

  /* Coluna da direita: escolher o estilo ou editar. */
  const sel = (label: string, child: ReactNode, hint?: string) => (
    <label className="field">
      <span className="field-label">{label}</span>
      {child}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
  const placeAnchor = place ? anchorOf(place) : undefined;
  const placeCards = place ? inPlace(place).list : [];

  let right: ReactNode;
  if (!place || !placeAnchor) {
    right = <p className="field-hint" style={{ margin: 0 }}>Toca num lugar da app ou da lista para escolher o que lá vai.</p>;
  } else if (!draft) {
    right = (
      <div className="stack">
        <strong>{placeAnchor.label}</strong>
        {placeCards.length > 0 && (
          <div className="stack-sm">
            <span className="field-label">Já neste lugar</span>
            {placeCards.map((c) => (
              <button key={c.id} type="button" className="btn btn-secondary" style={{ justifyContent: "space-between" }} onClick={() => open(c)}>
                <span>{c.title}</span>
                <span className="field-hint">{c.status === "published" ? "Publicado" : "Rascunho"}</span>
              </button>
            ))}
          </div>
        )}
        <span className="field-label">Escolhe o estilo</span>
        {placeAnchor.designs.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => chooseStyle(d)}
            disabled={!ready}
            style={{ textAlign: "left", border: "1px solid var(--border)", borderRadius: 8, padding: 12, background: "var(--surface)", cursor: "pointer", color: "inherit" }}
          >
            <div style={{ fontWeight: 600 }}>{STYLE[d]?.name ?? d}</div>
            <div className="field-hint">{STYLE[d]?.hint}</div>
          </button>
        ))}
        <p className="field-hint" style={{ margin: 0 }}>Ao escolher, a app mostra-o logo nesse lugar.</p>
      </div>
    );
  } else {
    const ad = AD.includes(draft.design);
    right = (
      <div className="stack">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <strong>
            {STYLE[draft.design]?.name ?? draft.design}
            {draft.id ? "" : ", novo"}
          </strong>
          <span className={draft.status === "published" ? "badge badge-success" : "badge"}>{draft.status === "published" ? "Publicado" : "Rascunho"}</span>
        </div>
        <span className="field-hint">{placeAnchor.label}</span>
        <button type="button" className="btn btn-ghost btn-sm" style={{ alignSelf: "flex-start" }} onClick={() => setDraft(null)}>
          {draft.id ? "← Este lugar" : "← Outro estilo"}
        </button>
        {draft.design === "hero_green" && sel("Rótulo (até 24)", <input className="input" maxLength={24} value={draft.kicker} onChange={(e) => set("kicker", e.target.value)} />)}
        {draft.design === "hero_info" &&
          sel("Número ou data (até 8)", <input className="input" maxLength={8} value={draft.bigText} onChange={(e) => set("bigText", e.target.value)} placeholder="19 DEZ" />, "No quadrado verde.")}
        {sel("Título (até 40)", <input className="input" maxLength={40} value={draft.title} onChange={(e) => set("title", e.target.value)} />)}
        {draft.design !== "hero_green" &&
          draft.design !== "hero_info" &&
          sel("Frase (até 80)", <input className="input" maxLength={80} value={draft.body} onChange={(e) => set("body", e.target.value)} />)}
        {(draft.design === "hero_green" || draft.design === "hero_info" || draft.design === "photo_banner") &&
          sel("Botão (até 22)", <input className="input" maxLength={22} value={draft.ctaLabel} onChange={(e) => set("ctaLabel", e.target.value)} />)}
        {!ad && (
          <>
            {sel(
              "Tocar leva a",
              <select
                className="select"
                value={ROUTES.some((r) => r.v === draft.ctaRoute) ? draft.ctaRoute : "outra"}
                onChange={(e) => set("ctaRoute", e.target.value === "outra" ? "/" : e.target.value)}
              >
                {ROUTES.map((r) => (
                  <option key={r.v} value={r.v}>{r.l}</option>
                ))}
                <option value="outra">Outra página da app</option>
              </select>,
            )}
            {!ROUTES.some((r) => r.v === draft.ctaRoute) &&
              sel("Página", <input className="input" value={draft.ctaRoute} onChange={(e) => set("ctaRoute", e.target.value)} placeholder="/parceiro/…" />)}
            {sel(
              "Mascote",
              <select className="select" value={draft.mascot} onChange={(e) => set("mascot", e.target.value)}>
                {MASCOTS.map((m) => (
                  <option key={m.v} value={m.v}>{m.l}</option>
                ))}
              </select>,
            )}
          </>
        )}
        {ad && (
          <>
            {sel(
              "Parceiro",
              <select
                className="select"
                value={draft.partnerId}
                onChange={(e) => {
                  const p = partnerById.get(e.target.value);
                  setDraft((d) => (d ? { ...d, partnerId: e.target.value, title: d.title || p?.name || "", advertiser: d.advertiser || p?.name || "" } : d));
                }}
              >
                <option value="">Escolhe o parceiro</option>
                {partners.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}{p.city ? `, ${p.city}` : ""}</option>
                ))}
              </select>,
              "Tocar no anúncio abre a página dele.",
            )}
            {draft.design !== "partner" && (
              <div className="field">
                <span className="field-label">Foto</span>
                <div className="row">
                  <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => fileRef.current?.click()}>
                    {busy ? "A enviar…" : draft.imageUrl ? "Trocar foto" : "Escolher foto"}
                  </button>
                  {draft.imageUrl && <button type="button" className="btn btn-ghost" onClick={() => set("imageUrl", "")}>Tirar</button>}
                </div>
                <span className="field-hint">Cortada ao centro para o tamanho da app.{draft.partnerId && !draft.imageUrl ? " Sem foto, usa a do parceiro." : ""}</span>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) upload(f);
                    e.target.value = "";
                  }}
                />
              </div>
            )}
            <div className="grid grid-2">
              {sel("Anunciante", <input className="input" maxLength={80} value={draft.advertiser} onChange={(e) => set("advertiser", e.target.value)} />)}
              {sel("Pagou (€)", <input className="input" inputMode="decimal" value={draft.paidAmount} onChange={(e) => set("paidAmount", e.target.value)} placeholder="0,00" />, "Para o CPC, CPM e CPA.")}
            </div>
          </>
        )}
        {sel(
          "Zonas",
          <input className="input" value={draft.zones.join(", ")} onChange={(e) => set("zones", e.target.value.split(",").map((z) => z.trim()))} placeholder="Vazio = todo o país" />,
          "Separadas por vírgulas, p.ex. Lisboa, Porto.",
        )}
        <div className="grid grid-2">
          {sel("Começa", <input className="input" type="date" value={draft.starts} onChange={(e) => set("starts", e.target.value)} />)}
          {sel("Acaba", <input className="input" type="date" value={draft.ends} onChange={(e) => set("ends", e.target.value)} />)}
        </div>
        {error && <p className="form-error">{error}</p>}
        <div className="row">
          {draft.id && draft.status === "published" ? (
            <>
              <button className="btn btn-primary" disabled={pending || busy} onClick={() => save(true)}>Guardar</button>
              <button className="btn btn-secondary" disabled={pending} onClick={toggle}>Pausar</button>
            </>
          ) : (
            <>
              <button className="btn btn-primary" disabled={pending || busy || !ready} onClick={() => save(true)}>Publicar</button>
              <button className="btn btn-secondary" disabled={pending || busy || !ready} onClick={() => save(false)}>Guardar rascunho</button>
            </>
          )}
          {confirmDel ? (
            <button className="btn btn-danger" disabled={pending} onClick={remove}>{draft.id ? "Apagar de vez" : "Descartar"}</button>
          ) : (
            <button className="btn btn-ghost" disabled={pending} onClick={() => setConfirmDel(true)}>{draft.id ? "Apagar" : "Descartar"}</button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="stack">
      <div className="row" style={{ gap: 10, alignItems: "flex-end" }}>
        <div className="row" style={{ gap: 6 }}>
          {Object.keys(PAGE_ROUTE).map((p) => (
            <button
              key={p}
              type="button"
              className={page === p ? "btn btn-primary" : "btn btn-secondary"}
              onClick={() => {
                setPage(p);
                setPlace(null);
                setDraft(null);
              }}
            >
              {PAGE_NAME[p]}
            </button>
          ))}
        </div>
        <label className="field" style={{ width: 180 }}>
          <span className="field-label">Ver como quem está em</span>
          <select className="select" value={zone} onChange={(e) => setZone(e.target.value)}>
            <option value="">Todas as zonas</option>
            {zones.map((z) => (
              <option key={z} value={z}>{z}</option>
            ))}
          </select>
        </label>
        <label className="field" style={{ width: 170 }}>
          <span className="field-label">No dia</span>
          <input className="input" type="date" value={onDay} onChange={(e) => setOnDay(e.target.value || today)} />
        </label>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(280px, 1fr) auto minmax(280px, 1fr)", gap: 24, alignItems: "start" }}>
        {left}
        <div style={{ display: "flex", justifyContent: "center" }}>{phone}</div>
        <div className="card">
          <div className="card-body">{right}</div>
        </div>
      </div>
    </div>
  );
}
