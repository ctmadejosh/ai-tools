#!/usr/bin/env node
const fs = require('fs');

function bumpPatchVersion(v) {
  const parts = v.split('.').map(n => parseInt(n, 10));
  parts[2] = (parts[2] || 0) + 1;
  return parts.join('.');
}

function release() {
  const pkgPath = 'package.json';
  if (!fs.existsSync(pkgPath)) {
    console.error('No package.json found');
    process.exit(1);
  }
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const oldVersion = pkg.version || '0.0.0';
  const newVersion = bumpPatchVersion(oldVersion);
  pkg.version = newVersion;
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');

  const changelog = `## ${newVersion} - ${new Date().toISOString()}\n- Bumped version from ${oldVersion}\n\n`;
  fs.appendFileSync('CHANGELOG.md', changelog, 'utf8');
  console.log(`Bumped version ${oldVersion} -> ${newVersion} and appended changelog`);
}

if (require.main === module) release();

module.exports = { release };
