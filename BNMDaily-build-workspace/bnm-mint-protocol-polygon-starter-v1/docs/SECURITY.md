# BNM Mint Protocol Security Notes

## Scope

This directory is a **starter implementation** for the Polygon/EVM portion of BNM Mint Studio.

It is **not an audit** and should not be presented as audited production code.

## Explicit non-goals

- No custody of user private keys
- No generic legal-ownership claims for RWAs
- No marketplace
- No fractionalization
- No security-token economics
- No stablecoin behavior
- No hidden transfer tax
- No hidden blacklist
- No hidden seizure or forced-transfer function

## Privileged surfaces

### `BNMAssetV1`

- `PAUSER_ROLE` can pause minting/transfers
- `MINTER_ROLE` can use `adminMint`, but cannot rewrite historical creator/content-hash data

### `BNMRegistryV1`

- `REGISTRAR_ROLE` can register platform asset references
- `PAUSER_ROLE` can pause registry writes

### Factories

- `CREATOR_ROLE` controls standardized deployments

## Security test expectations

Before production, add and run explicit tests for:

- unauthorized admin mint
- unauthorized registry writes
- pause behavior
- malicious receiver hooks
- replay-resistant signature flow if signatures are added later
- fee manipulation if fee routing is introduced later
- fuzzed metadata/content-hash inputs
- supply invariants for creator tokens

## Before mainnet

1. Pin and review dependencies.
2. Run Foundry unit tests.
3. Run fuzz + invariant tests.
4. Run static analysis.
5. Review access control and role assignment.
6. Verify deployment bytecode/source on explorer.
7. Use multisig for production privileged roles.
8. Document pause scope and emergency process.
9. Execute Amoy end-to-end wallet flow.
10. Conduct independent smart-contract review/audit.
