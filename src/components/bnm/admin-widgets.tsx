import type { DashboardMetric } from '@/lib/bnm/types';

export function MetricGrid({ items }: { items: DashboardMetric[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
          <p className="text-sm text-slate-400">{item.label}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
          <p className="mt-2 text-sm text-cyan-200">{item.change}</p>
          <p className="mt-1 text-xs text-slate-400">{item.note}</p>
        </div>
      ))}
    </div>
  );
}

export function InfoStrip({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <div key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">
          {item}
        </div>
      ))}
    </div>
  );
}
