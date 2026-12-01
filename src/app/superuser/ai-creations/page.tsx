import { AdminPage } from '@/components/bnm/admin-page';

export default function AICreationsPage() {
  return (
    <AdminPage
      eyebrow="AI Creations"
      title="Production multiplier for agents, AI media, and IP"
      intro="The deck makes AI a core growth layer, not a side feature. BNM HQ should eventually manage AI hosts, research agents, content automations, and reusable workflow IP from here."
      cards={[
        { title: 'AI media', body: 'AI anchors, voice personas, motion assets, graphics, and story assistance workflows.', meta: 'Media' },
        { title: 'Agent registry', body: 'Track which agents are enabled, what data they can touch, which tasks they run, and what approvals they require.', meta: 'Control' },
        { title: 'Prompt templates', body: 'Standardize reusable instructions for research, repackaging, ad ops, moderation, and education generation.', meta: 'Systemization' },
        { title: 'Workflow approvals', body: 'Every high-impact automation should support checkpoints, overrides, and audit logs.', meta: 'Safety' },
        { title: 'AI products', body: 'Internal tools can later become paid assistants, APIs, SaaS, or licensed workflow products.', meta: 'Revenue' },
        { title: 'AI IP', body: 'Characters, branded systems, voice identities, and automation patterns should be managed like real assets.', meta: 'Ownership' },
      ]}
      table={{
        columns: ['Workflow type', 'Purpose', 'Approval mode'],
        rows: [
          ['Research digest', 'Summarize signals and stories', 'editor review'],
          ['Content repackaging', 'Story to clip/thread/newsletter/course notes', 'approve before publish'],
          ['Advertiser onboarding', 'Standardize account intake', 'ops review'],
          ['Community moderation', 'Daily flags + summaries', 'moderator confirmation'],
        ],
      }}
    />
  );
}
