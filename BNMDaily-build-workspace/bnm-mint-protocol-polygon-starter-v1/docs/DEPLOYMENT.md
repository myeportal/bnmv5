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
5. Deploy with Foundry once secrets are available.
6. Render the checked-in manifest with `npm run manifest:amoy`.

## Suggested Foundry commands

```bash
forge build
forge test -vvv
forge script script/DeployBNM.s.sol:DeployBNM \
  --rpc-url "$AMOY_RPC_URL" \
  --broadcast \
  --verify
```

## Manifest expectations

The Amoy manifest should record:

- deployment addresses for `BNMAssetV1`, `BNMCollectionFactoryV1`, `BNMTokenFactoryV1`, and `BNMRegistryV1`
- deployment block and transaction hash for each contract
- compiler/runtime provenance (`compiler`, `openzeppelinVersion`, `gitCommit`, `timestamp`)
- the deployer or multisig responsible for admin ownership

## App handoff

The Next.js app now reads protocol readiness from this workspace. To complete the app-side handoff after deployment:

1. Commit `deployments/amoy/deployment-manifest.json`
2. Set `NEXT_PUBLIC_BNM_POLYGON_CHAIN_ID`, `NEXT_PUBLIC_BNM_POLYGON_RPC_URL`, and `NEXT_PUBLIC_BNM_MINT_MANIFEST`
3. Replace placeholder addresses with Amoy addresses in the rendered manifest
4. Add real wallet + JSON-RPC read wiring on top of the scaffolded adapter
