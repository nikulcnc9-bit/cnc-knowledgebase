import {spawnSync} from 'node:child_process';
import {resolve} from 'node:path';

const mode = process.argv[2];

if (!['local', 'production'].includes(mode)) {
  console.error('Usage: node scripts/docusaurus-build.mjs <local|production>');
  process.exit(1);
}

const env = {...process.env, DOCUSAURUS_BUILD_MODE: mode};

if (mode === 'local') {
  env.DOCUSAURUS_URL ||= 'http://localhost:3000';
  env.DOCUSAURUS_BASE_URL ||= '/';
}

const cliPath = resolve('node_modules/@docusaurus/core/bin/docusaurus.mjs');
const result = spawnSync(process.execPath, [cliPath, 'build'], {
  env,
  stdio: 'inherit',
});

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
