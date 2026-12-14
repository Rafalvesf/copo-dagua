"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { PERIODS, type PeriodKey } from "@/lib/period";

// Hoje / 7 dias / 30 dias / 90 dias / Ano (pedido 2026-12-14): muda o `?p=`
// e mantém os outros filtros da página.
export function PeriodPicker({ current }: { current: PeriodKey }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const href = (p: PeriodKey) => {
    const q = new URLSearchParams(params.toString());
    q.set("p", p);
    return `${pathname}?${q.toString()}`;
  };
  return (
    <nav className="period" aria-label="Período">
      {PERIODS.map((x) => (
        <Link key={x.value} href={href(x.value)} scroll={false} aria-current={x.value === current ? "page" : undefined}>
          {x.label}
        </Link>
      ))}
    </nav>
  );
}
