# BNM Mint Protocol Architecture

## Current execution scope

This workspace implements the **Polygon-first** slice of the BNM Mint Protocol.

```text
BNM Mint Studio
      |
      v
BNM Mint SDK / API
      |
      v
Polygon Adapter
      |
      +--> BNMAssetV1
      +--> BNMCollectionFactoryV1 --> BNMCollectionV1
      +--> BNMTokenFactoryV1 --> BNMTokenV1
      +--> BNMRegistryV1
      |
      v
User Wallet
      |
      v
Polygon
      |
      v
Indexer / Asset Passport
```

## Separation of concerns

### On-chain

- ownership
- token supply
- immutable content-hash references
- creator address
- collection / token / registry events
- role-based administrative boundaries

### Off-chain / BNM application layer

- metadata preparation
- IPFS / storage orchestration
- creator profiles
- asset discovery
- moderation
- search and analytics
- BNM transaction state machine
- Asset Passport presentation

## Minting modes

### Default: user-signed mint

`BNMAssetV1.mint(...)`

- creator = `msg.sender`
- recipient = user-selected wallet
- BNM does not take custody

### Explicit fallback: platform-managed mint

`BNMAssetV1.adminMint(...)`

- only for workflows that truly need a privileged execution path
- creator and recipient are separated explicitly

## Registry model

`BNMRegistryV1` holds BNM-level asset references keyed by a BNM asset id (`bytes32`).

It is intentionally:

- lightweight
- role-gated
- informational
- not a legal-ownership oracle

## Future chain expansion

This starter does **not** mix Polygon, Solana, and XRPL logic into one contract system.

Future adapters should remain chain-native:

```text
PolygonAdapter
SolanaAdapter
XRPLAdapter
```

while the BNM product layer preserves one unified user experience.
