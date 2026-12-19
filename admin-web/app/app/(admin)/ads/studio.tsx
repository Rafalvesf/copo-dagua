"use client";

import { useEffect, useMemo, useRef, useState, useTransition, type DragEvent, type ReactNode } from "react";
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
type Partner = { id: string; name: string; image: string | null; city: string | null };
type Page = "explorar" | "parceiros";
type Draft = CardInput & { status: string };

const GREEN = "#4C7758";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://rafalvesf.github.io/copo-dagua/";
const PHONE_W = 390;
const PHONE_H = 844;
const INK = "#171713";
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

/* ---------- O estúdio ---------- */

export function Studio({
  cards,
  partners,
  stats,
  today,
  ready,
}: {
  cards: StudioCard[];
  partners: Partner[];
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

  /* A app verdadeira no telemóvel (iframe com ?criador=1). */
  const frame = useRef<HTMLIFrameElement>(null);
  const [slots, setSlots] = useState<{ anchor: string; x: number; y: number; w: number; h: number }[]>([]);
  const [appReady, setAppReady] = useState(false);
  const appOrigin = useMemo(() => new URL(APP_URL).origin, []);
  const [src] = useState(() => `${APP_URL}?criador=1#${page === "explorar" ? "/eventos" : "/partners"}`);

  // O que a app deve mostrar em cada lugar, com a zona e o dia escolhidos.
  const toSend = useMemo(() => {
    const rows: Record<string, unknown>[] = [];
    for (const p of ["explorar", "parceiros"] as Page[]) {
      for (const kind of ["A", "B", "C"] as Kind[]) {
        const { shown } = inSlot(SLOTS[p][kind]);
        if (!shown) continue;
        if (shown.status !== "published" && !(draft && SLOTS[draft.page][draft.kind] === shown.anchor)) continue;
        const partner = shown.partner_id ? partnerById.get(shown.partner_id) : undefined;
        rows.push({
          id: shown.id === "new" ? "draft" : shown.id,
          anchor: shown.anchor,
          design: kind === "A" ? "hero_green" : kind === "B" ? "photo_banner" : shown.partner_id ? "partner" : "event",
          kicker: shown.kicker,
          title: shown.title || (kind === "A" ? "Escreve o título" : partner?.name ?? "Escreve o título"),
          body: shown.body,
          cta_label: shown.cta_label,
          cta_route: shown.cta_route,
          mascot: shown.mascot,
          image_url: shown.image_url || partner?.image || null,
          partner_id: shown.partner_id,
          sponsored: kind !== "A",
          zones: [],
          audience: [],
          priority: 0,
        });
      }
    }
    return rows;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards, draft, zone, onDay, partnerById]);

  const toSendRef = useRef(toSend);
  const cardsRef = useRef(cards);
  const openRef = useRef(open);
  useEffect(() => {
    toSendRef.current = toSend;
    cardsRef.current = cards;
    openRef.current = open;
  });
  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== appOrigin || !e.data || typeof e.data !== "object") return;
      const m = e.data as { type?: string; slots?: typeof slots; id?: string | null; anchor?: string };
      if (m.type === "ready") setAppReady(true);
      if (m.type === "ready") frame.current?.contentWindow?.postMessage({ type: "cards", cards: toSendRef.current }, appOrigin);
      if (m.type === "slots" && Array.isArray(m.slots)) setSlots(m.slots);
      if (m.type === "select" && m.id && m.id !== "draft") {
        const c = cardsRef.current.find((x) => x.id === m.id);
        if (c) openRef.current(c);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [appOrigin]);

  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: "cards", cards: toSend }, appOrigin);
  }, [toSend, appOrigin, appReady]);
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ type: "go", path: page === "explorar" ? "/eventos" : "/partners" }, appOrigin);
  }, [page, appOrigin, appReady]);

  const kindAt = (anchor: string) => KIND_OF[anchor];
  const pageSlots = slots.filter((r) => KIND_OF[r.anchor] && r.anchor.startsWith(page === "explorar" ? "explorar." : "parceiros."));

  // O telemóvel cabe no ecrã sem descer a página (encolhe o iframe e as
  // zonas de largar juntos).
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.max(0.6, Math.min(1, (window.innerHeight - 170) / (PHONE_H + 20))));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const phone = (
    <div style={{ width: (PHONE_W + 20) * scale, height: (PHONE_H + 20) * scale }}>
    <div style={{ position: "relative", width: PHONE_W + 20, height: PHONE_H + 20, background: INK, borderRadius: 52, padding: 10, transform: `scale(${scale})`, transformOrigin: "top left" }}>
      <div style={{ position: "relative", width: PHONE_W, height: PHONE_H, borderRadius: 42, overflow: "hidden", background: "#fff" }}>
        <iframe
          ref={frame}
          src={src}
          title="A app, ao vivo"
          style={{ width: PHONE_W, height: PHONE_H, border: 0, display: "block" }}
          onLoad={() => frame.current?.contentWindow?.postMessage({ type: "cards", cards: toSendRef.current }, appOrigin)}
        />
        {dragging && (
          <div
            style={{ position: "absolute", inset: 0, background: "rgba(23,23,19,.12)" }}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = "none";
              if (msg !== "Larga num lugar verde.") setMsg("Larga num lugar verde.");
            }}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(null);
            }}
          >
            {pageSlots.map((r) => {
              const ok = kindAt(r.anchor) === dragging;
              return (
                <div
                  key={r.anchor}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    e.dataTransfer.dropEffect = ok ? "copy" : "none";
                    const t = ok ? null : "Essa peça não pode ir aqui.";
                    if (msg !== t) setMsg(t);
                  }}
                  onDrop={(e) => {
                    e.stopPropagation();
                    onDrop(kindAt(r.anchor), e);
                  }}
                  style={{
                    position: "absolute",
                    left: r.x,
                    top: r.y,
                    width: r.w,
                    height: r.h,
                    border: `3px dashed ${ok ? GREEN : "#C8553D"}`,
                    background: ok ? "rgba(76,119,88,.25)" : "rgba(200,85,61,.2)",
                    borderRadius: 6,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 13,
                    textShadow: "0 1px 2px rgba(0,0,0,.6)",
                  }}
                >
                  {ok ? "Larga aqui" : "Aqui não"}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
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

      <div style={{ display: "grid", gridTemplateColumns: "minmax(280px, 1fr) auto minmax(280px, 1fr)", gap: 24, alignItems: "start" }} className="creator-grid">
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
