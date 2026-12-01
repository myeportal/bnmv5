import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000';
const protocolRelativeRoot = 'BNMDaily-build-workspace/bnm-mint-protocol-polygon-starter-v1';
const projectRoot = process.cwd();
const protocolRoot = path.join(projectRoot, protocolRelativeRoot);
const defaultManifestRelativePath = 'deployments/amoy/deployment-manifest.json';
const templateManifestRelativePath = 'deployments/amoy/deployment-manifest.template.json';
const artifactsSummaryRelativePath = 'artifacts/solc/summary.json';

type ContractManifestEntry = {
  address: string;
  deploymentBlock: number;
  deploymentTx: string;
  compiler: string;
  openzeppelinVersion: string;
  gitCommit: string;
  timestamp: string;
};

type DeploymentManifest = {
  network: string;
  chainId: number;
  rpcUrl?: string;
  blockExplorer?: string;
  deployer?: string;
  contracts: Record<string, ContractManifestEntry>;
};

type ArtifactSummary = {
  compilerVersion: string;
  generatedAt: string;
  contracts: Array<{
    name: string;
    sourceName: string;
    abiItems: number;
    hasBytecode: boolean;
  }>;
};

export type MintProtocolSnapshot = {
  workspacePath: string;
  forge: { available: boolean; version: string | null };
  manifest: {
    source: string;
    exists: boolean;
    network: string;
    chainId: number;
    deployer: string;
    blockExplorer: string;
    rpcUrl: string;
    contractCount: number;
    deployedCount: number;
    contracts: Array<{
      name: string;
      address: string;
      deployed: boolean;
      deploymentBlock: number;
      deploymentTx: string;
    }>;
  };
  artifacts: {
    exists: boolean;
    compilerVersion: string | null;
    generatedAt: string | null;
    contractCount: number;
  };
  environment: Array<{
    key: string;
    present: boolean;
    value: string;
  }>;
  adapter: {
    mode: 'manifest-driven-readiness';
    walletStatus: 'scaffolded';
    registryReads: 'scaffolded';
    contractReads: 'manifest-only';
  };
  readyForAmoyDeployment: boolean;
};

function readJson<T>(absolutePath: string): T | null {
  if (!fs.existsSync(absolutePath)) {
    return null;
  }

  return JSON.parse(fs.readFileSync(absolutePath, 'utf8')) as T;
}

function getForgeVersion() {
  const result = spawnSync('forge', ['--version'], { encoding: 'utf8' });
  if (result.error || result.status !== 0) {
    return { available: false, version: null };
  }

  return {
    available: true,
    version: (result.stdout || '').trim() || null,
  };
}

function readManifest() {
  const configuredRelativePath = process.env.NEXT_PUBLIC_BNM_MINT_MANIFEST || defaultManifestRelativePath;
  const configuredAbsolutePath = path.join(protocolRoot, configuredRelativePath);
  const templateAbsolutePath = path.join(protocolRoot, templateManifestRelativePath);

  const manifest = readJson<DeploymentManifest>(configuredAbsolutePath) || readJson<DeploymentManifest>(templateAbsolutePath);
  const source = fs.existsSync(configuredAbsolutePath) ? configuredRelativePath : templateManifestRelativePath;

  return {
    source,
    manifest,
    exists: Boolean(manifest),
  };
}

function envValue(key: string, fallback = 'not set') {
  const value = process.env[key];
  return value && value.length > 0 ? value : fallback;
}

export function getMintProtocolSnapshot(): MintProtocolSnapshot {
  const forge = getForgeVersion();
  const manifestState = readManifest();
  const manifest = manifestState.manifest;
  const artifactSummary = readJson<ArtifactSummary>(path.join(protocolRoot, artifactsSummaryRelativePath));

  const manifestContracts = Object.entries(manifest?.contracts || {}).map(([name, contract]) => ({
    name,
    address: contract.address,
    deployed: contract.address !== ZERO_ADDRESS,
    deploymentBlock: contract.deploymentBlock,
    deploymentTx: contract.deploymentTx,
  }));

  const environment = [
    'NEXT_PUBLIC_BNM_POLYGON_CHAIN_ID',
    'NEXT_PUBLIC_BNM_POLYGON_RPC_URL',
    'NEXT_PUBLIC_BNM_MINT_MANIFEST',
  ].map((key) => ({
    key,
    present: Boolean(process.env[key]),
    value: envValue(key),
  }));

  const deployedCount = manifestContracts.filter((contract) => contract.deployed).length;
  const compiledProtocolContracts = artifactSummary?.contracts.filter((contract) => contract.sourceName.startsWith('src/')).length || 0;
  const readyForAmoyDeployment = Boolean(
    artifactSummary &&
      compiledProtocolContracts >= 6 &&
      manifest &&
      manifest.network === 'polygon-amoy' &&
      manifest.chainId === 80002 &&
      deployedCount === 4
  );

  return {
    workspacePath: protocolRelativeRoot,
    forge,
    manifest: {
      source: manifestState.source,
      exists: manifestState.exists,
      network: manifest?.network || 'unknown',
      chainId: manifest?.chainId || 0,
      deployer: manifest?.deployer || 'REPLACE_ME',
      blockExplorer: manifest?.blockExplorer || 'not set',
      rpcUrl: process.env.NEXT_PUBLIC_BNM_POLYGON_RPC_URL || manifest?.rpcUrl || 'not set',
      contractCount: manifestContracts.length,
      deployedCount,
      contracts: manifestContracts,
    },
    artifacts: {
      exists: Boolean(artifactSummary),
      compilerVersion: artifactSummary?.compilerVersion || null,
      generatedAt: artifactSummary?.generatedAt || null,
      contractCount: compiledProtocolContracts,
    },
    environment,
    adapter: {
      mode: 'manifest-driven-readiness',
      walletStatus: 'scaffolded',
      registryReads: 'scaffolded',
      contractReads: 'manifest-only',
    },
    readyForAmoyDeployment,
  };
}
