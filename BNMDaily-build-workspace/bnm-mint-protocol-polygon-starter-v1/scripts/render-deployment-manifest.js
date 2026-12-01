const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const templatePath = path.join(root, 'deployments', 'amoy', 'deployment-manifest.template.json');
const outputPath = path.join(root, 'deployments', 'amoy', 'deployment-manifest.json');

function isAddress(value) {
  return /^0x[a-fA-F0-9]{40}$/.test(value || '');
}

function isTxHash(value) {
  return /^0x([a-fA-F0-9]{64})$/.test(value || '');
}

function readRequiredAddress(label, value) {
  if (!value) {
    throw new Error(`Missing required address: ${label}`);
  }
  if (!isAddress(value)) {
    throw new Error(`Invalid address for ${label}: ${value}`);
  }
  return value;
}

function readDeploymentBlock(name) {
  const direct = process.env[`${name.toUpperCase()}_DEPLOYMENT_BLOCK`];
  const legacyAlias = process.env[`BNM_${name.replace(/^BNM/, '').replace(/V1$/, '').toUpperCase()}_DEPLOYMENT_BLOCK`];
  const value = direct || legacyAlias || '0';
  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed < 0) {
    throw new Error(`Invalid deployment block for ${name}: ${value}`);
  }

  return parsed;
}

function readDeploymentTx(name) {
  const direct = process.env[`${name.toUpperCase()}_DEPLOYMENT_TX`];
  const legacyAlias = process.env[`BNM_${name.replace(/^BNM/, '').replace(/V1$/, '').toUpperCase()}_DEPLOYMENT_TX`];
  const value = direct || legacyAlias || '0x';

  if (value !== '0x' && !isTxHash(value)) {
    throw new Error(`Invalid deployment tx for ${name}: ${value}`);
  }

  return value;
}

const template = JSON.parse(fs.readFileSync(templatePath, 'utf8'));
const timestamp = process.env.BNM_DEPLOYED_AT || new Date().toISOString();
const gitCommit = process.env.BNM_GIT_COMMIT || 'REPLACE_ME';
const deployer = process.env.BNM_DEPLOYER_ADDRESS || process.env.BNM_ADMIN_ADDRESS || template.deployer;
const admin = process.env.BNM_ADMIN_ADDRESS || template.admin;

const required = {
  BNMAssetV1: process.env.BNM_ASSET_ADDRESS,
  BNMCollectionFactoryV1: process.env.BNM_COLLECTION_FACTORY_ADDRESS,
  BNMTokenFactoryV1: process.env.BNM_TOKEN_FACTORY_ADDRESS,
  BNMRegistryV1: process.env.BNM_REGISTRY_ADDRESS,
};

try {
  template.deployer = readRequiredAddress('BNM_DEPLOYER_ADDRESS or BNM_ADMIN_ADDRESS', deployer);
  template.admin = readRequiredAddress('BNM_ADMIN_ADDRESS', admin);

  for (const [name, address] of Object.entries(required)) {
    template.contracts[name] = {
      ...template.contracts[name],
      address: readRequiredAddress(`${name} address`, address),
      deploymentBlock: readDeploymentBlock(name),
      deploymentTx: readDeploymentTx(name),
      gitCommit,
      timestamp,
    };
  }

  fs.writeFileSync(outputPath, `${JSON.stringify(template, null, 2)}\n`);
  console.log(`Wrote ${path.relative(root, outputPath)}`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
