# BNM Mint Protocol Deployment Notes

## Current target

- Network: Polygon Amoy
- Chain ID: `80002`
- Manifest template: `deployments/amoy/deployment-manifest.template.json`
- Final manifest output: `deployments/amoy/deployment-manifest.json`

## Local readiness flow

1. Run `npm run validate` to confirm the workspace shape.
2. Run `npm run compile:solc` to generate ABI + bytecode artifacts in `artifacts/solc`.
3. If Foundry is installed, run `forge build` and `forge test -vvv`.
4. Copy `.env.example` to `.env` and fill deployment values.
5. Confirm the deployer and admin addresses are intentional; `BNM_ADMIN_ADDRESS` may be a multisig and no longer has to equal the deployer.
6. Deploy with Foundry once secrets are available.
7. Render the checked-in manifest with `npm run manifest:amoy`.

## Suggested Foundry commands

```bash
forge build
forge test -vvv
forge script script/DeployBNM.s.sol:DeployBNM \
  --rpc-url "$AMOY_RPC_URL" \
  --chain-id 80002 \
  --broadcast \
  --verify
```

The deploy script now logs the resolved deployer/admin plus each deployed contract address after broadcast, which is the intended input source for the Amoy manifest.

## Manifest expectations

The Amoy manifest should record:

- deployer wallet and admin owner/multisig separately
- deployment addresses for `BNMAssetV1`, `BNMCollectionFactoryV1`, `BNMTokenFactoryV1`, and `BNMRegistryV1`
- deployment block and transaction hash for each contract
- compiler/runtime provenance (`compiler`, `openzeppelinVersion`, `gitCommit`, `timestamp`)
- the deployer or multisig responsible for admin ownership

`npm run manifest:amoy` now fails fast if required addresses are missing or malformed, or if deployment transaction hashes are not valid `0x...` hashes.

## Exact env inputs expected for manifest rendering

- `BNM_ADMIN_ADDRESS`
- `BNM_DEPLOYER_ADDRESS` (optional if deployer == admin)
- `BNM_GIT_COMMIT`
- `BNM_DEPLOYED_AT`
- `BNM_ASSET_ADDRESS`
- `BNM_COLLECTION_FACTORY_ADDRESS`
- `BNM_TOKEN_FACTORY_ADDRESS`
- `BNM_REGISTRY_ADDRESS`
- `BNMASSETV1_DEPLOYMENT_BLOCK`
- `BNMASSETV1_DEPLOYMENT_TX`
- `BNMCOLLECTIONFACTORYV1_DEPLOYMENT_BLOCK`
- `BNMCOLLECTIONFACTORYV1_DEPLOYMENT_TX`
- `BNMTOKENFACTORYV1_DEPLOYMENT_BLOCK`
- `BNMTOKENFACTORYV1_DEPLOYMENT_TX`
- `BNMREGISTRYV1_DEPLOYMENT_BLOCK`
- `BNMREGISTRYV1_DEPLOYMENT_TX`

## Post-broadcast handoff checklist

Immediately after a successful Amoy broadcast:

1. Copy the four deployed contract addresses printed by `script/DeployBNM.s.sol`.
2. Record each deployment transaction hash and confirmed block number from Foundry output or Polygonscan.
3. Export `BNM_GIT_COMMIT=$(git rev-parse --short HEAD)` and `BNM_DEPLOYED_AT=$(date -u +%Y-%m-%dT%H:%M:%SZ)`.
4. Run `npm run manifest:amoy` and sanity-check `deployments/amoy/deployment-manifest.json` before committing it.
5. Commit the rendered manifest together with any app env changes that point the frontend at the real Amoy deployment.

## App handoff

The Next.js app now reads protocol readiness from this workspace. To complete the app-side handoff after deployment:

1. Commit `deployments/amoy/deployment-manifest.json`
2. Set `NEXT_PUBLIC_BNM_POLYGON_CHAIN_ID`, `NEXT_PUBLIC_BNM_POLYGON_RPC_URL`, and `NEXT_PUBLIC_BNM_MINT_MANIFEST`
3. Replace placeholder addresses with Amoy addresses in the rendered manifest
4. Add real wallet + JSON-RPC read wiring on top of the scaffolded adapter
