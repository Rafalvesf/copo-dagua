"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import { createCategory, toggleCategory, deleteCategory, toggleShops, setPilotRestaurants, type CategoryActionState } from "./actions";

const initialState: CategoryActionState = { error: null };

export function ToggleSwitch({ categoryId, isActive }: { categoryId: string; isActive: boolean }) {
  const [isPending, startTransition] = useTransition();
  return (
    <button
      type="button"
      role="switch"
      className="switch"
      aria-checked={isActive}
      aria-label={isActive ? "Desativar categoria" : "Ativar categoria"}
      disabled={isPending}
      onClick={() => startTransition(() => toggleCategory(categoryId, isActive))}
    />
  );
}

// Sempre visível por cima da tabela: nome + slug opcional.
export function NewCategoryForm({ onDone }: { onDone?: () => void } = {}) {
  const [state, formAction, isPending] = useActionState(createCategory, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await formAction(formData);
        formRef.current?.reset();
        onDone?.();
      }}
      className="row"
      style={{ alignItems: "flex-end", gap: 10 }}
    >
      <label className="field" style={{ flex: "2 1 200px" }}>
        <span className="field-label">Nome</span>
        <input name="label_pt" required className="input" placeholder="ex.: Fotografia" />
      </label>
      <label className="field" style={{ flex: "1 1 160px" }}>
        <span className="field-label">Slug (opcional)</span>
        <input name="slug" className="input" placeholder="fotografia" />
      </label>
      <button type="submit" disabled={isPending} className="btn btn-primary" style={{ height: 38 }}>
        {isPending ? "A criar…" : "Adicionar categoria"}
      </button>
      {state.error && <p className="form-error" style={{ flexBasis: "100%" }}>{state.error}</p>}
    </form>
  );
}

export function DeleteCategoryButton({
  categoryId,
  categoryLabel,
  partnerCount,
}: {
  categoryId: string;
  categoryLabel: string;
  partnerCount: number;
}) {
  const [isPending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (partnerCount > 0) {
    return (
      <button type="button" disabled className="btn btn-ghost btn-sm" title="Só dá para eliminar categorias sem parceiros.">
        Eliminar
      </button>
    );
  }

  if (!confirming) {
    return (
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirming(true)}>
        Eliminar
      </button>
    );
  }

  return (
    <span className="row" style={{ justifyContent: "flex-end", gap: 6 }}>
      <span className="field-hint">Eliminar “{categoryLabel}”?</span>
      <button
        type="button"
        className="btn btn-danger btn-sm"
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            const result = await deleteCategory(categoryId);
            setError(result.error);
            if (!result.error) setConfirming(false);
          })
        }
      >
        {isPending ? "A eliminar…" : "Sim, eliminar"}
      </button>
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirming(false)}>
        Não
      </button>
      {error && <span className="form-error">{error}</span>}
    </span>
  );
}

export function ShopsSwitch({ isOn }: { isOn: boolean }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  return (
    <span className="row" style={{ flexWrap: "nowrap", gap: 8 }}>
      <button
        type="button"
        role="switch"
        className="switch"
        aria-checked={isOn}
        aria-label={isOn ? "Desligar as Lojas" : "Ligar as Lojas"}
        disabled={isPending}
        onClick={() => startTransition(async () => setError((await toggleShops(isOn)).error))}
      />
      <span className="muted" style={{ fontSize: 13 }}>{isOn ? "Sim" : "Não"}</span>
      {error && <span className="form-error">{error}</span>}
    </span>
  );
}

// «Só restaurantes / Tudo ligado» (mockup «Admin arrumado», 2026-12-14).
export function PilotSegment({ pilotOn }: { pilotOn: boolean }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const run = (on: boolean) => startTransition(async () => setError((await setPilotRestaurants(on)).error));
  return (
    <span className="row" style={{ gap: 8, justifyContent: "flex-end" }}>
      <span className="seg" role="group" aria-label="Piloto">
        <button type="button" aria-pressed={pilotOn} disabled={isPending} onClick={() => !pilotOn && run(true)}>
          Só restaurantes
        </button>
        <button type="button" aria-pressed={!pilotOn} disabled={isPending} onClick={() => pilotOn && run(false)}>
          Tudo ligado
        </button>
      </span>
      {error && <span className="form-error" style={{ flexBasis: "100%", textAlign: "right" }}>{error}</span>}
    </span>
  );
}

// «+ Nova categoria» abre um popup com o nome e o slug.
export function NewCategoryButton() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => ref.current?.showModal()}>
        + Nova categoria
      </button>
      <dialog ref={ref} className="admin-dialog" onClick={(e) => e.target === ref.current && ref.current?.close()}>
        <div className="card-head" style={{ padding: 0, marginBottom: 14 }}>
          <div>
            <h2 className="card-title">Nova categoria</h2>
            <p className="card-sub">Aparece na app quando estiver ligada.</p>
          </div>
        </div>
        <NewCategoryForm onDone={() => ref.current?.close()} />
      </dialog>
    </>
  );
}

// ⋯ de cada linha: por agora só «Eliminar» (só sem parceiros).
export function RowMenu(props: { categoryId: string; categoryLabel: string; partnerCount: number }) {
  return (
    <details className="row-menu">
      <summary aria-label="Mais opções">⋯</summary>
      <div className="row-menu-pop">
        <DeleteCategoryButton {...props} />
      </div>
    </details>
  );
}
