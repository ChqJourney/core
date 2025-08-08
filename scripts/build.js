#!/usr/bin/env node
/* Build both API and Web, output to /dist */
const { spawnSync } = require('child_process');
const path = require('path');

function run(cmd, args, opts = {}) {
  const res = spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32', ...opts });
  if (res.status !== 0) process.exit(res.status ?? 1);
}

run('pnpm', ['-C', 'apps/web', 'build']);
run('dotnet', ['publish', path.join('apps', 'api', 'Api.csproj'), '-c', 'Release', '-o', path.join('dist', 'api')]);
