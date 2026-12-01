export type Role = 'superuser' | 'admin' | 'editor' | 'advertiser' | 'community_owner' | 'moderator' | 'member';

export type CommunityAccess = 'free' | 'paid' | 'invite-only' | 'token-gated';

export type ChainKey = 'polygon' | 'base' | 'solana' | 'xrpl';

export type StatusTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export type DashboardMetric = {
  label: string;
  value: string;
  change: string;
  note: string;
};

export type ContentSource = {
  id: string;
  name: string;
  category: 'rss';
  url: string;
  status: 'active' | 'planned';
  defaultLabel: 'unverified';
};

export type NewsIngestionItem = {
  id: string;
  headline: string;
  source: string;
  status: 'unverified' | 'verified-later';
  imageMode: 'feed-image' | 'manual-fallback';
  linkMode: 'source-link';
};


export type WalletProvider = 'metamask' | 'walletconnect' | 'coinbase';

export type CryptoPaymentOption = {
  id: string;
  offerCode: 'day_pass_24h' | 'monthly' | 'yearly';
  chain: ChainKey;
  asset: 'USDC' | 'MATIC' | 'POL';
  amountDisplay: string;
  settlementMode: 'manual-renewal';
  status: 'ready-wireframe' | 'planned';
};


export type CheckoutRail = {
  id: string;
  offerCode: 'day_pass_24h' | 'monthly' | 'yearly';
  provider: 'stripe' | 'crypto';
  label: string;
  chain?: ChainKey;
  asset?: 'USDC' | 'MATIC' | 'POL';
  status: 'ready-wireframe' | 'pending-addresses' | 'planned';
  appliesTo: 'paid_access' | 'future_sales_products';
  note: string;
};
export type WalletConnectionOption = {
  id: string;
  provider: WalletProvider;
  label: string;
  supportedChains: ChainKey[];
  status: 'wireframe-ready' | 'planned';
};
export type AccessPolicy = {
  id: string;
  name: string;
  windowType: 'paid_until_delay' | 'free_after_delay' | 'members_only';
  delayHours: number;
  fallbackAccess: 'free' | 'paid';
};

export type ContentWorkflowStage = 'ingested' | 'editor_review' | 'scheduled' | 'published';

export type ContentItem = {
  id: string;
  title: string;
  slug: string;
  publishedAt: string;
  contentType: 'article' | 'video' | 'audio' | 'digest';
  accessPolicyId: string;
  teaser: string;
  status: 'draft' | 'scheduled' | 'published';
  sourceName: string;
  verificationLabel: 'unverified';
  workflowStage: ContentWorkflowStage;
  routeIntent: 'archive' | 'premium' | 'members_only';
};

export type Offer = {
  id: string;
  code: 'day_pass_24h' | 'monthly' | 'yearly';
  name: string;
  priceUsdCents: number;
  durationHours?: number;
  durationDays?: number;
  grantsEntitlement: 'bnm_premium';
  active: boolean;
};

export type Entitlement = {
  id: string;
  memberId: string;
  memberName: string;
  kind: 'pass' | 'subscription' | 'comp' | 'reward';
  accessScope: 'bnm_premium';
  startsAt: string;
  endsAt: string;
  sourceOfferId: string;
  status: 'active' | 'expired' | 'scheduled';
};

export type RewardEvent = {
  id: string;
  memberName: string;
  type: 'signup' | 'share_click' | 'share_signup' | 'purchase' | 'bonus_grant';
  points: number;
  status: 'pending' | 'approved';
  note: string;
};

export type MediaAsset = {
  id: string;
  title: string;
  format: 'article' | 'video' | 'audio' | 'newsletter' | 'report';
  status: 'draft' | 'review' | 'scheduled' | 'published';
  owner: string;
  distribution: string;
};

export type Advertiser = {
  id: string;
  name: string;
  vertical: string;
  stage: 'prospect' | 'qualified' | 'proposal' | 'contracted' | 'active';
  primaryContact: string;
  packageFocus: string;
};

export type Campaign = {
  id: string;
  name: string;
  advertiser: string;
  status: 'review' | 'scheduled' | 'live' | 'completed';
  channel: string;
  nextAction: string;
};

export type Community = {
  id: string;
  name: string;
  access: CommunityAccess;
  members: number;
  owner: string;
  focus: string;
};

export type Member = {
  id: string;
  name: string;
  role: Role;
  access: string;
  walletStatus: 'unlinked' | 'linked' | 'verified';
  community: string;
};

export type TokenRule = {
  id: string;
  area: string;
  chain: ChainKey;
  status: 'planned' | 'ready-later' | 'draft-policy';
  rule: string;
};

export type MintProtocolContract = {
  id: string;
  name: string;
  kind: 'erc721-asset' | 'erc721-collection' | 'erc721-factory' | 'erc20-token' | 'erc20-factory' | 'registry';
  summary: string;
  status: 'starter-imported' | 'app-modeled' | 'deploy-next';
  nextStep: string;
};

export type MintProtocolWorkstream = {
  id: string;
  label: string;
  status: 'done' | 'ready-next' | 'blocked-by-foundry';
  detail: string;
  proof: string;
};

export type MintProtocolReadiness = {
  id: string;
  label: string;
  value: string;
};

export type Workflow = {
  id: string;
  name: string;
  owner: string;
  cadence: string;
  approvalMode: string;
  lastRun: string;
};

export type Course = {
  id: string;
  title: string;
  format: 'course' | 'credential' | 'membership' | 'game';
  status: 'outline' | 'building' | 'ready';
  source: string;
};

export type Integration = {
  id: string;
  name: string;
  purpose: string;
  status: 'planned' | 'local-first' | 'next-up';
};

export type PermissionRule = {
  id: string;
  scope: string;
  label: string;
  superuser: boolean;
  admin: boolean;
  editor: boolean;
  advertiser: boolean;
  community_owner: boolean;
  moderator: boolean;
  member: boolean;
};

export type FeatureFlag = {
  id: string;
  key: string;
  description: string;
  status: 'enabled' | 'planned' | 'internal-only';
};

export type BnmSeed = {
  metrics: DashboardMetric[];
  mediaAssets: MediaAsset[];
  advertisers: Advertiser[];
  campaigns: Campaign[];
  communities: Community[];
  members: Member[];
  tokenRules: TokenRule[];
  workflows: Workflow[];
  courses: Course[];
  mintProtocolContracts: MintProtocolContract[];
  mintProtocolWorkstreams: MintProtocolWorkstream[];
  mintProtocolReadiness: MintProtocolReadiness[];
  integrations: Integration[];
  contentSources: ContentSource[];
  newsItems: NewsIngestionItem[];
  accessPolicies: AccessPolicy[];
  contentItems: ContentItem[];
  offers: Offer[];
  entitlements: Entitlement[];
  rewardEvents: RewardEvent[];
  permissionRules: PermissionRule[];
  featureFlags: FeatureFlag[];
  walletConnectionOptions: WalletConnectionOption[];
  cryptoPaymentOptions: CryptoPaymentOption[];
  checkoutRails: CheckoutRail[];
};
