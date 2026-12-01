'use client';

import { useMemo, useState } from 'react';
import { AdminPage } from '@/components/bnm/admin-page';
import { InfoStrip } from '@/components/bnm/admin-widgets';
import { RecordExplorer } from '@/components/bnm/record-explorer';
import { RoleGuardNote } from '@/components/bnm/access-badges';
import { bnmRepository } from '@/lib/bnm/repository';
import type { Advertiser } from '@/lib/bnm/types';

const stageOptions: Advertiser['stage'][] = ['prospect', 'qualified', 'proposal', 'contracted', 'active'];

export function AdvertisersAdmin() {
  const seeded = bnmRepository.getAdvertisers();
  const [advertisers, setAdvertisers] = useState<Advertiser[]>(seeded);
  const [form, setForm] = useState({
    name: '',
    vertical: 'Infrastructure',
    stage: 'prospect' as Advertiser['stage'],
    primaryContact: '',
    packageFocus: '',
  });

  const stats = useMemo(() => {
    const active = advertisers.filter((item) => item.stage === 'active').length;
    const pipeline = advertisers.filter((item) => ['qualified', 'proposal', 'contracted'].includes(item.stage)).length;
    return { total: advertisers.length, active, pipeline };
  }, [advertisers]);

  function addAdvertiser() {
    if (!form.name.trim()) return;
    const next: Advertiser = {
      id: `adv_${advertisers.length + 1}`,
      name: form.name.trim(),
      vertical: form.vertical.trim(),
      stage: form.stage,
      primaryContact: form.primaryContact.trim() || 'TBD',
      packageFocus: form.packageFocus.trim() || 'BNM media package',
    };
    setAdvertisers([next, ...advertisers]);
    setForm({ name: '', vertical: 'Infrastructure', stage: 'prospect', primaryContact: '', packageFocus: '' });
  }

  return (
    <AdminPage
      eyebrow="Advertisers"
      title="Sponsorship CRM and account management"
      intro="This is the first local-first advertiser operating slice. It gives BNM HQ a usable sponsorship CRM shape now so we can wire persistence, billing, and approval flows later without changing the UI model."
      highlights={
        <div className="space-y-4">
          <RoleGuardNote requiredRole="admin" scope="campaigns.manage" />
          <InfoStrip items={[`${stats.total} advertisers seeded locally`, `${stats.pipeline} in live pipeline`, `${stats.active} active sponsor accounts`]} />
        </div>
      }
      cards={[
        { title: 'Advertiser directory', body: 'Master list of brands, contacts, active deals, billing state, and fit notes.', meta: 'CRM' },
        { title: 'Creative asset intake', body: 'Collect sponsor logos, art, video, copy, approvals, and launch constraints.', meta: 'Assets' },
        { title: 'Relationship timeline', body: 'Notes, touchpoints, meetings, and historical campaigns per advertiser.', meta: 'Context' },
      ]}
      table={{
        columns: ['Advertiser', 'Vertical', 'Stage', 'Primary contact', 'Package focus'],
        rows: advertisers.map((advertiser) => [advertiser.name, advertiser.vertical, advertiser.stage, advertiser.primaryContact, advertiser.packageFocus]),
      }}
      footer={
        <div className="space-y-6">
          <RecordExplorer
            title="Advertiser detail explorer"
            description="Reusable list/detail behavior for sponsor relationship tracking, package focus, and future billing or creative context."
            records={advertisers.map((advertiser) => ({
              id: advertiser.id,
              title: advertiser.name,
              eyebrow: advertiser.stage,
              meta: advertiser.vertical,
              summary: `${advertiser.primaryContact} · ${advertiser.packageFocus}`,
              details: [
                { label: 'Stage', value: advertiser.stage },
                { label: 'Vertical', value: advertiser.vertical },
                { label: 'Primary contact', value: advertiser.primaryContact },
                { label: 'Package focus', value: advertiser.packageFocus },
              ],
            }))}
          />

          <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold text-white">Add advertiser</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-300 md:col-span-2">
                  <span>Brand name</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Vertical</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.vertical} onChange={(e) => setForm({ ...form, vertical: e.target.value })} />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Stage</span>
                  <select className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value as Advertiser['stage'] })}>
                    {stageOptions.map((stage) => <option key={stage} value={stage}>{stage}</option>)}
                  </select>
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Primary contact</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.primaryContact} onChange={(e) => setForm({ ...form, primaryContact: e.target.value })} />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Package focus</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.packageFocus} onChange={(e) => setForm({ ...form, packageFocus: e.target.value })} />
                </label>
              </div>
              <button onClick={addAdvertiser} className="mt-5 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Add advertiser to local seed state</button>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold text-white">Why this slice matters</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                <li>BNM monetization depends on a serious sponsorship pipeline, not just content traffic.</li>
                <li>Advertiser records become the parent object for campaigns, assets, invoices, and relationships.</li>
                <li>Supabase tables can later map directly to these same shapes.</li>
              </ul>
            </div>
          </section>
        </div>
      }
    />
  );
}
