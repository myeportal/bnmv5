import type { BnmSeed } from './types';

export const bnmSeed: BnmSeed = {
  metrics: [
    { label: 'Audience reach', value: '148K', change: '+12.4%', note: 'cross-channel monthly reach' },
    { label: 'Active advertisers', value: '24', change: '+6 pending', note: 'sponsorship accounts in pipeline' },
    { label: 'Communities', value: '12', change: '4 launching', note: 'free, paid, invite-only, token-gated' },
    { label: 'Workflow runs', value: '382', change: '97.6%', note: 'approval-safe automation success rate' },
  ],
  mediaAssets: [
    { id: 'med_1', title: 'Weekly market intelligence', format: 'article', status: 'review', owner: 'Editorial desk', distribution: 'site + newsletter' },
    { id: 'med_2', title: 'Founder interview cutdown', format: 'video', status: 'scheduled', owner: 'Video ops', distribution: 'site + YouTube + X' },
    { id: 'med_3', title: 'BNM morning briefing', format: 'audio', status: 'published', owner: 'Audio desk', distribution: 'podcast feed' },
    { id: 'med_4', title: 'Sponsor pulse', format: 'newsletter', status: 'draft', owner: 'Growth team', distribution: 'email segment' },
  ],
  advertisers: [
    { id: 'adv_1', name: 'LayerNorth', vertical: 'Infrastructure', stage: 'proposal', primaryContact: 'A. Carter', packageFocus: 'newsletter + homepage' },
    { id: 'adv_2', name: 'SignalFi', vertical: 'Trading analytics', stage: 'qualified', primaryContact: 'M. Quinn', packageFocus: 'community + video' },
    { id: 'adv_3', name: 'MintGrid', vertical: 'NFT tooling', stage: 'active', primaryContact: 'J. Ortiz', packageFocus: 'sponsored report' },
  ],
  campaigns: [
    { id: 'cmp_1', name: 'Q1 Ecosystem Spotlight', advertiser: 'MintGrid', status: 'live', channel: 'report + homepage', nextAction: 'performance snapshot Friday' },
    { id: 'cmp_2', name: 'Builder Series Launch', advertiser: 'LayerNorth', status: 'review', channel: 'newsletter + feature slot', nextAction: 'founder sign-off' },
    { id: 'cmp_3', name: 'Alpha Room Sponsorship', advertiser: 'SignalFi', status: 'scheduled', channel: 'community placement', nextAction: 'creative handoff' },
  ],
  communities: [
    { id: 'com_1', name: 'BNM Open Wire', access: 'free', members: 820, owner: 'Community desk', focus: 'news and growth funnel' },
    { id: 'com_2', name: 'BNM Pro Circle', access: 'paid', members: 214, owner: 'Founder office', focus: 'premium insights' },
    { id: 'com_3', name: 'BNM Partner Room', access: 'invite-only', members: 48, owner: 'Partnerships', focus: 'deal flow and alliances' },
    { id: 'com_4', name: 'BNM Token Gate', access: 'token-gated', members: 0, owner: 'BNM HQ', focus: 'future Polygon utility access' },
  ],
  members: [
    { id: 'mem_1', name: 'Founding Father', role: 'superuser', access: 'global access', walletStatus: 'verified', community: 'BNM HQ' },
    { id: 'mem_2', name: 'Editorial Lead', role: 'editor', access: 'media + education', walletStatus: 'unlinked', community: 'BNM Open Wire' },
    { id: 'mem_3', name: 'Partner Manager', role: 'admin', access: 'advertisers + campaigns', walletStatus: 'linked', community: 'BNM Partner Room' },
    { id: 'mem_4', name: 'Pro Member Sample', role: 'member', access: 'paid access', walletStatus: 'linked', community: 'BNM Pro Circle' },
  ],
  tokenRules: [
    { id: 'tok_1', area: 'Community entry', chain: 'polygon', status: 'planned', rule: 'Hold qualifying BNM asset for gated room access after launch.' },
    { id: 'tok_2', area: 'Course perks', chain: 'polygon', status: 'draft-policy', rule: 'Token holders unlock select premium modules later.' },
    { id: 'tok_3', area: 'Cross-chain reserve', chain: 'base', status: 'ready-later', rule: 'EVM adapter reserved for expansion.' },
    { id: 'tok_4', area: 'Cross-chain reserve', chain: 'solana', status: 'ready-later', rule: 'Separate wallet adapter planned.' },
  ],
  workflows: [
    { id: 'wf_1', name: 'Story repackager', owner: 'Content ops', cadence: 'on publish', approvalMode: 'approve before distribution', lastRun: '2h ago' },
    { id: 'wf_2', name: 'Sponsor onboarding', owner: 'Ad ops', cadence: 'manual launch', approvalMode: 'ops review', lastRun: 'yesterday' },
    { id: 'wf_3', name: 'Community digest', owner: 'Community ops', cadence: 'daily', approvalMode: 'moderator confirmation', lastRun: '6h ago' },
  ],
  courses: [
    { id: 'edu_1', title: 'Blockchain Fundamentals', format: 'course', status: 'outline', source: 'BNM research archive' },
    { id: 'edu_2', title: 'AI Media Operator', format: 'credential', status: 'building', source: 'AI creations workflows' },
    { id: 'edu_3', title: 'BNM Pro Library', format: 'membership', status: 'ready', source: 'premium reports and explainers' },
  ],
  mintProtocolContracts: [
    { id: 'mpc_1', name: 'BNMAssetV1', kind: 'erc721-asset', summary: 'User-owned ERC-721 asset primitive with immutable content-hash records for article, media, or creative mint flows.', status: 'app-modeled', nextStep: 'Promote compiled ABI output into live wallet-driven mint flows.' },
    { id: 'mpc_2', name: 'BNMCollectionV1', kind: 'erc721-collection', summary: 'Collection contract for grouping BNM creator releases and campaign drops with lightweight metadata.', status: 'app-modeled', nextStep: 'Wire collection reads into future creator and access screens.' },
    { id: 'mpc_3', name: 'BNMCollectionFactoryV1', kind: 'erc721-factory', summary: 'Standardized factory that deploys creator collection contracts, present in the embedded upgrade even though the attached zip did not ship it.', status: 'starter-imported', nextStep: 'Promote factory deployment flow into the Amoy rollout checklist.' },
    { id: 'mpc_4', name: 'BNMTokenV1', kind: 'erc20-token', summary: 'Fixed-supply creator token primitive intended for utility and creator participation, not speculative platform-token behavior.', status: 'app-modeled', nextStep: 'Map token utility rules to real ownership after wallet auth lands.' },
    { id: 'mpc_5', name: 'BNMTokenFactoryV1', kind: 'erc20-factory', summary: 'Factory for standardized creator-token launches so each drop does not require ad hoc deployment logic.', status: 'starter-imported', nextStep: 'Lock metadata conventions and deployment parameters for Amoy.' },
    { id: 'mpc_6', name: 'BNMRegistryV1', kind: 'registry', summary: 'BNM-level registry for asset references and offchain metadata pointers that will power future Asset Passport views.', status: 'deploy-next', nextStep: 'Swap the manifest-driven registry scaffold to live Amoy reads after deployment.' },
  ],
  mintProtocolWorkstreams: [
    { id: 'mpw_1', label: 'Starter embedded in repo', status: 'done', detail: 'The Polygon starter now lives under BNMDaily-build-workspace with docs, tests, deployment templates, and solc/validation scripts.', proof: 'BNMDaily-build-workspace/bnm-mint-protocol-polygon-starter-v1' },
    { id: 'mpw_2', label: 'Public Mint Studio route', status: 'done', detail: 'BNMv5 now exposes the protocol story in the public app instead of burying it in a zip attachment.', proof: 'src/app/mint-studio/page.tsx' },
    { id: 'mpw_3', label: 'Founder readiness route', status: 'done', detail: 'HQ now tracks contract coverage, deployment handoff, and the next execution pass for Polygon.', proof: 'src/app/superuser/mint-studio/page.tsx' },
    { id: 'mpw_4', label: 'Forge validation', status: 'blocked-by-foundry', detail: 'The starter ships Foundry tests, but this host still lacks forge so the suite cannot be executed until Foundry is installed.', proof: 'forge --version -> not found' },
    { id: 'mpw_5', label: 'Amoy deployment handoff', status: 'ready-next', detail: 'Amoy manifest templates, env examples, and deployment notes now exist and should be replaced with real addresses once the contract pass is executed.', proof: 'deployments/amoy/deployment-manifest.template.json' },
  ],
  mintProtocolReadiness: [
    { id: 'mpr_1', label: 'Contracts modeled', value: '6 surfaces' },
    { id: 'mpr_2', label: 'Compiled artifacts', value: '6 contracts ready' },
    { id: 'mpr_3', label: 'Manifest adapter', value: 'wired in app' },
    { id: 'mpr_4', label: 'Forge host status', value: 'still needed' },
  ],
  contentSources: [
    { id: 'src_1', name: 'CoinDesk', category: 'rss', url: 'https://www.coindesk.com/arc/outboundfeeds/rss/', status: 'active', defaultLabel: 'unverified' },
    { id: 'src_2', name: 'Cointelegraph', category: 'rss', url: 'https://cointelegraph.com/rss', status: 'active', defaultLabel: 'unverified' },
    { id: 'src_3', name: 'The Block', category: 'rss', url: 'https://www.theblock.co/rss.xml', status: 'active', defaultLabel: 'unverified' },
    { id: 'src_4', name: 'Decrypt', category: 'rss', url: 'https://decrypt.co/feed', status: 'active', defaultLabel: 'unverified' },
    { id: 'src_5', name: 'Bitcoin Magazine', category: 'rss', url: 'https://bitcoinmagazine.com/.rss/full/', status: 'active', defaultLabel: 'unverified' },
    { id: 'src_6', name: 'CryptoSlate', category: 'rss', url: 'https://cryptoslate.com/feed/', status: 'active', defaultLabel: 'unverified' },
    { id: 'src_7', name: 'BeInCrypto', category: 'rss', url: 'https://beincrypto.com/feed/', status: 'planned', defaultLabel: 'unverified' },
  ],
  newsItems: [
    { id: 'news_1', headline: 'Cross-market morning digest pipeline', source: 'CoinDesk', status: 'unverified', imageMode: 'feed-image', linkMode: 'source-link' },
    { id: 'news_2', headline: 'ETF and macro coverage shortlist', source: 'The Block', status: 'unverified', imageMode: 'feed-image', linkMode: 'source-link' },
    { id: 'news_3', headline: 'Builder ecosystem trend watch', source: 'Decrypt', status: 'unverified', imageMode: 'manual-fallback', linkMode: 'source-link' },
  ],
  accessPolicies: [
    { id: 'policy_1', name: 'Rolling 24h premium window', windowType: 'paid_until_delay', delayHours: 24, fallbackAccess: 'free' },
    { id: 'policy_2', name: 'Members only special reports', windowType: 'members_only', delayHours: 0, fallbackAccess: 'paid' },
  ],
  contentItems: [
    { id: 'content_1', title: 'Hourly Crypto Market Pulse', slug: 'hourly-crypto-market-pulse', publishedAt: '2026-11-13T10:00:00Z', contentType: 'digest', accessPolicyId: 'policy_1', teaser: 'Today-only premium rolling update.', status: 'published', sourceName: 'BNM Desk + RSS blend', verificationLabel: 'unverified', workflowStage: 'published', routeIntent: 'premium' },
    { id: 'content_2', title: 'Yesterday DeFi Movers Roundup', slug: 'yesterday-defi-movers-roundup', publishedAt: '2026-11-12T10:00:00Z', contentType: 'article', accessPolicyId: 'policy_1', teaser: 'Aged into the free archive after 24 hours.', status: 'published', sourceName: 'CoinDesk', verificationLabel: 'unverified', workflowStage: 'published', routeIntent: 'archive' },
    { id: 'content_3', title: 'Premium ETF Closing Notes', slug: 'premium-etf-closing-notes', publishedAt: '2026-11-13T01:00:00Z', contentType: 'article', accessPolicyId: 'policy_2', teaser: 'Members-only closeout note.', status: 'published', sourceName: 'BNM Desk', verificationLabel: 'unverified', workflowStage: 'published', routeIntent: 'members_only' },
  ],
  offers: [
    { id: 'offer_1', code: 'day_pass_24h', name: '24-Hour Access Pass', priceUsdCents: 100, durationHours: 24, grantsEntitlement: 'bnm_premium', active: true },
    { id: 'offer_2', code: 'monthly', name: 'Monthly BNM Access', priceUsdCents: 900, durationDays: 30, grantsEntitlement: 'bnm_premium', active: true },
    { id: 'offer_3', code: 'yearly', name: 'Annual BNM Access', priceUsdCents: 8500, durationDays: 365, grantsEntitlement: 'bnm_premium', active: true },
  ],
  entitlements: [
    { id: 'ent_1', memberId: 'mem_4', memberName: 'Pro Member Sample', kind: 'subscription', accessScope: 'bnm_premium', startsAt: '2026-11-01T00:00:00Z', endsAt: '2026-12-01T00:00:00Z', sourceOfferId: 'offer_2', status: 'active' },
    { id: 'ent_2', memberId: 'mem_2', memberName: 'Editorial Lead', kind: 'comp', accessScope: 'bnm_premium', startsAt: '2026-11-01T00:00:00Z', endsAt: '2027-11-01T00:00:00Z', sourceOfferId: 'offer_3', status: 'active' },
  ],
  rewardEvents: [
    { id: 'rew_1', memberName: 'Pro Member Sample', type: 'share_signup', points: 50, status: 'approved', note: 'Referral signup from X share' },
    { id: 'rew_2', memberName: 'Community Scout', type: 'share_click', points: 10, status: 'pending', note: 'Tracking click burst from Telegram share' },
    { id: 'rew_3', memberName: 'Founding Father', type: 'bonus_grant', points: 100, status: 'approved', note: 'Seeded founder promo balance' },
  ],

  walletConnectionOptions: [
    { id: 'wallet_1', provider: 'metamask', label: 'MetaMask', supportedChains: ['polygon', 'base'], status: 'wireframe-ready' },
    { id: 'wallet_2', provider: 'walletconnect', label: 'WalletConnect', supportedChains: ['polygon', 'base'], status: 'wireframe-ready' },
    { id: 'wallet_3', provider: 'coinbase', label: 'Coinbase Wallet', supportedChains: ['polygon', 'base'], status: 'planned' },
  ],
  cryptoPaymentOptions: [
    { id: 'crypto_1', offerCode: 'day_pass_24h', chain: 'polygon', asset: 'USDC', amountDisplay: '1.00 USDC', settlementMode: 'manual-renewal', status: 'ready-wireframe' },
    { id: 'crypto_2', offerCode: 'monthly', chain: 'polygon', asset: 'USDC', amountDisplay: '9.00 USDC', settlementMode: 'manual-renewal', status: 'ready-wireframe' },
    { id: 'crypto_3', offerCode: 'yearly', chain: 'polygon', asset: 'USDC', amountDisplay: '85.00 USDC', settlementMode: 'manual-renewal', status: 'ready-wireframe' },
  ],
  checkoutRails: [
    { id: 'rail_1', offerCode: 'day_pass_24h', provider: 'stripe', label: 'Stripe checkout', status: 'ready-wireframe', appliesTo: 'paid_access', note: 'Card checkout for day pass and future product upsells.' },
    { id: 'rail_2', offerCode: 'monthly', provider: 'stripe', label: 'Stripe subscription', status: 'ready-wireframe', appliesTo: 'paid_access', note: 'Recurring-style monthly access path and future upgraded products.' },
    { id: 'rail_3', offerCode: 'yearly', provider: 'stripe', label: 'Stripe annual checkout', status: 'ready-wireframe', appliesTo: 'paid_access', note: 'Annual access and premium bundle sales.' },
    { id: 'rail_4', offerCode: 'day_pass_24h', provider: 'crypto', label: 'Polygon wallet pay', chain: 'polygon', asset: 'USDC', status: 'pending-addresses', appliesTo: 'paid_access', note: 'Crypto acceptance pending founder-provided receiving addresses.' },
    { id: 'rail_5', offerCode: 'monthly', provider: 'crypto', label: 'Polygon wallet pay', chain: 'polygon', asset: 'USDC', status: 'pending-addresses', appliesTo: 'paid_access', note: 'Manual-renewal crypto subscription path pending addresses.' },
    { id: 'rail_6', offerCode: 'yearly', provider: 'crypto', label: 'Polygon wallet pay', chain: 'polygon', asset: 'USDC', status: 'pending-addresses', appliesTo: 'future_sales_products', note: 'Annual access and future upgraded sales products via crypto.' },
  ],
  permissionRules: [
    { id: 'perm_1', scope: 'media.write', label: 'Publish and edit media', superuser: true, admin: true, editor: true, advertiser: false, community_owner: false, moderator: false, member: false },
    { id: 'perm_2', scope: 'communities.manage', label: 'Create and manage communities', superuser: true, admin: true, editor: false, advertiser: false, community_owner: true, moderator: false, member: false },
    { id: 'perm_3', scope: 'members.manage', label: 'Manage members and roles', superuser: true, admin: true, editor: false, advertiser: false, community_owner: false, moderator: false, member: false },
    { id: 'perm_4', scope: 'campaigns.manage', label: 'Manage advertisers and campaigns', superuser: true, admin: true, editor: false, advertiser: true, community_owner: false, moderator: false, member: false },
    { id: 'perm_5', scope: 'token.manage', label: 'Manage token utility rules', superuser: true, admin: false, editor: false, advertiser: false, community_owner: false, moderator: false, member: false },
    { id: 'perm_6', scope: 'settings.manage', label: 'Manage system settings and flags', superuser: true, admin: false, editor: false, advertiser: false, community_owner: false, moderator: false, member: false },
  ],
  featureFlags: [
    { id: 'flag_1', key: 'bnm.token_gate_polygon', description: 'Enable Polygon-first gated access when launch is ready.', status: 'planned' },
    { id: 'flag_2', key: 'bnm.rss_ingestion_live', description: 'Switch from seeded feed data to live feed ingestion.', status: 'planned' },
    { id: 'flag_3', key: 'bnm.rewards_share_loop', description: 'Activate post-signup social share reward loop.', status: 'internal-only' },
    { id: 'flag_4', key: 'bnm.verifiable_onchain', description: 'Future blockchain-backed content verification layer.', status: 'planned' },
  ],
  integrations: [
    { id: 'int_1', name: 'Supabase Auth', purpose: 'users, roles, sessions', status: 'next-up' },
    { id: 'int_2', name: 'Supabase Postgres', purpose: 'entity persistence', status: 'next-up' },
    { id: 'int_3', name: 'Supabase Storage', purpose: 'media and creative assets', status: 'planned' },
    { id: 'int_4', name: 'Polygon adapter', purpose: 'manifest-driven wallet + registry read scaffold for token-gated access', status: 'next-up' },
  ],
};
