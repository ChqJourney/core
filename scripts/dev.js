#!/usr/bin/env node
/* Cross-platform dev script: starts API and Web.
 * Uses Node.js (no PowerShell). All-English output.
 */
const { spawn } = require('child_process');
const path = require('path');

function run(cmd, args, opts = {}) {
  const child = spawn(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32', ...opts });
  child.on('exit', (code) => {
    if (code !== 0) process.exit(code);
  });
  return child;
}

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function waitForApi(url, retries = 60, intervalMs = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 5000);
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(t);
      if (res.ok) return true;
    } catch {
      // ignore and retry
    }
    if (i === 0) console.log(`Waiting for API at ${url} ...`);
    await sleep(intervalMs);
  }
  return false;
}

// Start API first
const api = run('dotnet', ['watch', '--project', path.join('apps', 'api', 'Api.csproj')], {
  env: { ...process.env, ASPNETCORE_URLS: 'http://localhost:5000;https://localhost:5001' }
});

// Then wait for API ready before starting Web
(async () => {
  const ready = await waitForApi('http://localhost:5000/api/health');
  if (!ready) {
    console.warn('API was not reachable in time. Starting Web anyway.');
  }
  const web = run('pnpm', ['-C', path.join('apps', 'web'), 'dev']);

  process.on('SIGINT', () => {
    api.kill();
    web.kill();
    process.exit(0);
  });
})();
