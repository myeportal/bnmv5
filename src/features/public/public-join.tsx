'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { bnmRepository } from '@/lib/bnm/repository';

const shareTemplates = [
  'I just joined BNM for honest crypto coverage and rolling premium updates.',
  'BNM is building a cleaner crypto news funnel with source-linked reporting and premium live updates.',
  'Joined BNM — free archive, premium live updates, and future in-house utility perks.',
];

export function PublicJoinPage() {
  const offers = bnmRepository.getOffers();
  const rewards = bnmRepository.getRewardEvents();
  const wallets = bnmRepository.getWalletConnectionOptions();
  const rails = bnmRepository.getCheckoutRails();
  const communities = bnmRepository.getCommunities().filter((item) => item.access !== 'token-gated');
  const [email, setEmail] = useState('');
  const [community, setCommunity] = useState(communities[0]?.name ?? 'BNM Open Wire');
  const [signedUp, setSignedUp] = useState(false);
  const [selectedShare, setSelectedShare] = useState(shareTemplates[0]);
  const [identityMode, setIdentityMode] = useState<'email' | 'wallet' | 'both'>('both');
  const [wallet, setWallet] = useState(wallets[0]?.label ?? 'MetaMask');

  const rewardPreview = useMemo(() => {
    const total = rewards.reduce((sum, item) => sum + item.points, 0);
    return {
      total,
      pending: rewards.filter((item) => item.status === 'pending').length,
      approved: rewards.filter((item) => item.status === 'approved').length,
    };
  }, [rewards]);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#020617_0%,#0a1224_55%,#020617_100%)] text-white">
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(8,47,73,0.9),rgba(2,6,23,0.85))] p-8">
            <p className="text-xs uppercase tracking-[0.32em] text-cyan-300">Join BNM</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Capture digital media access the right way.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Start with email, wallet connect, or both. Route people into free community access, premium news entitlements, and future Polygon utility without breaking the honest funnel.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ['Email first', 'Own the audience and follow up directly.'],
                ['Wallet connect', 'Let readers pay with crypto and attach access to Web3 identity.'],
                ['Mixed path', 'Capture both identity rails when it improves retention and upgrades.'],
              ].map(([title, body]) => (
                <div key={title} className="rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5">
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{body}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/pricing" className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">See access pricing</Link>
              <Link href="/news" className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Browse news first</Link>
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Signup flow</p>
            <h2 className="mt-3 text-2xl font-semibold">Reader capture preview</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {(['email', 'wallet', 'both'] as const).map((mode) => (
                <button key={mode} onClick={() => setIdentityMode(mode)} className={`rounded-full border px-4 py-2 text-sm transition ${identityMode === mode ? 'border-cyan-400/30 bg-cyan-400/10 text-white' : 'border-white/10 bg-slate-950/50 text-slate-300 hover:text-white'}`}>
                  {mode}
                </button>
              ))}
            </div>
            <div className="mt-6 grid gap-4">
              {identityMode !== 'wallet' ? (
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Email</span>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" />
                </label>
              ) : null}
              {identityMode !== 'email' ? (
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Wallet provider</span>
                  <select value={wallet} onChange={(e) => setWallet(e.target.value)} className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none">
                    {wallets.map((item) => <option key={item.id} value={item.label}>{item.label}</option>)}
                  </select>
                </label>
              ) : null}
              <label className="space-y-2 text-sm text-slate-300">
                <span>Default free community</span>
                <select value={community} onChange={(e) => setCommunity(e.target.value)} className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none">
                  {communities.map((item) => (
                    <option key={item.id} value={item.name}>{item.name}</option>
                  ))}
                </select>
              </label>
              <button
                onClick={() => setSignedUp(identityMode === 'wallet' ? Boolean(wallet) : Boolean(email.trim()))}
                className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Join BNM
              </button>
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-5 text-sm leading-7 text-slate-300">
              {signedUp ? (
                <>
                  <p className="font-medium text-white">Access identity captured.</p>
                  <p className="mt-2">Next step: route into <span className="text-cyan-200">{community}</span>, show Stripe or crypto checkout, and attach rewards to {identityMode === 'email' ? 'email identity' : identityMode === 'wallet' ? `${wallet} wallet` : 'email + wallet'}.</p>
                </>
              ) : (
                <p>Pick an identity mode to preview how BNM captures digital media access before upsell.</p>
              )}
            </div>
          </section>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Wallet + rewards</p>
            <h2 className="mt-3 text-2xl font-semibold">Stripe and crypto can live in the same funnel.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">Wallet connect acts as an identity and payment rail. Stripe covers card checkout for all paid access and future upgraded products. Entitlements still control access after either path succeeds.</p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {wallets.map((item) => (
                <div key={item.id} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-4 text-sm text-slate-200">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-white">{item.label}</span>
                    <span className="text-cyan-200">{item.supportedChains.join(', ')}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-3">
              {shareTemplates.map((template) => (
                <button
                  key={template}
                  onClick={() => setSelectedShare(template)}
                  className={`w-full rounded-2xl border px-4 py-4 text-left text-sm transition ${selectedShare === template ? 'border-cyan-400/30 bg-cyan-400/10 text-white' : 'border-white/10 bg-slate-950/50 text-slate-300 hover:border-white/20 hover:text-white'}`}
                >
                  {template}
                </button>
              ))}
            </div>
            <div className="mt-5 rounded-[1.5rem] border border-emerald-400/20 bg-emerald-400/10 p-5 text-sm text-emerald-100">
              Reward preview: <span className="font-semibold">10 points</span> for share clicks, <span className="font-semibold">50 points</span> for a signup referral, mapped later into BNM utility perks.
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold">Checkout rails by offer</h3>
              <div className="mt-4 space-y-3">
                {offers.map((offer) => {
                  const offerRails = rails.filter((item) => item.offerCode === offer.code);
                  return (
                    <div key={offer.id} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-4 text-sm text-slate-200">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-medium text-white">{offer.name}</span>
                        <span className="text-cyan-200">${(offer.priceUsdCents / 100).toFixed(2)}</span>
                      </div>
                      <ul className="mt-2 space-y-1 text-xs text-slate-400">
                        {offerRails.map((rail) => (
                          <li key={rail.id}>{rail.label} · {rail.provider === 'crypto' ? `${rail.chain} ${rail.asset}` : 'card'} · {rail.status}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold">Reward ledger snapshot</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                <li>{rewardPreview.total} seeded points across current reward events</li>
                <li>{rewardPreview.approved} approved reward entries</li>
                <li>{rewardPreview.pending} pending reward entries</li>
                <li>Future mapping: access perks first, Polygon utility later</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
