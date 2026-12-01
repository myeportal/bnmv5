import { AdminPage } from '@/components/bnm/admin-page';
import { InfoStrip, MetricGrid } from '@/components/bnm/admin-widgets';
import { chainPriorities } from '@/components/bnm/admin-config';
import { bnmRepository } from '@/lib/bnm/repository';

export default function SuperuserPage() {
  const metrics = bnmRepository.getMetrics();
  const communities = bnmRepository.getCommunities();
  const workflows = bnmRepository.getWorkflows();

  return (
    <AdminPage
      eyebrow="Overview"
      title="The BNM ecosystem at founder level"
      intro="This dashboard is designed to give you one clean view across media operations, AI creation pipelines, education products, community access, advertiser revenue, and token-gated expansion plans."
      highlights={
        <div className="space-y-4">
          <MetricGrid items={metrics} />
          <InfoStrip
            items={[
              `${communities.length} community models live in seed architecture`,
              `${workflows.length} workflow classes seeded locally`,
              'Supabase planned as drop-in backend layer later',
            ]}
          />
        </div>
      }
      cards={[
        {
          title: 'Media flywheel',
          body: 'Original reporting becomes articles, videos, audio, newsletters, social clips, and sponsor-ready surfaces. This is the audience engine described in the pitch deck.',
          meta: 'Priority',
        },
        {
          title: 'AI production layer',
          body: 'Agents, prompts, workflows, and AI personalities expand production without burying founder control. Every system still flows through approvals, logs, and operator oversight.',
          meta: 'Multiplier',
        },
        {
          title: 'Education expansion',
          body: 'Courses, credentials, and interactive learning products turn media IP into recurring product depth. This should connect naturally to communities and memberships.',
          meta: 'Monetization',
        },
        {
          title: 'Community matrix',
          body: 'BNM HQ supports free, paid, invite-only, and future token-gated communities from the same local-first access model so expansion does not require a redesign later.',
          meta: 'Confirmed',
        },
        {
          title: 'Token path',
          body: 'Polygon is the first live priority for future gated access. Base, Solana, and XRPL stay in the architecture now so multi-chain utility can be added later without rewriting the access engine.',
          meta: 'Chain plan',
        },
        {
          title: 'Founder command layer',
          body: 'The admin now has a real route structure and local data contracts, which means we can wire Supabase later without rethinking the product model.',
          meta: 'BNM HQ',
        },
      ]}
      table={{
        columns: ['Chain', 'Status', 'Reason'],
        rows: chainPriorities.map((chain) => [chain.label, chain.status, chain.detail]),
      }}
    />
  );
}
