import Link from 'next/link';
import { adminModules, metrics, queues } from './data';

export function SuperuserDashboard() {
  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-white/10 bg-slate-950/80 p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">BNM control</p>
            <h1 className="mt-3 text-2xl font-semibold">Superuser</h1>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Founder command center for ads, communities, memberships, and agentic operations.
            </p>
          </div>
          <div className="mt-8 space-y-3">
            {adminModules.map((module) => (
              <div key={module} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                {module}
              </div>
            ))}
          </div>
          <Link href="/" className="mt-8 inline-flex text-sm text-cyan-300 transition hover:text-cyan-200">
            ← Back to public preview
          </Link>
        </aside>

        <main className="p-6 lg:p-8">
          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(8,47,73,0.9),rgba(2,6,23,0.85))] p-8 shadow-2xl shadow-cyan-950/20">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Founder overview</p>
                <h2 className="mt-3 text-4xl font-semibold tracking-tight">Everything important in one clean control layer.</h2>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
                  This first draft backend focuses on a real founder experience: fast visibility,
                  approvals, cross-platform operations, and a clean path to plugging in live data next.
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                Superuser role active
              </div>
            </div>
          </div>

          <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
              <article key={metric.label} className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm text-slate-400">{metric.label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{metric.value}</p>
                <p className="mt-2 text-sm text-cyan-200">{metric.detail}</p>
              </article>
            ))}
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Core modules</p>
                  <h3 className="mt-3 text-2xl font-semibold">Backend priorities for the first build</h3>
                </div>
                <div className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">Phase 1</div>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {adminModules.map((module, index) => (
                  <div key={module} className="rounded-2xl border border-white/8 bg-slate-950/60 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-500">0{index + 1}</p>
                    <p className="mt-2 text-base font-medium text-white">{module}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {queues.map((queue) => (
                <div key={queue.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
                  <h3 className="text-xl font-semibold text-white">{queue.title}</h3>
                  <div className="mt-4 space-y-3">
                    {queue.items.map((item) => (
                      <div key={item} className="rounded-2xl border border-white/8 bg-slate-950/50 px-4 py-3 text-sm text-slate-200">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
