import { metric, ranges, type Metric, type Ranges } from "./analytics";

// Período das páginas do admin (pedido do Rafael, 2026-12-14, mockup «Admin
// com tempo e gráficos»): Hoje, 7, 30, 90 dias e Ano, no `?p=` do URL.
export type PeriodKey = "1" | "7" | "30" | "90" | "365";

export const PERIODS: { value: PeriodKey; label: string }[] = [
  { value: "1", label: "Hoje" },
  { value: "7", label: "7 dias" },
  { value: "30", label: "30 dias" },
  { value: "90", label: "90 dias" },
  { value: "365", label: "Ano" },
];

export function readPeriod(p: unknown, fallback: PeriodKey = "30"): PeriodKey {
  return PERIODS.some((x) => x.value === p) ? (p as PeriodKey) : fallback;
}

/** «que ontem», «que os 30 dias antes»… — para a variação dos cartões. */
export function compareLabel(key: PeriodKey): string {
  if (key === "1") return "que ontem";
  if (key === "365") return "que o ano antes";
  return `que os ${key} dias antes`;
}

export function periodTitle(key: PeriodKey): string {
  if (key === "1") return "hoje, por hora";
  if (key === "365") return "nos últimos 12 meses, por mês";
  if (key === "90") return "nos últimos 90 dias, por semana";
  return `nos últimos ${key} dias, por dia`;
}

const DAY = 86400000;
const HOUR = 3600000;

/** Hoje é o dia de hoje (UTC) às horas; o resto usa os baldes do Analytics. */
export function periodRanges(key: PeriodKey, nowMs: number): Ranges {
  if (key !== "1") return ranges(key, nowMs);
  const today = new Date(nowMs);
  today.setUTCHours(0, 0, 0, 0);
  const start = today.getTime();
  const end = start + DAY;
  const buckets = Array.from({ length: 24 }, (_, h) => ({ start: start + h * HOUR, end: start + (h + 1) * HOUR, label: `${h}h` }));
  const prevBuckets = buckets.map((b) => ({ start: b.start - DAY, end: b.end - DAY, label: b.label }));
  return {
    start,
    end,
    prevStart: start - DAY,
    prevEnd: start,
    buckets,
    prevBuckets,
    tips: buckets.map((b) => `Hoje, ${b.label}`),
    prevTips: prevBuckets.map((b) => `Ontem, ${b.label}`),
    label: "Hoje",
    prevLabel: "Ontem",
  };
}

/** `Date.now()` arredondado à hora: o mesmo valor nas duas passagens do RSC. */
export function stableNow(): number {
  const d = new Date();
  d.setUTCMinutes(0, 0, 0);
  return d.getTime();
}

export type StatFormat = "int" | "eur" | "pct" | "rating";

export type StatMetric = Metric & {
  key: string;
  label: string;
  format: StatFormat;
  /** Subir é mau (canceladas, denúncias…): a variação fica vermelha. */
  invert?: boolean;
  /** Linha por baixo do número, em vez da variação. */
  note?: string;
};

export function stat<T>(
  key: string,
  label: string,
  rows: T[],
  date: (r: T) => string | null | undefined,
  r: Ranges,
  opts: { format?: StatFormat; value?: (r: T) => number; invert?: boolean; note?: string } = {},
): StatMetric {
  return { key, label, format: opts.format ?? "int", invert: opts.invert, note: opts.note, ...metric(rows, date, r, opts.value) };
}

/** Os dados que o StatsPanel (cliente) precisa, sem funções. */
export function panelProps(key: PeriodKey, r: Ranges, metrics: StatMetric[]) {
  return {
    metrics,
    labels: r.buckets.map((b) => b.label),
    tips: r.tips,
    prevTips: r.prevTips,
    compare: compareLabel(key),
    title: periodTitle(key),
  };
}
