# BNMv5

BlockNewsMedia v5 relaunch preview built in Next.js, with a founder HQ admin shell and an embedded Polygon-first BNM Mint Studio starter.

## What is in this repo

- public BNM site preview in `src/app/*`
- founder/admin HQ in `src/app/superuser/*`
- Mint Studio public route in `src/app/mint-studio/page.tsx`
- Mint Studio founder route in `src/app/superuser/mint-studio/page.tsx`
- embedded Polygon contract starter in `BNMDaily-build-workspace/bnm-mint-protocol-polygon-starter-v1`

## Why the Mint Studio upgrade was added

The attached zip was not just a generic token note. It showed a concrete Polygon/EVM protocol slice for:

- `BNMAssetV1`
- `BNMCollectionV1`
- `BNMCollectionFactoryV1`
- `BNMTokenV1`
- `BNMTokenFactoryV1`
- `BNMRegistryV1`

So BNMv5 now exposes that work as a visible product area instead of leaving it buried as an offline artifact.

## Local app commands

```bash
npm install
npm run build
npm run lint
```

## Embedded Polygon starter

Path:

```text
BNMDaily-build-workspace/bnm-mint-protocol-polygon-starter-v1
```

Starter notes:

- includes contracts, docs, tests, Amoy deployment templates, and env examples
- includes workspace validation, `solc` artifact generation, and manifest render scripts
- still expects Foundry on the host for `forge build` / `forge test`

## Local protocol helper commands

```bash
npm run protocol:validate
npm run protocol:compile
npm run protocol:manifest:amoy
```

## Next execution pass

1. Install Foundry on the execution host.
2. Run `forge build` and the embedded starter test suite.
3. Deploy to Polygon Amoy and render the live manifest with real addresses.
4. Upgrade the scaffolded manifest-driven adapter to live wallet, registry, and token utility reads.
