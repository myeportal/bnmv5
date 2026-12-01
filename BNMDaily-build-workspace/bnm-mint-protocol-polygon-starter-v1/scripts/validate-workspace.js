const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');

const requiredPaths = [
  'src/BNMAssetV1.sol',
  'src/BNMCollectionV1.sol',
  'src/BNMCollectionFactoryV1.sol',
  'src/BNMTokenV1.sol',
  'src/BNMTokenFactoryV1.sol',
  'src/BNMRegistryV1.sol',
  'test/BNMAssetV1.t.sol',
  'test/BNMCollectionFactoryV1.t.sol',
  'test/BNMTokenFactoryV1.t.sol',
  'test/BNMRegistryV1.t.sol',
  'script/DeployBNM.s.sol',
  'deployments/amoy/deployment-manifest.template.json',
  '.env.example',
  'foundry.toml',
  'docs/ARCHITECTURE.md',
  'docs/SECURITY.md',
  'docs/DEPLOYMENT.md',
];

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

function countSolidityFiles(relativeDir) {
  const dir = path.join(root, relativeDir);
  if (!fs.existsSync(dir)) return 0;
  return fs.readdirSync(dir).filter((file) => file.endsWith('.sol')).length;
}

function findForge() {
  const candidates = ['forge', path.join(process.env.HOME || '', '.foundry', 'bin', 'forge')].filter(Boolean);

  for (const candidate of candidates) {
    const result = spawnSync(candidate, ['--version'], { encoding: 'utf8' });
    if (!result.error && result.status === 0) {
      return (result.stdout || '').trim();
    }
  }

  return null;
}

const missing = requiredPaths.filter((relativePath) => !exists(relativePath));
const forgeVersion = findForge();
const manifestTemplate = JSON.parse(
  fs.readFileSync(path.join(root, 'deployments/amoy/deployment-manifest.template.json'), 'utf8')
);

const report = {
  workspace: 'bnm-mint-protocol-polygon-starter-v1',
  checkedAt: new Date().toISOString(),
  forge: forgeVersion ? { available: true, version: forgeVersion } : { available: false },
  fileChecks: {
    required: requiredPaths.length,
    missing,
  },
  counts: {
    contracts: countSolidityFiles('src'),
    tests: countSolidityFiles('test'),
  },
  manifest: {
    network: manifestTemplate.network,
    chainId: manifestTemplate.chainId,
    contractCount: Object.keys(manifestTemplate.contracts || {}).length,
  },
};

console.log(JSON.stringify(report, null, 2));

if (missing.length > 0) {
  process.exit(1);
}
