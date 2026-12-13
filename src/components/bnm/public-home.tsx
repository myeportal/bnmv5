'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { platformPillars, publicNav } from './data';

const INTRO_VIDEO_STORAGE_KEY = 'bnm-home-intro-seen-v1';

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/80">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="text-sm leading-7 text-slate-300 sm:text-base">{text}</p>
    </div>
  );
}

function StatPill({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-sm">
      <p className="text-lg font-semibold text-white">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-400">{label}</p>
    </div>
  );
}

export function PublicHome() {
  const [showIntro, setShowIntro] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setMounted(true);

    try {
      if (window.localStorage.getItem(INTRO_VIDEO_STORAGE_KEY) === 'true') {
        return;
      }
    } catch {
      return;
    }

    setShowIntro(true);
  }, []);

  useEffect(() => {
    if (!showIntro || !videoRef.current) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    void videoRef.current.play().catch(() => {
      // Controls remain available for manual playback.
    });
  }, [showIntro]);

  const finishIntro = () => {
    try {
      window.localStorage.setItem(INTRO_VIDEO_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage failures and allow the rest of the page to continue.
    }

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }

    setShowIntro(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.22),_transparent_28%),radial-gradient(circle_at_80%_20%,_rgba(59,130,246,0.18),_transparent_26%),linear-gradient(180deg,#020617_0%,#081120_42%,#020617_100%)] text-white">
      {mounted && showIntro ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/95 px-4 py-4 backdrop-blur-xl sm:items-center sm:py-6">
          <div className="relative my-auto w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/95 shadow-[0_0_90px_rgba(14,165,233,0.2)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_35%)]" />
            <div className="relative grid gap-6 p-4 sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
              <div className="flex flex-col justify-between gap-6 rounded-[1.5rem] border border-white/8 bg-white/[0.04] p-6 backdrop-blur-sm">
                <div className="space-y-4">
                  <div className="inline-flex w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-[11px] uppercase tracking-[0.35em] text-cyan-200">
                    First visitor intro
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">A sharper first impression for new BNM viewers.</h2>
                    <p className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                      This intro plays once for first-time visitors, then gets out of the way. If autoplay is blocked, the controls stay available and viewers can skip straight into the site.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <StatPill value="1x" label="first play" />
                  <StatPill value="Muted" label="autoplay safe" />
                  <StatPill value="Fast" label="skip enabled" />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={finishIntro}
                    className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Skip intro
                  </button>
                  <button
                    type="button"
                    onClick={finishIntro}
                    className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    {videoEnded ? 'Enter BNM' : 'Enter now'}
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-black shadow-2xl shadow-cyan-950/30">
                <video
                  ref={videoRef}
                  className="h-full max-h-[72vh] min-h-[280px] w-full object-cover"
                  src="/media/bnm-intro.mp4"
                  poster="/brand/bnm-logo-shot.jpg"
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  onEnded={() => setVideoEnded(true)}
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_55%)]" />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-5 px-6 py-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-28 overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/5 shadow-[0_20px_50px_rgba(8,145,178,0.18)] ring-1 ring-cyan-400/10">
            <Image
              src="/brand/bnm-logo-shot.jpg"
              alt="BNM logo treatment"
              fill
              priority
              className="object-cover"
              sizes="112px"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/55 via-transparent to-cyan-300/10" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.42em] text-cyan-300">BNM Daily</p>
            <p className="text-sm text-slate-300">BlockNewsMedia viewer experience</p>
          </div>
        </div>
        <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
          {publicNav.map((item) => (
            <a key={item.label} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap gap-3">
          <Link href="/news" className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15">Live News</Link>
          <Link href="/mint-studio" className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15">Mint Studio</Link>
          <Link href="/superuser" className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-50 transition hover:bg-cyan-400/20">Open BNM HQ</Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-24 px-6 pb-20 pt-10 lg:px-10">
        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="space-y-8">
            <div className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs uppercase tracking-[0.28em] text-cyan-200">
              Premium crypto media direction
            </div>
            <div className="space-y-6">
              <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Breaking crypto coverage with a stronger viewer journey from trust to paid access.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                BNM Daily is being shaped into a sharper media front end: source-linked headlines, premium rolling updates, stronger brand presence, and a cleaner bridge into membership, community, and in-house utility.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <StatPill value="$1" label="24hr access" />
              <StatPill value="$9/mo" label="member tier" />
              <StatPill value="Onchain" label="future utility" />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/news" className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Browse live news flow</Link>
              <Link href="/join" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Join + rewards flow</Link>
              <Link href="/mint-studio" className="rounded-full border border-cyan-400/20 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/10">View Mint Studio upgrade</Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_30px_80px_rgba(8,145,178,0.18)] backdrop-blur">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/brand/bnm-logo-shot.jpg"
                alt="BNM brand image from the intro video"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 36vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />
              <div className="absolute left-4 top-4 rounded-full border border-white/12 bg-slate-950/60 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-cyan-200 backdrop-blur-sm">
                Viewer launch pass
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">BNM funnel</p>
                    <p className="mt-2 text-2xl font-semibold text-white">Traffic → trust → access</p>
                  </div>
                  <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                    intro + branding live
                  </div>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {['Source-linked unverified news', '$1 day pass / $9 month / $85 year', 'Signup + share reward loop', 'Mint Studio + Polygon utility layer'].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/8 bg-slate-950/55 px-4 py-4 text-sm text-slate-200 backdrop-blur-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="platform" className="space-y-10">
          <SectionHeading
            eyebrow="Platform pillars"
            title="A premium foundation for the BNM ecosystem"
            text="BNM now has a clearer front-end path for traffic, archive access, premium news, and later community/token utility conversion."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {platformPillars.map((pillar) => (
              <article key={pillar.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-lg shadow-black/20 transition duration-200 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-white/[0.06]">
                <h3 className="text-xl font-semibold text-white">{pillar.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{pillar.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8 shadow-lg shadow-black/20">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Free</p>
            <h3 className="mt-4 text-3xl font-semibold">Yesterday&apos;s news builds trust and SEO.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">Older content remains available, source-linked, and transparently labeled where needed.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8 shadow-lg shadow-black/20">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Paid</p>
            <h3 className="mt-4 text-3xl font-semibold">Today&apos;s hour-by-hour updates drive conversion.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">Premium access unlocks the live BNM update stream through day pass or recurring plans.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8 shadow-lg shadow-black/20">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Rewards</p>
            <h3 className="mt-4 text-3xl font-semibold">Sharing compounds reach and in-house utility.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">Readers can join, share, earn BNM rewards, and move deeper into communities and future utility perks.</p>
          </div>
        </section>

        <section id="membership" className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-lg shadow-black/20">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Mint Studio path</p>
            <h3 className="mt-4 text-3xl font-semibold text-white">The attached Polygon starter is now part of the product story.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">Instead of leaving the zip as an offline artifact, BNMv5 now exposes Mint Studio publicly and in HQ so NFT assets, creator collections, registry records, and creator-token infrastructure can be planned in the same system as access and media.</p>
          </div>
          <div className="rounded-[2rem] border border-cyan-400/20 bg-cyan-400/10 p-8 shadow-[0_20px_60px_rgba(8,145,178,0.12)]">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Upgrade notes</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-cyan-50/90">
              <li>Public route for Mint Studio added.</li>
              <li>Founder HQ route for protocol readiness added.</li>
              <li>Starter contract coverage and deployment handoff modeled in-app.</li>
              <li>Token utility now has a concrete protocol layer behind it.</li>
            </ul>
          </div>
        </section>

        <section id="vision" className="rounded-[2rem] border border-cyan-400/20 bg-cyan-400/10 p-8 shadow-[0_20px_60px_rgba(8,145,178,0.12)] lg:p-10">
          <h3 className="text-3xl font-semibold text-white">BNMv5 direction</h3>
          <p className="mt-4 max-w-3xl text-base leading-8 text-cyan-50/90">
            The immediate target is a serious first-draft preview you can react to quickly: stronger viewer branding, a cleaner monetization ladder, and visible room for live RSS ingestion, rewards, and verifiable onchain later.
          </p>
        </section>
      </main>
    </div>
  );
}
