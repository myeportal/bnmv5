import { getMintProtocolSnapshot } from './protocol';

export type WalletConnectionConfig = {
  chainId: number;
  rpcUrl: string;
  walletProviders: string[];
  ready: boolean;
};

export type RegistryReadConfig = {
  registryAddress: string | null;
  manifestSource: string;
  ready: boolean;
};

export type ContractReadTarget = {
  name: string;
  address: string;
  deployed: boolean;
};

export function getWalletConnectionConfig(): WalletConnectionConfig {
  const snapshot = getMintProtocolSnapshot();

  return {
    chainId: snapshot.manifest.chainId,
    rpcUrl: snapshot.manifest.rpcUrl,
    walletProviders: ['MetaMask', 'WalletConnect', 'Coinbase Wallet'],
    ready:
      snapshot.manifest.chainId === 80002 &&
      snapshot.manifest.rpcUrl !== 'not set' &&
      snapshot.manifest.deployedCount > 0,
  };
}

export function getRegistryReadConfig(): RegistryReadConfig {
  const snapshot = getMintProtocolSnapshot();
  const registry = snapshot.manifest.contracts.find((contract) => contract.name === 'BNMRegistryV1');

  return {
    registryAddress: registry?.deployed ? registry.address : null,
    manifestSource: snapshot.manifest.source,
    ready: Boolean(registry?.deployed),
  };
}

export function listContractReadTargets(): ContractReadTarget[] {
  return getMintProtocolSnapshot().manifest.contracts;
}
