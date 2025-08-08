#!/usr/bin/env node
const { rmSync } = require('fs');

try {
  rmSync('dist', { recursive: true, force: true });
  rmSync('apps/api/bin', { recursive: true, force: true });
  rmSync('apps/api/obj', { recursive: true, force: true });
  console.log('Cleaned build artifacts.');
} catch (e) {
  console.error(e);
  process.exit(1);
}
