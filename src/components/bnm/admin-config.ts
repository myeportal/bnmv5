export type AdminNavItem = {
  label: string;
  href: string;
  description: string;
};

export const adminNav: AdminNavItem[] = [
  { label: 'Overview', href: '/superuser', description: 'Founder command center' },
  { label: 'Media', href: '/superuser/media', description: 'Newsroom, video, audio, publishing' },
  { label: 'Access & Offers', href: '/superuser/access', description: 'Paywall windows, passes, subscriptions, rewards' },
  { label: 'AI Creations', href: '/superuser/ai-creations', description: 'Agents, AI media, AI IP, product workflows' },
  { label: 'Education', href: '/superuser/education', description: 'Courses, credentials, learning products' },
  { label: 'Communities', href: '/superuser/communities', description: 'Free, paid, invite-only, token-gated spaces' },
  { label: 'Advertisers', href: '/superuser/advertisers', description: 'Sponsorship CRM and account management' },
  { label: 'Campaigns', href: '/superuser/campaigns', description: 'Placements, approvals, flighting, reports' },
  { label: 'Members', href: '/superuser/members', description: 'Identity, wallets, roles, access' },
  { label: 'Mint Studio', href: '/superuser/mint-studio', description: 'Polygon starter, contracts, deployment readiness' },
  { label: 'BNM Token', href: '/superuser/bnm-token', description: 'Utility, access rules, chain adapters' },
  { label: 'Agents / Workflows', href: '/superuser/agents', description: 'Skills, tools, automation control' },
  { label: 'Analytics', href: '/superuser/analytics', description: 'Audience, revenue, community, token metrics' },
  { label: 'Settings', href: '/superuser/settings', description: 'RBAC, feature flags, integrations, audit' },
];

export const chainPriorities = [
  { label: 'Polygon', status: 'V1 priority', detail: 'first token-gated access network' },
  { label: 'Base', status: 'Ready next', detail: 'EVM expansion after first live rollout' },
  { label: 'Solana', status: 'Adapter later', detail: 'separate wallet/asset adapter path' },
  { label: 'XRPL', status: 'Future utility rail', detail: 'specialized non-EVM access logic' },
];
