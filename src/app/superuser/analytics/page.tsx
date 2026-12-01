import { AdminPage } from '@/components/bnm/admin-page';
import { bnmRepository } from '@/lib/bnm/repository';

export default function AnalyticsPage() {
  const metrics = bnmRepository.getMetrics();

  return (
    <AdminPage
      eyebrow="Analytics"
      title="Measure the whole ecosystem, not just pageviews"
      intro="BNM analytics should tie together media attention, advertiser revenue, community retention, learning product engagement, and later token utility usage."
      cards={[
        { title: 'Audience metrics', body: 'Traffic, subscribers, watch time, listen time, social reach, and returning audience indicators.', meta: 'Media' },
        { title: 'Revenue metrics', body: 'Campaign revenue, renewals, subscriptions, education sales, and later ecosystem utility conversions.', meta: 'Commercial' },
        { title: 'Community health', body: 'New members, churn, engagement, event participation, moderation load, and resource usage.', meta: 'Retention' },
        { title: 'Education performance', body: 'Course starts, completions, credential issuance, and member learning depth.', meta: 'Learning' },
        { title: 'Workflow performance', body: 'Automation volume, approval rates, failures, and time saved.', meta: 'Operations' },
        { title: 'Token utility analytics', body: 'When live, show verified wallets, gated feature usage, and participation patterns.', meta: 'Future' },
      ]}
      table={{
        columns: ['Metric', 'Value', 'Change', 'Note'],
        rows: metrics.map((metric) => [metric.label, metric.value, metric.change, metric.note]),
      }}
    />
  );
}
