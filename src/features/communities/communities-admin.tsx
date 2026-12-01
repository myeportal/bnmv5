'use client';

import { useMemo, useState } from 'react';
import { AdminPage } from '@/components/bnm/admin-page';
import { InfoStrip } from '@/components/bnm/admin-widgets';
import { RecordExplorer } from '@/components/bnm/record-explorer';
import { RoleGuardNote } from '@/components/bnm/access-badges';
import { bnmRepository } from '@/lib/bnm/repository';
import type { Community, CommunityAccess } from '@/lib/bnm/types';

const accessOptions: CommunityAccess[] = ['free', 'paid', 'invite-only', 'token-gated'];

export function CommunitiesAdmin() {
  const seeded = bnmRepository.getCommunities();
  const [communities, setCommunities] = useState<Community[]>(seeded);
  const [form, setForm] = useState({
    name: '',
    access: 'free' as CommunityAccess,
    members: '0',
    owner: 'BNM HQ',
    focus: '',
  });

  const stats = useMemo(() => {
    const paid = communities.filter((community) => community.access === 'paid').length;
    const gated = communities.filter((community) => community.access === 'token-gated').length;
    return { total: communities.length, paid, gated };
  }, [communities]);

  function addCommunity() {
    if (!form.name.trim()) return;
    const next: Community = {
      id: `com_${communities.length + 1}`,
      name: form.name.trim(),
      access: form.access,
      members: Number(form.members) || 0,
      owner: form.owner.trim(),
      focus: form.focus.trim() || 'New community initiative',
    };
    setCommunities([next, ...communities]);
    setForm({ name: '', access: 'free', members: '0', owner: 'BNM HQ', focus: '' });
  }

  return (
    <AdminPage
      eyebrow="Communities"
      title="One system for every community model"
      intro="This slice proves the local-first membership architecture. It supports free, paid, invite-only, and future Polygon-gated community setup now, with a path to persist later through Supabase."
      highlights={
        <div className="space-y-4">
          <RoleGuardNote requiredRole="community_owner" scope="communities.manage" />
          <InfoStrip items={[`${stats.total} communities seeded locally`, `${stats.paid} paid communities`, `${stats.gated} token-gated placeholders`]} />
        </div>
      }
      cards={[
        { title: 'Free communities', body: 'Open communities for reach, audience engagement, and growth funnels.', meta: 'Open' },
        { title: 'Paid communities', body: 'Subscription-backed communities with private content, live sessions, and resource vaults.', meta: 'Recurring' },
        { title: 'Invite-only circles', body: 'Private operator, partner, or premium access spaces with manual approvals.', meta: 'Curated' },
        { title: 'Token-gated later', body: 'Polygon-first access gating can be added once the chain launch is ready.', meta: 'Planned' },
      ]}
      table={{
        columns: ['Community', 'Access', 'Members', 'Owner', 'Focus'],
        rows: communities.map((community) => [community.name, community.access, String(community.members), community.owner, community.focus]),
      }}
      footer={
        <div className="space-y-6">
          <RecordExplorer
            title="Community detail explorer"
            description="Reusable list/detail behavior for access model, ownership, focus, and member snapshot context."
            records={communities.map((community) => ({
              id: community.id,
              title: community.name,
              eyebrow: community.access,
              meta: `${community.members} members`,
              summary: `${community.owner} · ${community.focus}`,
              details: [
                { label: 'Access model', value: community.access },
                { label: 'Members', value: String(community.members) },
                { label: 'Owner', value: community.owner },
                { label: 'Focus', value: community.focus },
              ],
            }))}
          />

          <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold text-white">Launch community</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-300 md:col-span-2">
                  <span>Name</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Access model</span>
                  <select className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.access} onChange={(e) => setForm({ ...form, access: e.target.value as CommunityAccess })}>
                    {accessOptions.map((access) => <option key={access} value={access}>{access}</option>)}
                  </select>
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Starting members</span>
                  <input type="number" className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.members} onChange={(e) => setForm({ ...form, members: e.target.value })} />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Owner</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Focus</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.focus} onChange={(e) => setForm({ ...form, focus: e.target.value })} />
                </label>
              </div>
              <button onClick={addCommunity} className="mt-5 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Add community to local seed state</button>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold text-white">Access model notes</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                <li>Free and paid can launch before any chain logic exists.</li>
                <li>Invite-only uses the same membership engine with manual approvals.</li>
                <li>Token-gated stays visible in the product so launch sequencing stays coherent.</li>
                <li>Supabase row-level security can later enforce these same access shapes server-side.</li>
              </ul>
            </div>
          </section>
        </div>
      }
    />
  );
}
