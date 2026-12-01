import type {
  AccessPolicy,
  Advertiser,
  BnmSeed,
  Campaign,
  CheckoutRail,
  Community,
  ContentItem,
  ContentSource,
  Course,
  CryptoPaymentOption,
  Entitlement,
  FeatureFlag,
  Integration,
  MediaAsset,
  Member,
  MintProtocolContract,
  MintProtocolReadiness,
  MintProtocolWorkstream,
  NewsIngestionItem,
  Offer,
  PermissionRule,
  RewardEvent,
  TokenRule,
  WalletConnectionOption,
  Workflow,
  DashboardMetric,
} from '../types';

export interface BnmRepositoryContract {
  getSeed(): BnmSeed;
  getMetrics(): DashboardMetric[];
  getMediaAssets(): MediaAsset[];
  getAdvertisers(): Advertiser[];
  getCampaigns(): Campaign[];
  getCommunities(): Community[];
  getMembers(): Member[];
  getTokenRules(): TokenRule[];
  getWorkflows(): Workflow[];
  getCourses(): Course[];
  getMintProtocolContracts(): MintProtocolContract[];
  getMintProtocolWorkstreams(): MintProtocolWorkstream[];
  getMintProtocolReadiness(): MintProtocolReadiness[];
  getIntegrations(): Integration[];
  getContentSources(): ContentSource[];
  getNewsItems(): NewsIngestionItem[];
  getAccessPolicies(): AccessPolicy[];
  getContentItems(): ContentItem[];
  getOffers(): Offer[];
  getEntitlements(): Entitlement[];
  getRewardEvents(): RewardEvent[];
  getPermissionRules(): PermissionRule[];
  getFeatureFlags(): FeatureFlag[];
  getWalletConnectionOptions(): WalletConnectionOption[];
  getCryptoPaymentOptions(): CryptoPaymentOption[];
  getCheckoutRails(): CheckoutRail[];
}
