import Link from 'next/link';
import { AccessStatePanel } from './access-state-panel';
import { bnmRepository } from '@/lib/bnm/repository';

function centsToUsd(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function PublicPricingPage() {
  const offers = bnmRepository.getOffers();
  const rewards = bnmRepository.getRewardEvents();
  const rails = bnmRepository.getCheckoutRails();

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#020617_0%,#0b1327_55%,#020617_100%)] text-white">
      <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(8,47,73,0.9),rgba(2,6,23,0.85))] p-8">
          <p className="text-xs uppercase tracking-[0.32em] text-cyan-300">BNM Access</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Pick your access path.</h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
            Premium access unlocks today&apos;s rolling updates. Readers can check out by Stripe or crypto wallet, and the same rails can expand later into upgraded BNM sales products.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <AccessStatePanel state="visitor" title="Visitor" summary="Sees archive access and offer framing before creating identity." />
          <AccessStatePanel state="wallet_connected" title="Wallet connected" summary="Can pay by crypto once founder-provided receiving addresses are wired in." />
          <AccessStatePanel state="premium_active" title="Premium active" summary="Access is granted by entitlement regardless of whether payment cleared through Stripe or crypto." />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {offers.map((offer) => {
            const offerRails = rails.filter((item) => item.offerCode === offer.code);
            return (
              <article key={offer.id} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-cyan-300">{offer.code.replaceAll('_', ' ')}</p>
                <h2 className="mt-3 text-2xl font-semibold">{offer.name}</h2>
                <p className="mt-4 text-4xl font-semibold">{centsToUsd(offer.priceUsdCents)}</p>
                <p className="mt-2 text-sm text-slate-400">{offer.durationHours ? `${offer.durationHours}-hour premium access` : `${offer.durationDays}-day access window`}</p>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
                  <li>Rolling hourly news access</li>
                  <li>Premium update stream</li>
                  <li>BNM funnel and community upgrade path</li>
                  {offerRails.map((rail) => (
                    <li key={rail.id}>{rail.provider === 'stripe' ? 'Stripe' : `${rail.chain} ${rail.asset}`} · {rail.status === 'pending-addresses' ? 'addresses pending' : 'wireframe ready'}</li>
                  ))}
                </ul>
                <div className="mt-6 grid gap-3">
                  <button className="w-full rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                    Start {offer.name}
                  </button>
                  <Link href="/join" className="w-full rounded-full border border-white/15 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10">
                    Join with wallet or email
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-semibold">How rewards fit</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">After signup, BNM can encourage honest social sharing and track in-house reward events before any token launch. These rewards can later map to perks, bonus access, or community advantages.</p>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-300">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.18em] text-slate-400">
                  <tr><th className="px-4 py-3">Event</th><th className="px-4 py-3">Points</th><th className="px-4 py-3">Status</th></tr>
                </thead>
                <tbody>
                  {rewards.map((reward) => (
                    <tr key={reward.id} className="border-t border-white/8">
                      <td className="px-4 py-3">{reward.type}</td>
                      <td className="px-4 py-3">{reward.points}</td>
                      <td className="px-4 py-3">{reward.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-semibold">Checkout rails</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <li>Stripe supports all paid access tiers and future upgraded sales products.</li>
              <li>Crypto wallet pay is Polygon-first and awaits receiving addresses.</li>
              <li>Wallet connect acts as identity + payment rail.</li>
              <li>Entitlements still control access after any payment clears.</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <Link href="/join" className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Open join flow</Link>
              <Link href="/superuser/access" className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/15">Open admin module</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
