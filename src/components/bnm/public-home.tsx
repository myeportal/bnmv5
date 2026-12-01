import Link from 'next/link';
import { platformPillars, publicNav } from './data';

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/80">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="text-sm leading-7 text-slate-300 sm:text-base">{text}</p>
    </div>
  );
}

export function PublicHome() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_35%),linear-gradient(180deg,#020617_0%,#081120_45%,#020617_100%)] text-white">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">BNM</p>
          <p className="text-sm text-slate-300">BlockNewsMedia v5</p>
        </div>
        <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
          {publicNav.map((item) => (
            <a key={item.label} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex gap-3">
          <Link href="/news" className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15">Live News</Link>
          <Link href="/mint-studio" className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15">Mint Studio</Link>
          <Link href="/superuser" className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15">Open BNM HQ</Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-6 pb-20 pt-10 lg:px-10">
        <section className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-8">
            <div className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs uppercase tracking-[0.28em] text-cyan-200">
              Global decentralized media plan
            </div>
            <div className="space-y-6">
              <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Honest crypto news funnels into paid access, community, and utility.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                BNMv5 is being shaped as a founder-controlled ecosystem with source-linked unverified news, premium rolling updates, in-house rewards, and a Mint Studio path built around a Polygon-first protocol slice.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/news" className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Browse live news flow</Link>
              <Link href="/join" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Join + rewards flow</Link>
              <Link href="/mint-studio" className="rounded-full border border-cyan-400/20 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/10">View Mint Studio upgrade</Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">BNM funnel</p>
                <p className="mt-2 text-2xl font-semibold text-white">Traffic → trust → access</p>
              </div>
              <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                pricing wired
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {['Source-linked unverified news', '$1 day pass / $9 month / $85 year', 'Signup + share reward loop', 'Mint Studio + Polygon utility layer'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-slate-950/50 px-4 py-4 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="platform" className="space-y-10">
          <SectionHeading
            eyebrow="Platform pillars"
            title="A premium foundation for the BNM ecosystem"
            text="BNM now has a visible front-end path for traffic, archive access, premium news, and later community/token utility conversion."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {platformPillars.map((pillar) => (
              <article key={pillar.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-lg shadow-black/20">
                <h3 className="text-xl font-semibold text-white">{pillar.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{pillar.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Free</p>
            <h3 className="mt-4 text-3xl font-semibold">Yesterday&apos;s news builds trust and SEO.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">Older content remains available, source-linked, and transparently labeled where needed.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Paid</p>
            <h3 className="mt-4 text-3xl font-semibold">Today&apos;s hour-by-hour updates drive conversion.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">Premium access unlocks the live BNM update stream through day pass or recurring plans.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Rewards</p>
            <h3 className="mt-4 text-3xl font-semibold">Sharing compounds reach and in-house utility.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">Readers can join, share, earn BNM rewards, and move deeper into communities and future utility perks.</p>
          </div>
        </section>

        <section id="membership" className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Mint Studio path</p>
            <h3 className="mt-4 text-3xl font-semibold text-white">The attached Polygon starter is now part of the product story.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">Instead of leaving the zip as an offline artifact, BNMv5 now exposes Mint Studio publicly and in HQ so NFT assets, creator collections, registry records, and creator-token infrastructure can be planned in the same system as access and media.</p>
          </div>
          <div className="rounded-[2rem] border border-cyan-400/20 bg-cyan-400/10 p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Upgrade notes</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-cyan-50/90">
              <li>Public route for Mint Studio added.</li>
              <li>Founder HQ route for protocol readiness added.</li>
              <li>Starter contract coverage and deployment handoff modeled in-app.</li>
              <li>Token utility now has a concrete protocol layer behind it.</li>
            </ul>
          </div>
        </section>

        <section id="vision" className="rounded-[2rem] border border-cyan-400/20 bg-cyan-400/10 p-8 lg:p-10">
          <h3 className="text-3xl font-semibold text-white">BNMv5 direction</h3>
          <p className="mt-4 max-w-3xl text-base leading-8 text-cyan-50/90">
            The immediate target is a serious first-draft preview you can react to quickly: strong admin controls, a visible monetization ladder, and clean room for live RSS ingestion, rewards, and verifiable onchain later.
          </p>
        </section>
      </main>
    </div>
  );
}
