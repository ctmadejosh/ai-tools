#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');

function run(cmd) { execSync(cmd, { stdio: 'inherit' }); }

function readPkg() { try { return JSON.parse(fs.readFileSync('package.json','utf8')); } catch (e) { return null; } }

function bumpPatch(v) { const p = v.split('.').map(n=>parseInt(n,10)); p[2] = (p[2]||0) + 1; return p.join('.'); }

function createRelease(publish=false, notes='') {
  const pkg = readPkg();
  if (!pkg) { console.error('package.json not found'); process.exit(1); }
  const old = pkg.version || '0.0.0';
  const next = bumpPatch(old);
  pkg.version = next;
  fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n', 'utf8');
  fs.appendFileSync('CHANGELOG.md', `## ${next} - ${new Date().toISOString()}\n- Bumped version from ${old}\n\n`, 'utf8');
  console.log(`Prepared release ${next}`);
  if (publish) {
    try {
      run(`git add package.json CHANGELOG.md && git commit -m "chore(release): ${next}"`);
      run(`git tag v${next}`);
      run(`git push origin main --tags`);
      const cmd = `gh release create v${next} -t "${next}" -n "${notes || 'Release created by gh-release'}"`;
      run(cmd);
      console.log('Published release via gh');
    } catch (e) {
      console.error('Failed to publish release. Check authentication and permissions.');
    }
  }
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const publish = args.includes('--publish');
  const notesIndex = args.indexOf('--notes');
  const notes = notesIndex !== -1 ? args[notesIndex+1] : '';
  createRelease(publish, notes);
}

module.exports = { createRelease };
