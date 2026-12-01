import { AdminPage } from '@/components/bnm/admin-page';
import { InfoStrip } from '@/components/bnm/admin-widgets';
import { RoleGuardNote } from '@/components/bnm/access-badges';
import { bnmRepository } from '@/lib/bnm/repository';

function centsToUsd(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function AccessAdmin() {
  const policies = bnmRepository.getAccessPolicies();
  const offers = bnmRepository.getOffers();
  const entitlements = bnmRepository.getEntitlements();
  const rewardEvents = bnmRepository.getRewardEvents();
  const contentItems = bnmRepository.getContentItems();
  const rails = bnmRepository.getCheckoutRails();

  return (
    <AdminPage
      eyebrow="Access & Offers"
      title="Paywall rules, premium offers, and in-house BNM rewards"
      intro="This slice locks the funnel rules into the product model: yesterday can age into free access, today’s rolling updates stay premium, and signups can flow into in-house reward loops before any onchain utility launches."
      highlights={
        <div className="space-y-4">
          <RoleGuardNote requiredRole="admin" scope="settings.manage" />
          <InfoStrip items={[
            `${offers.length} active offer tiers modeled`,
            `${policies.length} access policies seeded`,
            `${rewardEvents.length} reward ledger events seeded`,
          ]} />
        </div>
      }
      cards={[
        { title: '24-hour premium window', body: 'Default rule: current rolling hourly content stays paid for 24 hours, then can age into the free archive.', meta: 'Core rule' },
        { title: '$1 low-friction entry', body: 'A 24-hour pass creates impulse conversion without forcing a monthly commitment.', meta: 'Pricing' },
        { title: '$9 monthly / $85 yearly', body: 'Simple recurring options create a clear upgrade path for daily readers and power users.', meta: 'Retention' },
        { title: 'In-house BNM rewards first', body: 'Social-share and referral behavior can earn in-house rewards or credits before any chain launch exists.', meta: 'Growth loop' },
        { title: 'Stripe + crypto rails', body: 'All paid access and future upgraded products should support Stripe, while crypto checkout waits on founder-provided receiving addresses.', meta: 'Checkout' },
        { title: 'Honest access model', body: 'Source-linked unverified stories can still drive traffic, but access and pricing remain explicit and transparent.', meta: 'Trust' },
      ]}
      footer={
        <section className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-semibold text-white">Offers</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-300">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.22em] text-slate-400">
                  <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Code</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Duration</th></tr>
                </thead>
                <tbody>
                  {offers.map((offer) => (
                    <tr key={offer.id} className="border-t border-white/8">
                      <td className="px-4 py-3">{offer.name}</td>
                      <td className="px-4 py-3">{offer.code}</td>
                      <td className="px-4 py-3">{centsToUsd(offer.priceUsdCents)}</td>
                      <td className="px-4 py-3">{offer.durationHours ? `${offer.durationHours}h` : `${offer.durationDays}d`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-semibold text-white">Access policies</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-300">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.22em] text-slate-400">
                  <tr><th className="px-4 py-3">Policy</th><th className="px-4 py-3">Window</th><th className="px-4 py-3">Delay</th><th className="px-4 py-3">Fallback</th></tr>
                </thead>
                <tbody>
                  {policies.map((policy) => (
                    <tr key={policy.id} className="border-t border-white/8">
                      <td className="px-4 py-3">{policy.name}</td>
                      <td className="px-4 py-3">{policy.windowType}</td>
                      <td className="px-4 py-3">{policy.delayHours}h</td>
                      <td className="px-4 py-3">{policy.fallbackAccess}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-semibold text-white">Checkout rails</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-300">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.22em] text-slate-400">
                  <tr><th className="px-4 py-3">Offer</th><th className="px-4 py-3">Provider</th><th className="px-4 py-3">Rail</th><th className="px-4 py-3">Status</th></tr>
                </thead>
                <tbody>
                  {rails.map((rail) => (
                    <tr key={rail.id} className="border-t border-white/8">
                      <td className="px-4 py-3">{rail.offerCode}</td>
                      <td className="px-4 py-3">{rail.provider}</td>
                      <td className="px-4 py-3">{rail.provider === 'crypto' ? `${rail.chain} ${rail.asset}` : rail.label}</td>
                      <td className="px-4 py-3">{rail.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-semibold text-white">Content access examples</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-300">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.22em] text-slate-400">
                  <tr><th className="px-4 py-3">Title</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Policy</th><th className="px-4 py-3">Label</th></tr>
                </thead>
                <tbody>
                  {contentItems.map((item) => (
                    <tr key={item.id} className="border-t border-white/8">
                      <td className="px-4 py-3">{item.title}</td>
                      <td className="px-4 py-3">{item.contentType}</td>
                      <td className="px-4 py-3">{item.accessPolicyId}</td>
                      <td className="px-4 py-3">{item.verificationLabel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 xl:col-span-2">
            <h3 className="text-xl font-semibold text-white">Entitlements + rewards</h3>
            <div className="space-y-6 mt-4">
              <div>
                <p className="mb-3 text-sm font-medium text-slate-200">Active entitlements</p>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-sm text-slate-300">
                    <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.22em] text-slate-400">
                      <tr><th className="px-4 py-3">Member</th><th className="px-4 py-3">Kind</th><th className="px-4 py-3">Ends</th><th className="px-4 py-3">Status</th></tr>
                    </thead>
                    <tbody>
                      {entitlements.map((entry) => (
                        <tr key={entry.id} className="border-t border-white/8">
                          <td className="px-4 py-3">{entry.memberName}</td>
                          <td className="px-4 py-3">{entry.kind}</td>
                          <td className="px-4 py-3">{entry.endsAt.slice(0,10)}</td>
                          <td className="px-4 py-3">{entry.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div>
                <p className="mb-3 text-sm font-medium text-slate-200">Reward ledger</p>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-sm text-slate-300">
                    <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.22em] text-slate-400">
                      <tr><th className="px-4 py-3">Member</th><th className="px-4 py-3">Event</th><th className="px-4 py-3">Points</th><th className="px-4 py-3">Status</th></tr>
                    </thead>
                    <tbody>
                      {rewardEvents.map((event) => (
                        <tr key={event.id} className="border-t border-white/8">
                          <td className="px-4 py-3">{event.memberName}</td>
                          <td className="px-4 py-3">{event.type}</td>
                          <td className="px-4 py-3">{event.points}</td>
                          <td className="px-4 py-3">{event.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      }
    />
  );
}
