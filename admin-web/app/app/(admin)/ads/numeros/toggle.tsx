"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { setCardStatus } from "../actions";

// Ligar e desligar um anúncio a partir da lista dos números.
export function AdToggle({ id, on }: { id: string; on: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="stack-sm" style={{ alignItems: "flex-end" }}>
      <button
        type="button"
        className={on ? "btn btn-secondary btn-sm" : "btn btn-primary btn-sm"}
        disabled={pending}
        onClick={() =>
          start(async () => {
            const r = await setCardStatus(id, on ? "draft" : "published");
            setError(r.error);
            if (!r.error) router.refresh();
          })
        }
      >
        {on ? "Desativar" : "Ativar"}
      </button>
      {error && <p className="form-error" style={{ maxWidth: 220, textAlign: "right" }}>{error}</p>}
    </div>
  );
}
