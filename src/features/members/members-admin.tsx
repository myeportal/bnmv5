'use client';

import { useMemo, useState } from 'react';
import { AdminPage } from '@/components/bnm/admin-page';
import { InfoStrip } from '@/components/bnm/admin-widgets';
import { RecordExplorer } from '@/components/bnm/record-explorer';
import { RoleGuardNote } from '@/components/bnm/access-badges';
import { bnmRepository } from '@/lib/bnm/repository';
import type { Member, Role } from '@/lib/bnm/types';

const roleOptions: Role[] = ['superuser', 'admin', 'editor', 'advertiser', 'community_owner', 'moderator', 'member'];

export function MembersAdmin() {
  const seeded = bnmRepository.getMembers();
  const [members, setMembers] = useState<Member[]>(seeded);
  const [form, setForm] = useState({
    name: '',
    role: 'member' as Role,
    access: 'standard access',
    walletStatus: 'unlinked' as Member['walletStatus'],
    community: 'BNM Open Wire',
  });

  const counts = useMemo(() => {
    return {
      total: members.length,
      verified: members.filter((member) => member.walletStatus === 'verified').length,
      staff: members.filter((member) => ['superuser', 'admin', 'editor'].includes(member.role)).length,
    };
  }, [members]);

  function addMember() {
    if (!form.name.trim()) return;
    const next: Member = {
      id: `mem_${members.length + 1}`,
      name: form.name.trim(),
      role: form.role,
      access: form.access.trim(),
      walletStatus: form.walletStatus,
      community: form.community.trim(),
    };
    setMembers([next, ...members]);
    setForm({ name: '', role: 'member', access: 'standard access', walletStatus: 'unlinked', community: 'BNM Open Wire' });
  }

  return (
    <AdminPage
      eyebrow="Members"
      title="Unified identity, roles, access, and wallets"
      intro="This is now a local-first working admin slice. The table is backed by a repository seed and the create form demonstrates the shape we can later persist through Supabase."
      highlights={
        <div className="space-y-4">
          <RoleGuardNote requiredRole="admin" scope="members.manage" />
          <InfoStrip items={[`${counts.total} members in local seed`, `${counts.staff} staff roles`, `${counts.verified} verified wallets`]} />
        </div>
      }
      cards={[
        { title: 'User directory', body: 'Central profile for members, staff, community owners, advertisers, and admins.', meta: 'Identity' },
        { title: 'Role matrix', body: 'Superuser, admin, editor, advertiser, community owner, moderator, member, and future token roles.', meta: 'RBAC' },
        { title: 'Wallet connections', body: 'Wallet status is modeled now so Polygon-first token gating can plug in later.', meta: 'Web3' },
      ]}
      table={{
        columns: ['Member', 'Role', 'Access', 'Wallet', 'Community'],
        rows: members.map((member) => [member.name, member.role, member.access, member.walletStatus, member.community]),
      }}
      footer={
        <div className="space-y-6">
          <RecordExplorer
            title="Member detail explorer"
            description="Reusable list/detail behavior for identities, roles, wallets, and access context. This same pattern can later support deeper audit, entitlement, and support views."
            records={members.map((member) => ({
              id: member.id,
              title: member.name,
              eyebrow: member.role,
              meta: member.walletStatus,
              summary: `${member.access} · ${member.community}`,
              details: [
                { label: 'Role', value: member.role },
                { label: 'Access', value: member.access },
                { label: 'Wallet status', value: member.walletStatus },
                { label: 'Community', value: member.community },
              ],
            }))}
          />

          <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold text-white">Create member</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Name</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Role</span>
                  <select className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Role })}>
                    {roleOptions.map((role) => <option key={role} value={role}>{role}</option>)}
                  </select>
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Access</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.access} onChange={(e) => setForm({ ...form, access: e.target.value })} />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Wallet status</span>
                  <select className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.walletStatus} onChange={(e) => setForm({ ...form, walletStatus: e.target.value as Member['walletStatus'] })}>
                    {['unlinked', 'linked', 'verified'].map((status) => <option key={status} value={status}>{status}</option>)}
                  </select>
                </label>
                <label className="space-y-2 text-sm text-slate-300 md:col-span-2">
                  <span>Default community</span>
                  <input className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none" value={form.community} onChange={(e) => setForm({ ...form, community: e.target.value })} />
                </label>
              </div>
              <button onClick={addMember} className="mt-5 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Add member to local seed state</button>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold text-white">Why this slice matters first</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                <li>RBAC starts here and informs every later admin surface.</li>
                <li>Wallet readiness can be modeled before chain launch.</li>
                <li>Supabase auth can later map directly into these shapes.</li>
                <li>Community and token access rules depend on this identity layer.</li>
              </ul>
            </div>
          </section>
        </div>
      }
    />
  );
}
