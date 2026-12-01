'use client';

import { useMemo, useState } from 'react';
import { AdminPage } from '@/components/bnm/admin-page';
import { InfoStrip } from '@/components/bnm/admin-widgets';
import { RecordExplorer } from '@/components/bnm/record-explorer';
import { RoleGuardNote } from '@/components/bnm/access-badges';
import { bnmRepository } from '@/lib/bnm/repository';
import type { Campaign } from '@/lib/bnm/types';

const statusOptions: Campaign['status'][] = ['review', 'scheduled', 'live', 'completed'];

export function CampaignsAdmin() {
  const seeded = bnmRepository.getCampaigns();
  const advertisers = bnmRepository.getAdvertisers();
  const [campaigns, setCampaigns] = useState<Campaign[]>(seeded);
  const [form, setForm] = useState({
    name: '',
    advertiser: advertisers[0]?.name ?? 'Unassigned',
    status: 'review' as Campaign['status'],
    channel: 'homepage + newsletter',
    nextAction: '',
  });

  const stats = useMemo(() => {
    const live = campaigns.filter((item) => item.status === 'live').length;
    const queued = campaigns.filter((item) => item.status === 'review' || item.status === 'scheduled').length;
    return { total: campaigns.length, live, queued };
  }, [campaigns]);

  function addCampaign() {
    if (!form.name.trim()) return;
    const next: Campaign = {
      id: `cmp_${campaigns.length + 1}`,
      name: form.name.trim(),
      advertiser: form.advertiser,
      status: form.status,
      channel: form.channel.trim(),
      nextAction: form.nextAction.trim() || 'review setup',
    };
    setCampaigns([next, ...campaigns]);
    setForm({ name: '', advertiser: advertisers[0]?.name ?? 'Unassigned', status: 'review', channel: 'homepage + newsletter', nextAction: '' });
  }

  return (
    <AdminPage
      eyebrow="Campaigns"
      title="Ad ops, flighting, approvals, and placements"
      intro="This is the first local-first campaigns slice. It models the operating layer where sponsor promises become scheduled inventory, reviewed creative, and measurable delivery."
      highlights={
        <div className="space-y-4">
          <RoleGuardNote requiredRole="admin" scope="campaigns.manage" />
          <InfoStrip items={[`${stats.total} campaigns seeded locally`, `${stats.queued} queued or scheduled`, `${stats.live} live campaigns`]} />
        </div>
      }
      cards={[
        { title: 'Campaign pipeline', body: 'Draft, review, approved, scheduled, live, completed, archived.', meta: 'Lifecycle' },
        { title: 'Placements', body: 'Homepage modules, newsletters, sponsor slots, community placements, and educational sponsorship surfaces.', meta: 'Inventory' },
        { title: 'Creative review', body: 'Handle approvals, revisions, legal checks, and trust policies before anything goes live.', meta: 'Governance' },
      ]}
      table={{
        columns: ['Campaign', 'Advertiser', 'Status', 'Channel', 'Next action'],
        rows: campaigns.map((campaign) => [campaign.name, campaign.advertiser, campaign.status, campaign.channel, campaign.nextAction]),
      }}
      footer={
        <div className="space-y-6">
          <RecordExplorer
            title="Campaign detail explorer"
            description="Reusable list/detail behavior for flight status, sponsor mapping, placement intent, and next-action operational handling."
            records={campaigns.map((campaign) => ({
              id: campaign.id,
              title: campaign.name,
              eyebrow: campaign.status,
              meta: campaign.advertiser,
              summary: `${campaign.channel} · ${campaign.nextAction}`,
              details: [
                { label: 'Advertiser', value: campaign.advertiser },
                { label: 'Status', value: campaign.status },
                { label: 'Channel', value: campaign.channel },
                { label: 'Next action', value: campaign.nextAction },
              ],
            }))}
          />

          <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold text-white">Create campaign</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-300 md:col-span-2">
                  <span>Campaign name</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Advertiser</span>
                  <select className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.advertiser} onChange={(e) => setForm({ ...form, advertiser: e.target.value })}>
                    {advertisers.map((advertiser) => <option key={advertiser.id} value={advertiser.name}>{advertiser.name}</option>)}
                  </select>
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Status</span>
                  <select className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Campaign['status'] })}>
                    {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
                  </select>
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Channel</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value })} />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Next action</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.nextAction} onChange={(e) => setForm({ ...form, nextAction: e.target.value })} />
                </label>
              </div>
              <button onClick={addCampaign} className="mt-5 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Add campaign to local seed state</button>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold text-white">Return points to preserve</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                <li>Creative approval workflow</li>
                <li>Placement inventory mapping</li>
                <li>Sponsored content disclosures</li>
                <li>Reporting snapshots and renewal prompts</li>
              </ul>
            </div>
          </section>
        </div>
      }
    />
  );
}
