import { AdminPage } from '@/components/bnm/admin-page';
import { InfoStrip } from '@/components/bnm/admin-widgets';
import { RecordExplorer } from '@/components/bnm/record-explorer';
import { RoleGuardNote } from '@/components/bnm/access-badges';
import { bnmRepository } from '@/lib/bnm/repository';

export function MediaAdmin() {
  const mediaAssets = bnmRepository.getMediaAssets();
  const contentSources = bnmRepository.getContentSources();
  const newsItems = bnmRepository.getNewsItems();
  const contentItems = bnmRepository.getContentItems();

  return (
    <AdminPage
      eyebrow="Media"
      title="Attention engine and RSS-driven publishing control"
      intro="BNM media now carries the local-first content ingestion rule: top crypto/blockchain feeds, source links, feed images where available, and an explicit 'unverified' label until later verification systems are added."
      highlights={
        <div className="space-y-4">
          <RoleGuardNote requiredRole="editor" scope="media.write" />
          <InfoStrip
            items={[
              `${contentSources.length} target feed sources seeded`,
              `${newsItems.length} unverified news ingestion examples`,
              `${contentItems.length} content workflow objects wired`,
            ]}
          />
        </div>
      }
      cards={[
        { title: 'RSS ingestion rule', body: 'Aggregate top 5–7 crypto/blockchain feeds with source attribution and feed images where available.', meta: 'Required' },
        { title: 'Unverified default', body: 'Feed-driven stories should be labeled unverified until editorial review or future verification rails are applied.', meta: 'Labeling' },
        { title: 'Source-first linking', body: 'Every imported item should preserve the original source link instead of pretending BNM originated the reporting.', meta: 'Trust' },
        { title: 'Workflow-aware content', body: 'Every content item now carries a workflow stage plus route intent so admin and public access logic stay aligned.', meta: 'Workflow' },
        { title: 'Editorial overlay', body: 'BNM can later add commentary, curation, summaries, and analysis on top of sourced items.', meta: 'Layering' },
        { title: 'Verifiable onchain later', body: 'The future roadmap should allow blockchain-backed content verification to evolve from this same ingestion model.', meta: 'Roadmap' },
      ]}
      table={{
        columns: ['Feed source', 'Category', 'Status', 'Default label', 'Feed URL'],
        rows: contentSources.map((source) => [source.name, source.category, source.status, source.defaultLabel, source.url]),
      }}
      footer={
        <div className="space-y-6">
          <RecordExplorer
            title="Content workflow explorer"
            description="Shared list/detail pattern for content items so we can keep expanding the editorial workflow without rewriting each admin surface."
            records={contentItems.map((item) => ({
              id: item.id,
              title: item.title,
              eyebrow: item.contentType,
              meta: item.routeIntent,
              summary: item.teaser,
              details: [
                { label: 'Workflow stage', value: item.workflowStage },
                { label: 'Access policy', value: item.accessPolicyId },
                { label: 'Verification label', value: item.verificationLabel },
                { label: 'Source', value: item.sourceName },
                { label: 'Published at', value: item.publishedAt },
                { label: 'Route intent', value: item.routeIntent },
              ],
            }))}
          />

          <section className="grid gap-6 xl:grid-cols-2">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold text-white">Local ingestion examples</h3>
              <div className="mt-4 overflow-x-auto">
                <table className="min-w-full text-left text-sm text-slate-300">
                  <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.22em] text-slate-400">
                    <tr>
                      <th className="px-4 py-3">Headline</th>
                      <th className="px-4 py-3">Source</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Image mode</th>
                    </tr>
                  </thead>
                  <tbody>
                    {newsItems.map((item) => (
                      <tr key={item.id} className="border-t border-white/8">
                        <td className="px-4 py-3">{item.headline}</td>
                        <td className="px-4 py-3">{item.source}</td>
                        <td className="px-4 py-3">{item.status}</td>
                        <td className="px-4 py-3">{item.imageMode}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold text-white">Existing BNM media surfaces</h3>
              <div className="mt-4 overflow-x-auto">
                <table className="min-w-full text-left text-sm text-slate-300">
                  <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.22em] text-slate-400">
                    <tr>
                      <th className="px-4 py-3">Title</th>
                      <th className="px-4 py-3">Format</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Distribution</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mediaAssets.map((asset) => (
                      <tr key={asset.id} className="border-t border-white/8">
                        <td className="px-4 py-3">{asset.title}</td>
                        <td className="px-4 py-3">{asset.format}</td>
                        <td className="px-4 py-3">{asset.status}</td>
                        <td className="px-4 py-3">{asset.distribution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      }
    />
  );
}
