const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const templatePath = path.join(root, 'deployments', 'amoy', 'deployment-manifest.template.json');
const outputPath = path.join(root, 'deployments', 'amoy', 'deployment-manifest.json');

const template = JSON.parse(fs.readFileSync(templatePath, 'utf8'));
const timestamp = process.env.BNM_DEPLOYED_AT || new Date().toISOString();
const gitCommit = process.env.BNM_GIT_COMMIT || 'REPLACE_ME';

const required = {
  BNMAssetV1: process.env.BNM_ASSET_ADDRESS,
  BNMCollectionFactoryV1: process.env.BNM_COLLECTION_FACTORY_ADDRESS,
  BNMTokenFactoryV1: process.env.BNM_TOKEN_FACTORY_ADDRESS,
  BNMRegistryV1: process.env.BNM_REGISTRY_ADDRESS,
};

const missing = Object.entries(required)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missing.length > 0) {
  console.error(`Missing contract addresses for: ${missing.join(', ')}`);
  process.exit(1);
}

for (const [name, address] of Object.entries(required)) {
  template.contracts[name] = {
    ...template.contracts[name],
    address,
    deploymentBlock: Number(process.env[`${name.toUpperCase()}_DEPLOYMENT_BLOCK`] || 0),
    deploymentTx: process.env[`${name.toUpperCase()}_DEPLOYMENT_TX`] || '0x',
    gitCommit,
    timestamp,
  };
}

fs.writeFileSync(outputPath, `${JSON.stringify(template, null, 2)}\n`);
console.log(`Wrote ${path.relative(root, outputPath)}`);
