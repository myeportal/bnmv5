import { AdminPage } from '@/components/bnm/admin-page';
import { bnmRepository } from '@/lib/bnm/repository';

export default function AgentsPage() {
  const workflows = bnmRepository.getWorkflows();

  return (
    <AdminPage
      eyebrow="Agents / Workflows"
      title="Internal leverage layer for research, publishing, operations, and growth"
      intro="This area is where BNM HQ can eventually expose skills, tools, agents, and workflow runs in a controlled operator-grade way."
      cards={[
        { title: 'Skills registry', body: 'Track reusable specialist capabilities available to the platform.', meta: 'Catalog' },
        { title: 'Tool access', body: 'Define which roles or workflows can trigger which operational tools.', meta: 'Permissions' },
        { title: 'Agent library', body: 'Manage research, content, growth, moderation, and ops agents.', meta: 'Agents' },
        { title: 'Workflow runs', body: 'Inspect automations, statuses, approvals, failures, and outputs.', meta: 'Execution' },
        { title: 'Scheduled tasks', body: 'Future cron-like operational workflows for publishing, monitoring, and internal upkeep.', meta: 'Automation' },
        { title: 'Audit logs', body: 'Every powerful action should have visible history and safe review paths.', meta: 'Control' },
      ]}
      table={{
        columns: ['Workflow', 'Owner', 'Cadence', 'Approval', 'Last run'],
        rows: workflows.map((workflow) => [workflow.name, workflow.owner, workflow.cadence, workflow.approvalMode, workflow.lastRun]),
      }}
    />
  );
}
