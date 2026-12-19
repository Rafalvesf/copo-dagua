"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import { createAd, deleteAd, setAdStatus, type AdState } from "./actions";

const initial: AdState = { error: null };

// Tamanho em que a foto aparece na app (× 3 de densidade): o B é uma faixa
// de 180 de altura a toda a largura; o C um quadrado de 150.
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

function AdImage({ format, url, setUrl }: { format: "B" | "C"; url: string; setUrl: (u: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const size = SIZE[format];

  async function upload(file: File) {
    setBusy(true);
    setError(null);
    try {
      const blob = await cropTo(file, size.w, size.h);
      const ext = blob.type === "image/webp" ? "webp" : "jpg";
      const path = `ads/${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${ext}`;
      const supabase = createClient();
      const { error: upErr } = await supabase.storage.from("team-media").upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
      if (upErr) throw upErr;
      setUrl(supabase.storage.from("team-media").getPublicUrl(path).data.publicUrl);
    } catch {
      setError("Não foi possível enviar a foto.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="field">
      <span className="field-label">Foto {format === "B" ? "" : "(opcional com parceiro)"}</span>
      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" style={{ width: "100%", maxWidth: format === "B" ? 400 : 180, aspectRatio: `${size.w} / ${size.h}`, objectFit: "cover", borderRadius: 0 }} />
      )}
      <div className="row">
        <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => input.current?.click()}>
          {busy ? "A enviar…" : url ? "Trocar foto" : "Escolher foto"}
        </button>
        {url && <button type="button" className="btn btn-ghost" onClick={() => setUrl("")}>Tirar</button>}
      </div>
      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) upload(f);
          e.target.value = "";
        }}
      />
      <span className="field-hint">Cortada ao centro para {size.w} × {size.h}.</span>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

export function NewAdForm({ partners, disabled }: { partners: { id: string; name: string }[]; disabled?: boolean }) {
  const [state, formAction, isPending] = useActionState(createAd, initial);
  const [format, setFormat] = useState<"B" | "C">("C");
  const [page, setPage] = useState<"explorar" | "parceiros">("explorar");
  const [url, setUrl] = useState("");
  // Depois de criar, tira a foto (os campos limpam-se sozinhos).
  const [seen, setSeen] = useState(state);
  if (state !== seen) {
    setSeen(state);
    if (state.ok) setUrl("");
  }


  const needsPartner = format === "C" && page === "parceiros";

  return (
    <form action={formAction} className="stack">
      <input type="hidden" name="image_url" value={url} />
      <div className="grid grid-2">
        <label className="field">
          <span className="field-label">Formato</span>
          <select name="format" className="select" value={format} onChange={(e) => setFormat(e.target.value as "B" | "C")}>
            <option value="C">C, cartão no 3.º lugar do carrossel (vários a rodar)</option>
            <option value="B">B, foto a toda a largura (um por página, zona e datas)</option>
          </select>
        </label>
        <label className="field">
          <span className="field-label">Página</span>
          <select name="page" className="select" value={page} onChange={(e) => setPage(e.target.value as "explorar" | "parceiros")}>
            <option value="explorar">{format === "C" ? "Explorar, «Para ti»" : "Explorar, entre «Para ti» e «Hoje»"}</option>
            <option value="parceiros">{format === "C" ? "Parceiros, «Em destaque»" : "Parceiros, por baixo de «Em destaque»"}</option>
          </select>
        </label>
      </div>
      <div className="grid grid-2">
        <label className="field">
          <span className="field-label">Título (até 40)</span>
          <input name="title" required maxLength={40} className="input" placeholder="ex.: Quinta do Freixo" />
        </label>
        <label className="field">
          <span className="field-label">Frase (até 80)</span>
          <input name="body" maxLength={80} className="input" placeholder="ex.: Casamentos à beira-rio, desde 85 € por pessoa" />
        </label>
      </div>
      <div className="grid grid-2">
        <label className="field">
          <span className="field-label">Parceiro {needsPartner ? "" : "(opcional)"}</span>
          <select name="partner_id" className="select" required={needsPartner} defaultValue="">
            <option value="">{needsPartner ? "Escolhe o parceiro" : "Sem parceiro"}</option>
            {partners.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <span className="field-hint">Tocar no anúncio abre a página do parceiro.</span>
        </label>
        {format === "B" ? (
          <label className="field">
            <span className="field-label">Botão (até 22)</span>
            <input name="cta_label" maxLength={22} className="input" placeholder="Ver" />
          </label>
        ) : <div />}
      </div>
      <AdImage format={format} url={url} setUrl={setUrl} />
      <div className="grid grid-3">
        <label className="field">
          <span className="field-label">Zonas</span>
          <input name="zones" className="input" placeholder="Vazio = todo o país; ex.: Lisboa, Porto" />
        </label>
        <label className="field">
          <span className="field-label">Começa</span>
          <input name="starts" type="date" className="input" />
        </label>
        <label className="field">
          <span className="field-label">Acaba</span>
          <input name="ends" type="date" className="input" />
        </label>
      </div>
      <label className="row" style={{ gap: 8 }}>
        <input type="checkbox" name="publish" defaultChecked />
        <span>Publicar já (senão fica em rascunho)</span>
      </label>
      <div className="row">
        <button type="submit" className="btn btn-primary" disabled={isPending || disabled}>
          {isPending ? "A guardar…" : "Criar anúncio"}
        </button>
        {state.ok && <span className="field-hint">Anúncio criado.</span>}
      </div>
      {state.error && <p className="form-error">{state.error}</p>}
    </form>
  );
}

export function AdActions({ id, status }: { id: string; status: string }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);
  const run = (fn: () => Promise<AdState>) =>
    start(async () => {
      const r = await fn();
      setError(r.error);
    });
  return (
    <div className="stack-sm" style={{ alignItems: "flex-end" }}>
      <div className="row" style={{ justifyContent: "flex-end" }}>
        {status === "published" ? (
          <button className="btn btn-secondary btn-sm" disabled={pending} onClick={() => run(() => setAdStatus(id, "draft"))}>Pausar</button>
        ) : (
          <button className="btn btn-primary btn-sm" disabled={pending} onClick={() => run(() => setAdStatus(id, "published"))}>Publicar</button>
        )}
        {confirmDel ? (
          <button className="btn btn-danger btn-sm" disabled={pending} onClick={() => run(() => deleteAd(id))}>Apagar de vez</button>
        ) : (
          <button className="btn btn-ghost btn-sm" disabled={pending} onClick={() => setConfirmDel(true)}>Apagar</button>
        )}
      </div>
      {error && <p className="form-error" style={{ maxWidth: 280, textAlign: "right" }}>{error}</p>}
    </div>
  );
}
