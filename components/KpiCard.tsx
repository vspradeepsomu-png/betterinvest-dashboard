type Trend = "up" | "down" | "flat";

type KpiCardProps = {
  label: string;
  value: string;
  delta: string;
  trend: Trend;
};

const trendStyles: Record<Trend, string> = {
  up: "text-emerald-400 bg-emerald-400/10",
  down: "text-rose-400 bg-rose-400/10",
  flat: "text-slate-300 bg-slate-300/10",
};

const trendGlyph: Record<Trend, string> = {
  up: "▲",
  down: "▼",
  flat: "—",
};

export function KpiCard({ label, value, delta, trend }: KpiCardProps) {
  return (
    <div className="rounded-xl border border-border-subtle bg-bg-panel p-5 shadow-[0_1px_0_rgba(255,255,255,0.02)_inset]">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-400">{label}</span>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${trendStyles[trend]}`}
        >
          {trendGlyph[trend]} {delta}
        </span>
      </div>
      <div className="mt-3 text-3xl font-semibold tracking-tight text-slate-50">
        {value}
      </div>
      <div className="mt-1 text-xs text-slate-500">vs. previous period</div>
    </div>
  );
}
