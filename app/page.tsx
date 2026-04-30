import { KpiCard } from "@/components/KpiCard";
import { RevenueChart } from "@/components/RevenueChart";

const kpis = [
  { label: "Total Users", value: "24,318", delta: "8.4%", trend: "up" as const },
  { label: "MRR", value: "$184,250", delta: "3.1%", trend: "up" as const },
  { label: "Active Loans", value: "1,427", delta: "1.2%", trend: "down" as const },
  { label: "Default Rate", value: "2.34%", delta: "0.18 pp", trend: "down" as const },
];

const revenue = [
  { month: "Nov", revenue: 142000 },
  { month: "Dec", revenue: 151500 },
  { month: "Jan", revenue: 158200 },
  { month: "Feb", revenue: 166400 },
  { month: "Mar", revenue: 172900 },
  { month: "Apr", revenue: 184250 },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <header className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Snapshot of platform performance for the last 6 months.
          </p>
        </div>
        <div className="hidden items-center gap-2 rounded-lg border border-border-subtle bg-bg-panel px-3 py-1.5 text-xs text-slate-400 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Live · mock data
        </div>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </section>

      <section className="mt-6 rounded-xl border border-border-subtle bg-bg-panel p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-100">
              Monthly Revenue
            </h2>
            <p className="text-xs text-slate-400">Last 6 months</p>
          </div>
          <span className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent-soft">
            USD
          </span>
        </div>
        <RevenueChart data={revenue} />
      </section>
    </main>
  );
}
