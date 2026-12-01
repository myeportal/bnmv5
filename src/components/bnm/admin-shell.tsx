'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { adminNav } from './admin-config';
import { SessionBadge } from './access-badges';

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <div className="grid min-h-screen lg:grid-cols-[300px_1fr]">
        <aside className="border-r border-white/10 bg-slate-950/85 p-6">
          <div className="rounded-[1.75rem] border border-cyan-400/15 bg-cyan-400/10 p-5">
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">BNM HQ</p>
            <h1 className="mt-3 text-2xl font-semibold">Founder control center</h1>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Media, AI, education, communities, advertisers, token utility, and workflow operations in one system.
            </p>
          </div>

          <nav className="mt-6 space-y-2">
            {adminNav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-2xl border px-4 py-3 transition ${
                    active
                      ? 'border-cyan-400/30 bg-cyan-400/12 text-white shadow-lg shadow-cyan-950/20'
                      : 'border-white/8 bg-white/[0.03] text-slate-300 hover:border-white/15 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <div className="text-sm font-medium">{item.label}</div>
                  <div className="mt-1 text-xs leading-5 text-slate-400">{item.description}</div>
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Launch profile</p>
            <ul className="mt-3 space-y-2 leading-6">
              <li>Supabase backend</li>
              <li>Polygon first for gated access</li>
              <li>All community modes supported</li>
              <li>Multi-chain architecture reserved for later phases</li>
            </ul>
          </div>

          <Link href="/" className="mt-6 inline-flex text-sm text-cyan-300 transition hover:text-cyan-200">
            ← Back to public site preview
          </Link>
        </aside>

        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/70 px-6 py-4 backdrop-blur lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Superuser active</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">BNM HQ admin shell</h2>
              </div>
              <div className="flex flex-wrap gap-3 text-sm">
                <SessionBadge />
                <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-emerald-200">Draft preview live</div>
                <div className="rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-amber-200">Supabase wiring next</div>
              </div>
            </div>
          </header>

          <main className="flex-1 px-6 py-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
