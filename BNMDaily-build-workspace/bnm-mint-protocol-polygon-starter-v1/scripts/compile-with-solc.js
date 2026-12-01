const fs = require('fs');
const path = require('path');
const solc = require('solc');

const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'src');
const artifactsDir = path.join(root, 'artifacts', 'solc');
const preferredVersion = '0.8.24';

function walkSolidityFiles(dir, baseDir = dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...walkSolidityFiles(fullPath, baseDir));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith('.sol')) {
      files.push(path.relative(baseDir, fullPath).replaceAll(path.sep, '/'));
    }
  }

  return files.sort();
}

function loadSources() {
  const files = walkSolidityFiles(srcDir);
  const sources = {};

  for (const file of files) {
    sources[`src/${file}`] = {
      content: fs.readFileSync(path.join(srcDir, file), 'utf8'),
    };
  }

  return sources;
}

function findImports(importPath) {
  const normalized = importPath.replace(/^\.\//, '');
  const candidates = [
    path.join(root, normalized),
    path.join(root, 'src', normalized),
    path.join(root, 'lib', normalized),
    path.join(root, 'node_modules', normalized),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return { contents: fs.readFileSync(candidate, 'utf8') };
    }
  }

  return { error: `File not found: ${importPath}` };
}

function ensureArtifactsDir() {
  fs.mkdirSync(artifactsDir, { recursive: true });
}

function writeArtifacts(output) {
  ensureArtifactsDir();

  const summary = {
    compilerVersion: output.compiler?.version || solc.version(),
    generatedAt: new Date().toISOString(),
    contracts: [],
  };

  for (const [sourceName, contracts] of Object.entries(output.contracts || {})) {
    for (const [contractName, contractOutput] of Object.entries(contracts)) {
      const artifact = {
        contractName,
        sourceName,
        abi: contractOutput.abi || [],
        bytecode: contractOutput.evm?.bytecode?.object || '',
        deployedBytecode: contractOutput.evm?.deployedBytecode?.object || '',
      };

      fs.writeFileSync(
        path.join(artifactsDir, `${contractName}.json`),
        `${JSON.stringify(artifact, null, 2)}\n`
      );

      summary.contracts.push({
        name: contractName,
        sourceName,
        abiItems: artifact.abi.length,
        hasBytecode: artifact.bytecode.length > 0,
      });
    }
  }

  fs.writeFileSync(path.join(artifactsDir, 'summary.json'), `${JSON.stringify(summary, null, 2)}\n`);
}

function buildInput() {
  return {
    language: 'Solidity',
    sources: loadSources(),
    settings: {
      optimizer: { enabled: true, runs: 200 },
      viaIR: true,
      outputSelection: {
        '*': {
          '*': ['abi', 'evm.bytecode.object', 'evm.deployedBytecode.object'],
        },
      },
    },
  };
}

function compile(compiler) {
  const input = buildInput();
  return JSON.parse(compiler.compile(JSON.stringify(input), { import: findImports }));
}

function handleOutput(output) {
  const errors = output.errors || [];
  const hardErrors = errors.filter((entry) => entry.severity === 'error');

  for (const entry of errors) {
    console.log(`${entry.severity.toUpperCase()}: ${entry.formattedMessage}`);
  }

  if (hardErrors.length > 0) {
    process.exit(1);
  }

  writeArtifacts(output);

  console.log('Compiled contracts:');
  for (const [file, contracts] of Object.entries(output.contracts || {})) {
    for (const name of Object.keys(contracts)) {
      console.log(`${file} -> ${name}`);
    }
  }

  console.log(`Artifacts written to ${path.relative(root, artifactsDir)}`);
}

function compileWithCompiler(compiler, mode, versionLabel) {
  const output = compile(compiler);
  output.compiler = { version: versionLabel, mode };
  handleOutput(output);
}

function compileWithBundledOrRemoteSolc() {
  const bundledVersion = solc.version();

  if (bundledVersion.startsWith(preferredVersion)) {
    compileWithCompiler(solc, 'bundled', bundledVersion);
    return;
  }

  console.warn(`Bundled solc version ${bundledVersion} does not match preferred ${preferredVersion}; attempting remote compiler.`);
  solc.loadRemoteVersion(`v${preferredVersion}+commit.e11b9ed9`, (error, remoteCompiler) => {
    if (error || !remoteCompiler) {
      console.error('Failed to load preferred remote solc compiler:', error?.message || error || 'unknown error');
      process.exit(1);
    }

    compileWithCompiler(remoteCompiler, 'remote', remoteCompiler.version());
  });
}

compileWithBundledOrRemoteSolc();
