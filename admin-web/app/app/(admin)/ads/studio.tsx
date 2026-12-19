"use client";

import { useMemo, useRef, useState, useTransition, type CSSProperties, type DragEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { deleteCard, saveCard, setCardStatus, type CardInput, type Kind } from "./actions";

// Modo criador ao vivo (pedido do Rafael, 2026-12-19): a página da app como
// ela é, num telemóvel; arrastam-se as peças para os lugares permitidos e
// editam-se ao lado, com o telemóvel a mostrar logo como fica.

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
  image_url: string | null;
  partner_id: string | null;
  zones: string[];
  starts_at: string | null;
  ends_at: string | null;
  status: string;
};
export type PreviewItem = { id: string; title: string; day: string; place: string | null; image: string | null };
type Partner = { id: string; name: string; image: string | null; city: string | null };
type Page = "explorar" | "parceiros";
type Draft = CardInput & { status: string };

const GREEN = "#4C7758";
const INK = "#171713";
const MUTED = "#57534E";
const LINE = "#E3E3E3";

const SLOTS: Record<Page, Record<Kind, string>> = {
  explorar: { A: "explorar.topo", C: "explorar.para_ti", B: "explorar.meio" },
  parceiros: { A: "parceiros.topo", C: "parceiros.destaque", B: "parceiros.meio" },
};
const KIND_OF: Record<string, Kind> = {
  "explorar.topo": "A",
  "parceiros.topo": "A",
  "explorar.meio": "B",
  "parceiros.meio": "B",
  "explorar.para_ti": "C",
  "parceiros.destaque": "C",
};
const PIECES: { kind: Kind; name: string; hint: string }[] = [
  { kind: "A", name: "A, caixa verde", hint: "Sugestão da app, no topo" },
  { kind: "B", name: "B, foto grande", hint: "Publicidade, entre secções" },
  { kind: "C", name: "C, cartão", hint: "Publicidade, 3.º do carrossel" },
];
const SLOT_LABEL: Record<Kind, string> = {
  A: "Topo: só a caixa verde (A)",
  B: "Entre secções: só a foto grande (B)",
  C: "3.º lugar: só o cartão (C)",
};
const ROUTES = [
  { v: "/novo-evento", l: "Criar um evento" },
  { v: "/parceiros", l: "Parceiros" },
  { v: "/meus-eventos", l: "Meus eventos" },
  { v: "/eventos", l: "Explorar" },
  { v: "/perfil", l: "Perfil" },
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

const day = (iso: string | null) => (iso ? iso.slice(0, 10) : "");
const shortDay = (d: string) =>
  new Date(`${d}T12:00:00`).toLocaleDateString("pt-PT", { weekday: "short", day: "numeric", month: "short" }).replace(".", "").replace(",", "");

function fitsZone(zones: string[], zone: string) {
  if (zones.length === 0) return true;
  const z = zone.trim().toLowerCase();
  if (!z) return false;
  return zones.some((x) => {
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
  const kind = KIND_OF[c.anchor];
  return {
    id: c.id,
    kind,
    page: c.anchor.startsWith("parceiros") ? "parceiros" : "explorar",
    kicker: c.kicker ?? "",
    title: c.title,
    body: c.body ?? "",
    ctaLabel: c.cta_label ?? "",
    ctaRoute: c.cta_route ?? "",
    mascot: c.mascot ?? "feliz",
    imageUrl: c.image_url ?? "",
    partnerId: c.partner_id ?? "",
    zones: c.zones,
    starts: day(c.starts_at),
    ends: day(c.ends_at),
    publish: c.status === "published",
    status: c.status,
  };
}
function fromDraft(d: Draft): StudioCard {
  return {
    id: d.id ?? "new",
    anchor: SLOTS[d.page][d.kind],
    design: "",
    kicker: d.kicker || null,
    title: d.title,
    body: d.body || null,
    cta_label: d.ctaLabel || null,
    cta_route: d.ctaRoute || null,
    mascot: d.mascot || null,
    image_url: d.imageUrl || null,
    partner_id: d.partnerId || null,
    zones: d.zones.filter(Boolean),
    starts_at: d.starts || null,
    ends_at: d.ends || null,
    status: d.status,
  };
}

// Foto cortada ao tamanho em que aparece na app (× 3): B faixa 180 de altura
// a toda a largura, C quadrado 150.
const SIZE = { B: { w: 1200, h: 540 }, C: { w: 600, h: 600 } } as const;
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

/* ---------- Peças desenhadas como na app ---------- */

function Img({ src, style }: { src: string | null | undefined; style: CSSProperties }) {
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" style={{ objectFit: "cover", display: "block", ...style }} />
  ) : (
    <div style={{ background: "#E4E4E4", ...style }} />
  );
}
function Sponsored({ style }: { style?: CSSProperties }) {
  return <span style={{ position: "absolute", background: "#fff", color: INK, fontSize: 12, fontWeight: 700, padding: "4px 8px", ...style }}>Patrocinado</span>;
}
function CardA({ c }: { c: StudioCard }) {
  return (
    <div style={{ background: GREEN, borderRadius: 6, display: "flex", overflow: "hidden", minHeight: 140 }}>
      <div style={{ flex: 1, padding: 16, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#E2EDE5", textTransform: "uppercase" }}>{c.kicker || "Rótulo"}</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#fff", margin: "6px 0 12px", lineHeight: 1.2 }}>{c.title || "Escreve o título"}</div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#fff", color: INK, fontSize: 14, fontWeight: 700, height: 40, padding: "0 14px", borderRadius: 14 }}>
          {c.cta_label || "Ver"} →
        </span>
      </div>
      <div style={{ width: 104, display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
        <div style={{ width: 96, height: 124, background: "#fff", borderRadius: "62px 0 0 62px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon-192.png" alt="" width={86} height={86} title={c.mascot ?? "feliz"} />
        </div>
      </div>
    </div>
  );
}
function CardB({ c, partner }: { c: StudioCard; partner?: Partner }) {
  return (
    <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
      <Img src={c.image_url || partner?.image} style={{ width: "100%", height: "100%" }} />
      <div style={{ position: "absolute", inset: "auto 0 0 0", height: 90, background: "linear-gradient(transparent, rgba(0,0,0,.7))" }} />
      <Sponsored style={{ top: 8, left: 8 }} />
      <div style={{ position: "absolute", left: 10, right: 10, bottom: 10, display: "flex", alignItems: "flex-end", gap: 8 }}>
        <div style={{ flex: 1, minWidth: 0, color: "#fff" }}>
          <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.2 }}>{c.title || "Escreve o título"}</div>
          {c.body && <div style={{ fontSize: 13, marginTop: 2 }}>{c.body}</div>}
        </div>
        <span style={{ background: "#fff", color: INK, fontSize: 13, fontWeight: 700, height: 36, display: "inline-flex", alignItems: "center", padding: "0 12px", borderRadius: 14, whiteSpace: "nowrap" }}>{c.cta_label || "Ver"}</span>
      </div>
    </div>
  );
}
function SquareCard({ title, meta, image, sponsored }: { title: string; meta?: string | null; image: string | null | undefined; sponsored?: boolean }) {
  return (
    <div style={{ width: 150, flex: "0 0 150px" }}>
      <div style={{ position: "relative" }}>
        <Img src={image} style={{ width: 150, height: 150 }} />
        {sponsored && <Sponsored style={{ top: 6, left: 6 }} />}
      </div>
      <div style={{ fontSize: 16, fontWeight: 700, color: INK, marginTop: 8, lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title || "Escreve o título"}</div>
      {meta && <div style={{ fontSize: 13, color: MUTED, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{meta}</div>}
    </div>
  );
}
function WideCard({ title, meta, image, sponsored }: { title: string; meta?: string | null; image: string | null | undefined; sponsored?: boolean }) {
  return (
    <div style={{ width: 308, flex: "0 0 308px" }}>
      <div style={{ position: "relative" }}>
        <Img src={image} style={{ width: 308, height: 150 }} />
        {sponsored && <Sponsored style={{ top: 6, left: 6 }} />}
      </div>
      <div style={{ fontSize: 19, fontWeight: 700, color: INK, marginTop: 10 }}>{title || "Escreve o título"}</div>
      {meta && <div style={{ fontSize: 13, color: MUTED }}>{meta}</div>}
    </div>
  );
}
function BigTitle({ children, size = 22 }: { children: ReactNode; size?: number }) {
  return <div style={{ fontSize: size, fontWeight: 800, color: INK, letterSpacing: -0.3, margin: "18px 0 10px", textTransform: "uppercase" }}>{children}</div>;
}

/* ---------- O estúdio ---------- */

export function Studio({
  cards,
  partners,
  events,
  stats,
  today,
  ready,
}: {
  cards: StudioCard[];
  partners: Partner[];
  events: PreviewItem[];
  stats: Record<string, { views: number; taps: number }>;
  today: string;
  ready: boolean;
}) {
  const router = useRouter();
  const [page, setPage] = useState<Page>("explorar");
  const [zone, setZone] = useState("");
  const [onDay, setOnDay] = useState(today);
  const [dragging, setDragging] = useState<Kind | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);
  const [busy, setBusy] = useState(false);
  const [pending, start] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);

  const partnerById = useMemo(() => new Map(partners.map((p) => [p.id, p])), [partners]);
  const zones = useMemo(() => {
    const s = new Set<string>(["Lisboa", "Porto"]);
    for (const c of cards) for (const z of c.zones) s.add(z);
    return [...s].sort();
  }, [cards]);

  // O que se vê em cada lugar, com a zona e o dia escolhidos em cima.
  function inSlot(anchor: string) {
    const all = cards.filter((c) => c.anchor === anchor && c.id !== draft?.id);
    const list = draft && SLOTS[draft.page][draft.kind] === anchor ? [fromDraft(draft), ...all] : all;
    const live = list.filter((c) => c.status === "published" && fitsZone(c.zones, zone) && fitsDay(c, onDay));
    const shown = draft && SLOTS[draft.page][draft.kind] === anchor ? fromDraft(draft) : live[0] ?? list[0] ?? null;
    return { list, live, shown };
  }

  function open(c: StudioCard) {
    setDraft(toDraft(c));
    setPage(c.anchor.startsWith("parceiros") ? "parceiros" : "explorar");
    setError(null);
    setMsg(null);
    setConfirmDel(false);
  }

  function onDrop(kind: Kind, e: DragEvent) {
    e.preventDefault();
    if (dragging !== kind) {
      setMsg("Essa peça não pode ir aqui.");
      setDragging(null);
      return;
    }
    setDragging(null);
    setMsg(null);
    setError(null);
    setConfirmDel(false);
    setDraft({
      kind,
      page,
      kicker: kind === "A" ? (page === "explorar" ? "Planeia com amigos" : "Para o teu evento") : "",
      title: "",
      body: "",
      ctaLabel: kind === "C" ? "" : "Ver",
      ctaRoute: kind === "A" ? (page === "explorar" ? "/novo-evento" : "/parceiros") : "",
      mascot: kind === "A" ? "feliz" : "",
      imageUrl: "",
      partnerId: "",
      zones: zone ? [zone] : [],
      starts: "",
      ends: "",
      publish: false,
      status: "draft",
    });
  }

  function set<K extends keyof Draft>(k: K, v: Draft[K]) {
    setDraft((d) => (d ? { ...d, [k]: v } : d));
  }

  function save(publish: boolean) {
    if (!draft) return;
    setError(null);
    start(async () => {
      const r = await saveCard({ ...draft, zones: draft.zones.filter(Boolean), publish });
      if (r.error) {
        setError(r.error);
        return;
      }
      setDraft({ ...draft, id: r.id, publish, status: publish ? "published" : "draft" });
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
      setDraft({ ...draft, status: next, publish: next === "published" });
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
  async function upload(file: File) {
    if (!draft || draft.kind === "A") return;
    setBusy(true);
    setError(null);
    try {
      const size = SIZE[draft.kind];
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

  /* Um lugar no telemóvel */
  function slot(kind: Kind, render: (c: StudioCard) => ReactNode) {
    const anchor = SLOTS[page][kind];
    const { list, live, shown } = inSlot(anchor);
    const state = dragging ? (dragging === kind ? "ok" : "no") : "";
    const selected = shown && draft && SLOTS[draft.page][draft.kind] === anchor;
    const box: CSSProperties = {
      border: state === "ok" ? `2px dashed ${GREEN}` : state === "no" ? "2px dashed #C8553D" : shown ? `2px solid ${selected ? GREEN : "transparent"}` : "1.5px dashed #CFCFCF",
      background: state === "ok" ? "#F1F6F2" : state === "no" ? "#F8E4DF" : "transparent",
      borderRadius: 6,
      transition: "background .15s, border-color .15s",
      position: "relative",
      cursor: shown ? "pointer" : "default",
    };
    return (
      <div>
        <div
          style={box}
          onDragOver={(e) => {
            if (dragging === kind) {
              e.preventDefault();
              if (msg) setMsg(null);
            } else if (dragging && msg !== "Essa peça não pode ir aqui.") setMsg("Essa peça não pode ir aqui.");
          }}
          onDrop={(e) => onDrop(kind, e)}
          onClick={() => shown && shown.id !== "new" && open(cards.find((c) => c.id === shown.id) ?? shown)}
        >
          {shown ? (
            <div style={{ opacity: shown.status === "published" ? 1 : 0.6 }}>{render(shown)}</div>
          ) : (
            <div style={{ minHeight: kind === "C" ? 120 : 44, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: state === "no" ? "#9A3B27" : state === "ok" ? "#263B2D" : "#8A8A8A", padding: 6, textAlign: "center" }}>
              {SLOT_LABEL[kind]}
            </div>
          )}
          {shown && shown.status !== "published" && (
            <span style={{ position: "absolute", top: 4, right: 4, background: "#FDF1DC", color: "#8A5A00", fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4 }}>Rascunho</span>
          )}
        </div>
        {list.length > 1 && (
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 4 }}>
            {list.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => (c.id === "new" ? undefined : open(cards.find((x) => x.id === c.id) ?? c))}
                style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, border: `1px solid ${LINE}`, background: c.id === (draft?.id ?? "new") ? "#E2EDE5" : "#fff", color: INK, cursor: "pointer" }}
              >
                {c.title || "Sem título"}
                {c.status !== "published" ? " (rascunho)" : live.some((l) => l.id === c.id) ? "" : " (noutra zona ou dia)"}
              </button>
            ))}
            {kind === "C" && live.length > 1 && <span style={{ fontSize: 10, color: MUTED, alignSelf: "center" }}>{live.length} a rodar</span>}
          </div>
        )}
      </div>
    );
  }

  const adC = (c: StudioCard) => {
    const p = c.partner_id ? partnerById.get(c.partner_id) : undefined;
    return page === "explorar" ? (
      <SquareCard title={c.title || p?.name || ""} meta={c.body} image={c.image_url || p?.image} sponsored />
    ) : (
      <WideCard title={c.title || p?.name || ""} meta={c.body || p?.city} image={c.image_url || p?.image} sponsored />
    );
  };

  const greeting = (() => {
    const h = new Date().getHours();
    return h < 12 ? "Bom dia" : h < 20 ? "Boa tarde" : "Boa noite";
  })();
  const forYou = events.filter((e) => e.day > onDay);
  const todays = events.filter((e) => e.day <= onDay);
  const shownPartners = partners.filter((p) => !zone || fitsZone([p.city ?? ""], zone) || !p.city);

  const phone = (
    <div className="phone-font" style={{ width: 406, background: "#fff", borderRadius: 40, border: `8px solid ${INK}`, padding: "18px 0 24px", overflow: "hidden", color: INK }}>
      <style>{`@font-face{font-family:"Louis George Cafe";src:url(/fonts/LouisGeorgeCafe-Regular.ttf) format("truetype");font-weight:400 600}@font-face{font-family:"Louis George Cafe";src:url(/fonts/LouisGeorgeCafe-Bold.ttf) format("truetype");font-weight:700 900}.phone-font,.phone-font *{font-family:"Louis George Cafe",system-ui,sans-serif}`}</style>
      <div style={{ padding: "0 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 14, fontWeight: 700 }}>
          <span>⌖ {zone || "Todas as zonas"}</span>
          {page === "parceiros" && <span>♡</span>}
        </div>
        {page === "explorar" ? (
          <>
            <div style={{ fontSize: 20, fontWeight: 700, margin: "8px 0 12px" }}>{greeting}, Ana</div>
            <div style={{ background: "#F2F2F2", borderRadius: 6, height: 40, display: "flex", alignItems: "center", padding: "0 12px", fontSize: 13, color: MUTED }}>Procurar eventos</div>
            <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
              {["Por tipo ▾", "Por data ▾", "Grátis"].map((f) => (
                <span key={f} style={{ border: `1.5px solid ${INK}`, borderRadius: 6, fontSize: 11, fontWeight: 700, padding: "6px 10px" }}>{f}</span>
              ))}
            </div>
          </>
        ) : (
          <>
            <div style={{ display: "flex", gap: 18, borderBottom: `1px solid ${LINE}`, margin: "12px 0", fontSize: 13, fontWeight: 700 }}>
              <span style={{ color: GREEN, borderBottom: `2.5px solid ${GREEN}`, paddingBottom: 6 }}>Empresas</span>
              <span style={{ color: MUTED }}>Lojas</span>
            </div>
            <div style={{ background: "#F2F2F2", borderRadius: 6, height: 40, display: "flex", alignItems: "center", padding: "0 12px", fontSize: 13, color: MUTED }}>Procurar parceiros</div>
            <div style={{ display: "flex", gap: 18, borderBottom: `1px solid ${LINE}`, marginTop: 12, fontSize: 13, fontWeight: 700 }}>
              <span style={{ color: GREEN, borderBottom: `2.5px solid ${GREEN}`, paddingBottom: 6 }}>Todos</span>
              <span style={{ color: MUTED }}>Restaurantes</span>
              <span style={{ color: MUTED }}>Espaços</span>
            </div>
          </>
        )}
        <div style={{ marginTop: 14 }}>
          {slot("A", (c) => <CardA c={c} />)}
        </div>
      </div>

      {page === "explorar" ? (
        <>
          <div style={{ padding: "0 20px" }}>
            <BigTitle size={30}>Para ti</BigTitle>
          </div>
          <div style={{ display: "flex", gap: 10, padding: "0 20px", overflow: "hidden", alignItems: "flex-start" }}>
            {forYou.slice(0, 2).map((e) => (
              <SquareCard key={e.id} title={e.title} meta={`${shortDay(e.day)}${e.place ? `, ${e.place}` : ""}`} image={e.image} />
            ))}
            <div style={{ width: 154, flex: "0 0 154px" }}>
              {slot("C", adC)}
            </div>
            {forYou.slice(2, 4).map((e) => (
              <SquareCard key={e.id} title={e.title} image={e.image} />
            ))}
          </div>
          <div style={{ padding: "16px 20px 0" }}>
            {slot("B", (c) => <CardB c={c} partner={c.partner_id ? partnerById.get(c.partner_id) : undefined} />)}
          </div>
          <div style={{ padding: "0 20px" }}>
            <BigTitle size={30}>Hoje</BigTitle>
            {(todays.length ? todays : events).slice(0, 3).map((e) => (
              <div key={e.id} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: `1px solid ${LINE}` }}>
                <Img src={e.image} style={{ width: 52, height: 52, flex: "0 0 52px" }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{e.title}</div>
                  <div style={{ fontSize: 11, color: MUTED }}>{shortDay(e.day)}{e.place ? `, ${e.place}` : ""}</div>
                </div>
              </div>
            ))}
            {events.length === 0 && <div style={{ fontSize: 12, color: MUTED }}>Sem eventos para mostrar.</div>}
          </div>
        </>
      ) : (
        <>
          <div style={{ padding: "0 20px" }}>
            <BigTitle>Em destaque</BigTitle>
          </div>
          <div style={{ display: "flex", gap: 10, padding: "0 20px", overflow: "hidden", alignItems: "flex-start" }}>
            {shownPartners.slice(0, 2).map((p) => (
              <WideCard key={p.id} title={p.name} meta={p.city} image={p.image} />
            ))}
            <div style={{ width: 312, flex: "0 0 312px" }}>
              {slot("C", adC)}
            </div>
          </div>
          <div style={{ padding: "16px 20px 0" }}>
            {slot("B", (c) => <CardB c={c} partner={c.partner_id ? partnerById.get(c.partner_id) : undefined} />)}
          </div>
          <div style={{ padding: "0 20px" }}>
            <BigTitle>Mais bem avaliados</BigTitle>
          </div>
          <div style={{ display: "flex", gap: 10, padding: "0 20px", overflow: "hidden" }}>
            {shownPartners.slice(2, 4).map((p) => (
              <WideCard key={p.id} title={p.name} meta={p.city} image={p.image} />
            ))}
          </div>
        </>
      )}
    </div>
  );

  const st = draft?.id ? stats[draft.id] : undefined;
  const sel = (label: string, child: ReactNode, hint?: string) => (
    <label className="field">
      <span className="field-label">{label}</span>
      {child}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );

  const editor = draft ? (
    <div className="stack">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <strong>
          {draft.kind === "A" ? "Caixa verde (A)" : draft.kind === "B" ? "Foto grande (B)" : "Cartão (C)"}
          {draft.id ? "" : ", nova"}
        </strong>
        <span className={draft.status === "published" ? "badge badge-success" : "badge"}>{draft.status === "published" ? "Publicado" : "Rascunho"}</span>
      </div>
      {st && (
        <p className="field-hint" style={{ margin: 0 }}>
          {st.views} vistas, {st.taps} toques{st.views > 0 ? ` (${Math.round((st.taps / st.views) * 1000) / 10} %)` : ""}
        </p>
      )}
      {draft.kind === "A" && sel("Rótulo (até 24)", <input className="input" maxLength={24} value={draft.kicker ?? ""} onChange={(e) => set("kicker", e.target.value)} />)}
      {sel(
        "Título (até 40)",
        <input className="input" maxLength={40} value={draft.title} onChange={(e) => set("title", e.target.value)} placeholder={draft.kind === "A" ? "Vais sair este fim de semana?" : "Quinta do Freixo"} />,
      )}
      {draft.kind !== "A" && sel("Frase (até 80)", <input className="input" maxLength={80} value={draft.body ?? ""} onChange={(e) => set("body", e.target.value)} />)}
      {draft.kind !== "C" && sel("Botão (até 22)", <input className="input" maxLength={22} value={draft.ctaLabel ?? ""} onChange={(e) => set("ctaLabel", e.target.value)} />)}
      {draft.kind === "A" && (
        <>
          {sel(
            "O botão leva a",
            <select className="select" value={ROUTES.some((r) => r.v === draft.ctaRoute) ? draft.ctaRoute : "outra"} onChange={(e) => set("ctaRoute", e.target.value === "outra" ? "/" : e.target.value)}>
              {ROUTES.map((r) => (
                <option key={r.v} value={r.v}>{r.l}</option>
              ))}
              <option value="outra">Outra página da app</option>
            </select>,
          )}
          {!ROUTES.some((r) => r.v === draft.ctaRoute) &&
            sel("Página", <input className="input" value={draft.ctaRoute ?? ""} onChange={(e) => set("ctaRoute", e.target.value)} placeholder="/parceiro/…" />)}
          {sel(
            "Mascote",
            <select className="select" value={draft.mascot ?? "feliz"} onChange={(e) => set("mascot", e.target.value)}>
              {MASCOTS.map((m) => (
                <option key={m.v} value={m.v}>{m.l}</option>
              ))}
            </select>,
            "Aqui o telemóvel mostra sempre a cara feliz; na app aparece a escolhida.",
          )}
        </>
      )}
      {draft.kind !== "A" && (
        <>
          {sel(
            `Parceiro${draft.kind === "C" && draft.page === "parceiros" ? "" : ""}`,
            <select
              className="select"
              value={draft.partnerId ?? ""}
              onChange={(e) => {
                const p = partnerById.get(e.target.value);
                setDraft((d) => (d ? { ...d, partnerId: e.target.value, title: d.title || p?.name || "" } : d));
              }}
            >
              <option value="">Escolhe o parceiro</option>
              {partners.map((p) => (
                <option key={p.id} value={p.id}>{p.name}{p.city ? `, ${p.city}` : ""}</option>
              ))}
            </select>,
            "Tocar no anúncio abre a página dele.",
          )}
          <div className="field">
            <span className="field-label">Foto</span>
            <div className="row">
              <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => fileRef.current?.click()}>
                {busy ? "A enviar…" : draft.imageUrl ? "Trocar foto" : "Escolher foto"}
              </button>
              {draft.imageUrl && <button type="button" className="btn btn-ghost" onClick={() => set("imageUrl", "")}>Tirar</button>}
            </div>
            <span className="field-hint">
              Cortada ao centro para {SIZE[draft.kind].w} × {SIZE[draft.kind].h}.{draft.partnerId && !draft.imageUrl ? " Sem foto, usa a do parceiro." : ""}
            </span>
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
        </>
      )}
      {sel(
        "Zonas",
        <input
          className="input"
          value={draft.zones.join(", ")}
          onChange={(e) =>
            set(
              "zones",
              e.target.value.split(",").map((z) => z.trim()),
            )
          }
          placeholder="Vazio = todo o país"
        />,
        "Separadas por vírgulas, p.ex. Lisboa, Porto.",
      )}
      <div className="grid grid-2">
        {sel("Começa", <input className="input" type="date" value={draft.starts ?? ""} onChange={(e) => set("starts", e.target.value)} />)}
        {sel("Acaba", <input className="input" type="date" value={draft.ends ?? ""} onChange={(e) => set("ends", e.target.value)} />)}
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
  ) : (
    <p className="field-hint" style={{ margin: 0 }}>
      Arrasta uma peça para um lugar verde no telemóvel, ou toca num cartão que já lá está para o editar.
    </p>
  );

  return (
    <div className="stack">
      <div className="row" style={{ gap: 10, alignItems: "flex-end" }}>
        <div className="row" style={{ gap: 6 }}>
          {(["explorar", "parceiros"] as Page[]).map((p) => (
            <button key={p} type="button" className={page === p ? "btn btn-primary" : "btn btn-secondary"} onClick={() => setPage(p)}>
              {p === "explorar" ? "Explorar" : "Parceiros"}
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

      <div style={{ display: "grid", gridTemplateColumns: "minmax(180px, 220px) auto minmax(260px, 1fr)", gap: 20, alignItems: "start" }} className="creator-grid">
        <div className="card">
          <div className="card-body stack-sm">
            <span className="field-label">Peças (arrasta)</span>
            {PIECES.map((p) => (
              <div
                key={p.kind}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", p.kind);
                  e.dataTransfer.effectAllowed = "copy";
                  setDragging(p.kind);
                  setMsg(null);
                }}
                onDragEnd={() => setDragging(null)}
                style={{ border: `1px solid ${LINE}`, borderRadius: 8, padding: 10, cursor: "grab", display: "flex", gap: 10, alignItems: "center", background: "var(--surface, #fff)" }}
              >
                <span
                  style={{
                    width: 28,
                    height: p.kind === "B" ? 18 : 28,
                    background: p.kind === "A" ? GREEN : p.kind === "B" ? "#3A3A3A" : "#9A9A9A",
                    borderRadius: p.kind === "A" ? 4 : 0,
                    flex: "0 0 28px",
                  }}
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                  <div className="field-hint">{p.hint}</div>
                </div>
              </div>
            ))}
            <p className="field-hint" style={{ margin: "6px 0 0" }}>
              Ao arrastar, os lugares ficam verdes onde a peça pode ir e vermelhos onde não pode. A publicidade leva sempre «Patrocinado»; o B aparece no máximo 3 vezes por dia a cada pessoa.
            </p>
            {msg && <p className="field-hint" style={{ color: msg.includes("não") ? "var(--danger, #C8553D)" : undefined }}>{msg}</p>}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>{phone}</div>
        <div className="card">
          <div className="card-body">{editor}</div>
        </div>
      </div>

      <div className="card card-flush">
        <div className="card-head">
          <h2 className="card-title">Todos os cartões</h2>
        </div>
        {cards.length === 0 ? (
          <p className="field-hint" style={{ padding: 16 }}>Ainda nenhum. Arrasta uma peça para o telemóvel.</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Cartão</th>
                  <th>Lugar</th>
                  <th>Zonas</th>
                  <th>Datas</th>
                  <th style={{ textAlign: "right" }}>Vistas</th>
                  <th style={{ textAlign: "right" }}>Toques</th>
                </tr>
              </thead>
              <tbody>
                {cards.map((c) => {
                  const k = KIND_OF[c.anchor];
                  const s = stats[c.id] ?? { views: 0, taps: 0 };
                  return (
                    <tr key={c.id} onClick={() => open(c)} style={{ cursor: "pointer", background: draft?.id === c.id ? "var(--accent-soft, #F1F6F2)" : undefined }}>
                      <td>
                        <span className="cell-main">{c.title}</span>{" "}
                        <span className={c.status === "published" ? "badge badge-success" : "badge"}>{c.status === "published" ? "Publicado" : "Rascunho"}</span>
                      </td>
                      <td>
                        {k}, {c.anchor.startsWith("parceiros") ? "Parceiros" : "Explorar"}
                      </td>
                      <td>{c.zones.length ? c.zones.join(", ") : "Todo o país"}</td>
                      <td>{c.starts_at || c.ends_at ? `${day(c.starts_at) || "Já"} a ${day(c.ends_at) || "sem fim"}` : "Sem datas"}</td>
                      <td style={{ textAlign: "right" }}>{s.views}</td>
                      <td style={{ textAlign: "right" }}>{s.taps}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
