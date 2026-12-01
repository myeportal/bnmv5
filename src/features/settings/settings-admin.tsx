import { AdminPage } from '@/components/bnm/admin-page';
import { InfoStrip } from '@/components/bnm/admin-widgets';
import { RoleGuardNote } from '@/components/bnm/access-badges';
import { bnmRepository } from '@/lib/bnm/repository';

export function SettingsAdmin() {
  const permissionRules = bnmRepository.getPermissionRules();
  const featureFlags = bnmRepository.getFeatureFlags();
  const integrations = bnmRepository.getIntegrations();

  return (
    <AdminPage
      eyebrow="Settings"
      title="System governance, permissions, and launch controls"
      intro="This settings slice turns BNM HQ governance into something concrete: role scopes, feature flags, integration readiness, and explicit launch-control surfaces for the funnel, token utility, and content system."
      highlights={
        <div className="space-y-4">
          <RoleGuardNote requiredRole="superuser" scope="settings.manage" />
          <InfoStrip items={[
            `${permissionRules.length} permission scopes seeded`,
            `${featureFlags.length} feature flags modeled`,
            `${integrations.length} integration tracks reserved`,
          ]} />
        </div>
      }
      cards={[
        { title: 'RBAC matrix', body: 'Superuser, admin, editor, advertiser, community owner, moderator, and member access can now be reasoned about in one place.', meta: 'Control' },
        { title: 'Feature flags', body: 'Soft-launch risky or unfinished systems like live RSS ingestion, share rewards, or token gating without redesigning the product.', meta: 'Safety' },
        { title: 'Supabase later', body: 'The permission and settings model exists before infrastructure wiring so auth migration stays clean.', meta: 'Adapter-ready' },
        { title: 'Verifiable onchain reserve', body: 'The roadmap concept now belongs in product governance, not just notes.', meta: 'Roadmap' },
        { title: 'Token utility boundaries', body: 'In-house utility and access logic can remain explicit and separate from speculative language.', meta: 'Policy' },
        { title: 'Launch sequencing', body: 'Paid access, RSS ingestion, rewards, and later chain utility can be turned on intentionally instead of all at once.', meta: 'Phasing' },
      ]}
      footer={
        <section className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-semibold text-white">Permission matrix</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-300">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.18em] text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Scope</th>
                    <th className="px-4 py-3">Super</th>
                    <th className="px-4 py-3">Admin</th>
                    <th className="px-4 py-3">Editor</th>
                    <th className="px-4 py-3">Advertiser</th>
                    <th className="px-4 py-3">Owner</th>
                    <th className="px-4 py-3">Mod</th>
                    <th className="px-4 py-3">Member</th>
                  </tr>
                </thead>
                <tbody>
                  {permissionRules.map((rule) => (
                    <tr key={rule.id} className="border-t border-white/8">
                      <td className="px-4 py-3">
                        <div className="font-medium text-white">{rule.scope}</div>
                        <div className="text-xs text-slate-400">{rule.label}</div>
                      </td>
                      <td className="px-4 py-3">{rule.superuser ? '✓' : '—'}</td>
                      <td className="px-4 py-3">{rule.admin ? '✓' : '—'}</td>
                      <td className="px-4 py-3">{rule.editor ? '✓' : '—'}</td>
                      <td className="px-4 py-3">{rule.advertiser ? '✓' : '—'}</td>
                      <td className="px-4 py-3">{rule.community_owner ? '✓' : '—'}</td>
                      <td className="px-4 py-3">{rule.moderator ? '✓' : '—'}</td>
                      <td className="px-4 py-3">{rule.member ? '✓' : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-semibold text-white">Feature flags</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-300">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.18em] text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Flag</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {featureFlags.map((flag) => (
                    <tr key={flag.id} className="border-t border-white/8">
                      <td className="px-4 py-3 font-medium text-white">{flag.key}</td>
                      <td className="px-4 py-3">{flag.description}</td>
                      <td className="px-4 py-3">{flag.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 xl:col-span-2">
            <h3 className="text-xl font-semibold text-white">Integration readiness</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-slate-300">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.18em] text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Integration</th>
                    <th className="px-4 py-3">Purpose</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {integrations.map((integration) => (
                    <tr key={integration.id} className="border-t border-white/8">
                      <td className="px-4 py-3 font-medium text-white">{integration.name}</td>
                      <td className="px-4 py-3">{integration.purpose}</td>
                      <td className="px-4 py-3">{integration.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      }
    />
  );
}
