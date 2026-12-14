"use client";

import { useEffect, useRef, useState } from "react";
import type { StatFormat, StatMetric } from "@/lib/period";

// Cartões a deslizar + um gráfico (pedido do Rafael, 2026-12-14, mockup
// «Admin com tempo e gráficos»): 4 cartões à vista no computador, 1 e meio
// no telemóvel; tocar num cartão (ou numa pílula do gráfico) põe esse número
// no gráfico — barras deste período, linha do período anterior.

const eur0 = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const int = new Intl.NumberFormat("pt-PT");

export function fmtStat(v: number, f: StatFormat): string {
  if (f === "eur") return eur0.format(v);
  if (f === "pct") return `${(v * 100).toLocaleString("pt-PT", { maximumFractionDigits: 1 })} %`;
  if (f === "rating") return v ? v.toLocaleString("pt-PT", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : "–";
  return int.format(Math.round(v));
}

function delta(m: StatMetric, compare: string): { text: string; tone: "up" | "down" | "flat" } {
  if (m.note) return { text: m.note, tone: "flat" };
  if (!m.prev) return { text: m.value ? `Novo ${compare.replace(/^que /, "face a ")}` : "Sem movimento", tone: "flat" };
  const pct = ((m.value - m.prev) / Math.abs(m.prev)) * 100;
  if (Math.abs(pct) < 0.5) return { text: `Igual ${compare.replace(/^que /, "a ")}`, tone: "flat" };
  const good = pct > 0 !== Boolean(m.invert);
  return { text: `${pct > 0 ? "+" : "−"}${Math.abs(pct).toLocaleString("pt-PT", { maximumFractionDigits: 0 })} % ${compare}`, tone: good ? "up" : "down" };
}

function Spark({ data, tone }: { data: number[]; tone: string }) {
  const max = Math.max(...data, 0);
  const min = Math.min(...data, 0);
  const n = data.length;
  if (n < 2) return null;
  const pts = data.map((v, i) => `${(i / (n - 1)) * 100},${30 - ((v - min) / (max - min || 1)) * 26 - 2}`).join(" ");
  return (
    <svg className="stat-spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden>
      <polyline points={pts} fill="none" stroke={tone} strokeWidth={2} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}

export function StatsPanel({
  metrics,
  labels,
  tips,
  prevTips,
  compare,
  title,
  chart = true,
}: {
  metrics: StatMetric[];
  labels: string[];
  tips: string[];
  prevTips: string[];
  compare: string;
  title: string;
  chart?: boolean;
}) {
  const [sel, setSel] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const row = useRef<HTMLDivElement>(null);
  const m = metrics[Math.min(sel, metrics.length - 1)];

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const measure = () => {
      setPages(Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05)));
      setPage(Math.round(el.scrollLeft / el.clientWidth));
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [metrics.length]);

  const go = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth, behavior: "smooth" });

  const max = Math.max(...m.series, ...m.prevSeries, 0) || 1;
  const n = m.series.length;
  const every = Math.max(1, Math.ceil(n / 8));
  const linePts = m.prevSeries.map((v, i) => `${((i + 0.5) / n) * 100},${100 - (v / max) * 100}`).join(" ");

  return (
    <div className="stats">
      <div className="stats-swipe">
        <div className="stats-row" ref={row}>
          {metrics.map((x, i) => {
            const d = delta(x, compare);
            const tone = d.tone === "down" ? "var(--stat-down)" : "var(--accent)";
            return (
              <button key={x.key} type="button" className="stat-card" aria-pressed={i === sel} onClick={() => setSel(i)}>
                <span className="stat-k">{x.label}</span>
                <span className="stat-v">{fmtStat(x.value, x.format)}</span>
                <span className={`stat-d stat-d-${d.tone}`}>{d.text}</span>
                <Spark data={x.series} tone={tone} />
              </button>
            );
          })}
        </div>
        {page > 0 && (
          <button type="button" className="stats-arrow stats-arrow-l" aria-label="Anteriores" onClick={() => go(-1)}>
            ‹
          </button>
        )}
        {page < pages - 1 && (
          <button type="button" className="stats-arrow stats-arrow-r" aria-label="Seguintes" onClick={() => go(1)}>
            ›
          </button>
        )}
        {pages > 1 && (
          <div className="stats-dots" aria-hidden>
            {Array.from({ length: pages }, (_, i) => (
              <i key={i} data-on={i === page} />
            ))}
          </div>
        )}
      </div>

      {chart && (
        <section className="card stats-chart">
          <div className="card-head">
            <div>
              <h2 className="card-title">{m.label}</h2>
              <p className="card-sub">{title.charAt(0).toUpperCase() + title.slice(1)}. A linha é o período anterior.</p>
            </div>
            <div className="stats-tabs">
              {metrics.slice(0, 4).map((x, i) => (
                <button key={x.key} type="button" aria-pressed={i === sel} onClick={() => setSel(i)}>
                  {x.label}
                </button>
              ))}
            </div>
          </div>
          <div className="stats-plot" onMouseLeave={() => setHover(null)}>
            <div className="stats-grid" aria-hidden>
              <i />
              <i />
              <i />
            </div>
            <div className="stats-bars">
              {m.series.map((v, i) => (
                <div key={i} className="stats-col" onMouseEnter={() => setHover(i)} data-hover={hover === i}>
                  <span style={{ height: `${(v / max) * 100}%` }} />
                </div>
              ))}
            </div>
            <svg className="stats-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              <polyline points={linePts} fill="none" stroke="var(--accent)" strokeWidth={2.5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            </svg>
            {hover !== null && (
              <div className="stats-tip" style={{ left: `${((hover + 0.5) / n) * 100}%` }}>
                <b>{tips[hover]}</b>
                <span>{fmtStat(m.series[hover], m.format)}</span>
                <small>
                  {prevTips[hover]}: {fmtStat(m.prevSeries[hover] ?? 0, m.format)}
                </small>
              </div>
            )}
          </div>
          <div className="stats-labels" aria-hidden>
            {labels.map((l, i) => (
              <span key={i}>{i % every === 0 || i === n - 1 ? l : ""}</span>
            ))}
          </div>
          <div className="stats-legend">
            <span>
              <b style={{ background: "var(--chart-3)" }} />
              Este período
            </span>
            <span>
              <b style={{ background: "var(--accent)" }} />
              Período anterior
            </span>
          </div>
        </section>
      )}
    </div>
  );
}
