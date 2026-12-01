'use client';

import { useMemo, useState } from 'react';

export type ExplorerRecord = {
  id: string;
  title: string;
  eyebrow?: string;
  meta?: string;
  summary: string;
  details: Array<{ label: string; value: string }>;
};

export function RecordExplorer({ title, description, records }: { title: string; description: string; records: ExplorerRecord[] }) {
  const [selectedId, setSelectedId] = useState(records[0]?.id ?? '');
  const selected = useMemo(() => records.find((record) => record.id === selectedId) ?? records[0], [records, selectedId]);

  if (!selected) return null;

  return (
    <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">{title}</p>
        <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
        <div className="mt-5 space-y-3">
          {records.map((record) => (
            <button
              key={record.id}
              onClick={() => setSelectedId(record.id)}
              className={`w-full rounded-2xl border px-4 py-4 text-left transition ${selected.id === record.id ? 'border-cyan-400/30 bg-cyan-400/10 text-white' : 'border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/20 hover:text-white'}`}
            >
              {record.eyebrow ? <p className="text-[11px] uppercase tracking-[0.22em] text-cyan-300">{record.eyebrow}</p> : null}
              <div className="mt-1 flex items-start justify-between gap-3">
                <span className="font-medium">{record.title}</span>
                {record.meta ? <span className="text-xs text-slate-400">{record.meta}</span> : null}
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-400">{record.summary}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
        {selected.eyebrow ? <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">{selected.eyebrow}</p> : null}
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h3 className="text-2xl font-semibold text-white">{selected.title}</h3>
          {selected.meta ? <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{selected.meta}</span> : null}
        </div>
        <p className="mt-4 text-sm leading-7 text-slate-300">{selected.summary}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {selected.details.map((detail) => (
            <div key={`${selected.id}-${detail.label}`} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{detail.label}</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">{detail.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
