import { AdminPage } from '@/components/bnm/admin-page';
import { bnmRepository } from '@/lib/bnm/repository';

export default function TokenPage() {
  const tokenRules = bnmRepository.getTokenRules();

  return (
    <AdminPage
      eyebrow="BNM Token"
      title="Utility, access, and future chain-aware membership"
      intro="The deck makes the token a utility layer over the ecosystem, not the ecosystem itself. This admin area should manage access, participation, and benefits without turning into a speculative dashboard. The new Mint Studio route now gives this utility plan a concrete Polygon protocol slice behind it."
      cards={[
        { title: 'Utility definition', body: 'Document exactly what the token unlocks across communities, experiences, education, and participation.', meta: 'Clarity' },
        { title: 'Polygon-first gating', body: 'First launch path for future gated access, now paired with a concrete Mint Studio protocol starter inside the repo.', meta: 'V1' },
        { title: 'Access rule builder', body: 'Design rules such as minimum holdings, collection ownership, duration, or eligibility-based perks.', meta: 'Rules' },
        { title: 'Participation programs', body: 'Structure non-speculative participation rewards or contribution-linked utility.', meta: 'Programs' },
        { title: 'Multi-chain reserve', body: 'Keep adapter room for Base, Solana, and XRPL without hardwiring them into the first release.', meta: 'Architecture' },
        { title: 'Legal + disclosure state', body: 'Track where utility definitions, disclaimers, and reviews stand before launch.', meta: 'Compliance' },
      ]}
      table={{
        columns: ['Utility area', 'Chain', 'Status', 'Rule'],
        rows: tokenRules.map((rule) => [rule.area, rule.chain, rule.status, rule.rule]),
      }}
    />
  );
}
