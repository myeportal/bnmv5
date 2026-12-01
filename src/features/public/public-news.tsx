import Link from 'next/link';
import { AccessStatePanel } from './access-state-panel';
import { bnmRepository } from '@/lib/bnm/repository';

function isFreeAfter24Hours(publishedAt: string) {
  const published = new Date(publishedAt).getTime();
  const now = new Date('2026-11-13T20:20:00Z').getTime();
  return now - published >= 24 * 60 * 60 * 1000;
}

export function PublicNewsPage() {
  const items = bnmRepository.getContentItems();

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#020617_0%,#081120_55%,#020617_100%)] text-white">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-cyan-300">BNM News</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Rolling crypto coverage with honest access rules.</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              Today&apos;s rolling hourly updates are premium. Older coverage ages into the free archive. Feed-driven items stay source-linked and labeled unverified.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/join" className="rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">Join BNM</Link>
            <Link href="/" className="rounded-full border border-white/15 px-5 py-3 font-semibold text-white transition hover:bg-white/10">Back to BNM</Link>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <AccessStatePanel state="visitor" title="Visitor" summary="Can browse free archive items and see honest source-linked coverage." />
          <AccessStatePanel state="signed_up" title="Signed up" summary="Gets email capture, free community path, and the share-to-reward loop." />
          <AccessStatePanel state="premium_active" title="Premium active" summary="Unlocks the live hourly stream, premium notes, and stronger community ladders." />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-5">
            {items.map((item) => {
              const free = isFreeAfter24Hours(item.publishedAt) && item.accessPolicyId === 'policy_1';
              const paid = !free;
              return (
                <article key={item.id} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-slate-400">
                    <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-amber-200">{item.verificationLabel}</span>
                    <span>{item.contentType}</span>
                    <span>{free ? 'free archive' : 'premium live window'}</span>
                  </div>
                  <h2 className="mt-4 text-2xl font-semibold text-white">
                    <Link href={`/news/${item.slug}`} className="transition hover:text-cyan-200">{item.title}</Link>
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.teaser}</p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4 text-sm text-slate-400">
                    <div>
                      <div>Source: {item.sourceName}</div>
                      <div>Published: {item.publishedAt.slice(0, 16).replace('T', ' ')}</div>
                    </div>
                    <div className="flex gap-3">
                      <Link href={`/news/${item.slug}`} className="rounded-full border border-white/15 px-4 py-2 text-white transition hover:bg-white/10">View story</Link>
                      {paid ? <Link href="/join" className="rounded-full bg-cyan-400 px-4 py-2 font-semibold text-slate-950 transition hover:bg-cyan-300">Join BNM</Link> : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          <aside className="space-y-6">
            <div className="rounded-[1.75rem] border border-cyan-400/20 bg-cyan-400/10 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Traffic funnel</p>
              <h3 className="mt-3 text-2xl font-semibold">News → signup → share → rewards → upgrade</h3>
              <p className="mt-4 text-sm leading-7 text-cyan-50/90">Use sourced coverage honestly, direct readers into BNM, and reward sharing with in-house utility before any onchain rollout.</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold">Access ladder</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                <li>Free archive: yesterday and older</li>
                <li>$1 / 24 hours: live rolling updates</li>
                <li>$9 monthly: daily premium access</li>
                <li>$85 yearly: strongest long-term value</li>
              </ul>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold">Editorial honesty</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                <li>Original source links stay attached.</li>
                <li>Imported feed items are labeled unverified.</li>
                <li>BNM commentary sits on top rather than hiding provenance.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
