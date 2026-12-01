import type { ReactNode } from 'react';

export type AdminCard = {
  title: string;
  body: string;
  meta?: string;
};

export type AdminTable = {
  columns: string[];
  rows: string[][];
};

export function AdminPage({
  eyebrow,
  title,
  intro,
  highlights,
  cards,
  table,
  footer,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  highlights?: ReactNode;
  cards: AdminCard[];
  table?: AdminTable;
  footer?: ReactNode;
}) {
  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(8,47,73,0.75),rgba(2,6,23,0.95))] p-8 shadow-2xl shadow-cyan-950/15">
        <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">{title}</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">{intro}</p>
        {highlights ? <div className="mt-6">{highlights}</div> : null}
      </section>

      <section className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <article key={card.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold text-white">{card.title}</h3>
              {card.meta ? <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{card.meta}</span> : null}
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">{card.body}</p>
          </article>
        ))}
      </section>

      {table ? (
        <section className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04]">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-300">
              <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.22em] text-slate-400">
                <tr>
                  {table.columns.map((column) => (
                    <th key={column} className="px-5 py-4 font-medium">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, index) => (
                  <tr key={`${row[0]}-${index}`} className="border-t border-white/8">
                    {row.map((cell, cellIndex) => (
                      <td key={`${cell}-${cellIndex}`} className="px-5 py-4 align-top leading-6">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {footer ? <section>{footer}</section> : null}
    </div>
  );
}
