# BNM Mint Protocol — Polygon Starter

Starter smart-contract workspace for **BNM Mint Studio — Anything, It's Yours!**

This package is the first Polygon/EVM execution slice of the broader BNM Mint Protocol and is now placed inside:

`/data/.openclaw/workspace/bnmv5/BNMDaily-build-workspace/bnm-mint-protocol-polygon-starter-v1`

## Included contracts

- `BNMAssetV1` — ERC-721 asset minting with immutable creator/content-hash records and direct user mint flow.
- `BNMCollectionV1` — collection contract with lightweight collection metadata.
- `BNMCollectionFactoryV1` — standardized collection deployment.
- `BNMTokenV1` — fixed-supply ERC-20 creator token with metadata pointer + purpose.
- `BNMTokenFactoryV1` — standardized creator-token deployment.
- `BNMRegistryV1` — platform registry for BNM asset records.

## What this starter intentionally does not do

- No marketplace
- No fractionalization
- No custody of user private keys
- No RWA legal ownership logic
- No dividend / stablecoin / investment-return mechanics
- No hidden seizure / blacklist / transfer-tax logic

## Architecture fit vs the CTO spec

This starter follows the requested pattern:

```text
BNM Mint Studio
      |
      v
BNM SDK / API / adapters
      |
      v
Polygon Adapter
      |
      +--> BNMAssetV1
      +--> BNMCollectionFactoryV1 -> BNMCollectionV1
      +--> BNMTokenFactoryV1 -> BNMTokenV1
      +--> BNMRegistryV1
```

## Key design rules implemented here

1. User wallet is the default asset recipient.
2. User-signed minting is the default flow (`mint`).
3. Platform-managed minting is explicit (`adminMint`).
4. Content hash is immutable after mint.
5. Creator and current owner are separate concepts.
6. Metadata lives off-chain behind a URI.
7. Registry writes are role-gated and pausable.
8. Creator tokens are fixed-supply by default.

## Toolchain

Primary toolchain: **Foundry + OpenZeppelin Contracts 5.x**

Repo-local helpers now available:

```bash
npm run validate
npm run compile:solc
npm run manifest:amoy
```

Expected Foundry setup:

```bash
forge install OpenZeppelin/openzeppelin-contracts --no-commit
forge install foundry-rs/forge-std --no-commit
forge build
forge test -vvv
forge fmt
```

## Current local status in this workspace

- Source extracted and organized ✅
- Architecture aligned closer to the CTO spec ✅
- Contract/test/docs starter improved ✅
- Workspace validation + solc artifact generation added ✅
- Foundry execution not yet verified in this environment ⚠️

The current machine does **not** have `forge` installed, so `forge build`, `forge test`, and broadcast commands could not be executed yet from this session.

## Recommended next execution pass

1. Install Foundry on the build host.
2. Install OpenZeppelin + forge-std dependencies.
3. Run `forge build`.
4. Fix any compile drift from OZ/Foundry version differences.
5. Run unit/security/fuzz tests.
6. Replace the Amoy template with a rendered deployment manifest from real addresses.
7. Wire the scaffolded manifest-driven adapter into live wallet + RPC reads.

## First demo target

**Mint your first article**

1. User connects Polygon wallet.
2. BNM app hashes article content.
3. Metadata URI is created.
4. User signs mint.
5. `BNMAssetV1.mint(...)` sends NFT directly to the user wallet.
6. Registry/indexer populates the Asset Passport.

## Security note

This repository is **not audited**. Treat it as a serious protocol starter, not production-ready final code.
