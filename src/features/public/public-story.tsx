import Link from 'next/link';
import { AccessStatePanel } from './access-state-panel';
import { bnmRepository } from '@/lib/bnm/repository';

function isFreeAfter24Hours(publishedAt: string) {
  const published = new Date(publishedAt).getTime();
  const now = new Date('2026-11-13T20:20:00Z').getTime();
  return now - published >= 24 * 60 * 60 * 1000;
}

export function PublicStoryPage({ slug }: { slug: string }) {
  const item = bnmRepository.getContentItems().find((entry) => entry.slug === slug);

  if (!item) {
    return (
      <div className="min-h-screen bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-3xl rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-8">
          <h1 className="text-3xl font-semibold">Story not found</h1>
          <Link href="/news" className="mt-6 inline-flex rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Back to news</Link>
        </div>
      </div>
    );
  }

  const free = isFreeAfter24Hours(item.publishedAt) && item.accessPolicyId === 'policy_1';

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#020617_0%,#081120_55%,#020617_100%)] text-white">
      <article className="mx-auto max-w-4xl px-6 py-10 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-slate-400">
            <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-amber-200">{item.verificationLabel}</span>
            <span>{free ? 'free archive' : 'premium live window'}</span>
            <span>{item.sourceName}</span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{item.title}</h1>
          <p className="mt-4 text-base leading-8 text-slate-300">{item.teaser}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <AccessStatePanel state={free ? 'visitor' : 'signed_up'} title={free ? 'Free archive state' : 'Premium window state'} summary={free ? 'This story has aged into the free layer and can keep sending honest traffic into BNM.' : 'This story sits inside the premium window and should push readers into join + paid access.'} />
            <AccessStatePanel state={free ? 'signed_up' : 'premium_active'} title={free ? 'Upgrade path' : 'Premium outcome'} summary={free ? 'Free readers should see signup, community, and reward prompts.' : 'Premium readers should receive entitlement-backed access plus community and reward upsells.'} />
          </div>

          <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-6 text-sm leading-7 text-slate-300">
            {free ? (
              <>
                <p>This item has aged into the free BNM archive after its initial premium window.</p>
                <p className="mt-4">Source-linked, feed-aware coverage stays transparent and keeps its unverified label until a future verification layer exists.</p>
              </>
            ) : (
              <>
                <p>This story is inside the current premium window for today&apos;s rolling updates.</p>
                <p className="mt-4">Readers can unlock the full live stream with a 24-hour pass, monthly membership, or yearly access.</p>
              </>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {!free ? <Link href="/join" className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Join BNM</Link> : null}
            <Link href="/news" className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Back to news</Link>
          </div>
        </div>
      </article>
    </div>
  );
}
