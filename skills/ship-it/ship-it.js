#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');

function run(cmd) {
  return execSync(cmd, { stdio: 'inherit' });
}

function parseArgs() {
  const args = process.argv.slice(2);
  const out = { branch: null, createPr: false };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--branch' && args[i+1]) { out.branch = args[i+1]; i++; }
    else if (a === '--create-pr') out.createPr = true;
    else if (a === '--help') { console.log('Usage: ship-it --branch <name> [--create-pr]'); process.exit(0); }
  }
  return out;
}

function createBranch(name) {
  console.log(`Creating branch ${name}`);
  run(`git checkout -b ${name}`);
}

function runQuality() {
  console.log('Running quality gates (npm ci, lint if present, npm test)');
  if (fs.existsSync('package.json')) {
    try { run('npm ci'); } catch (e) { console.error('npm ci failed'); process.exit(1); }
    const pkg = JSON.parse(fs.readFileSync('package.json','utf8'));
    if (pkg.scripts && pkg.scripts.lint) {
      try { run('npm run lint'); } catch (e) { console.error('lint failed'); process.exit(1); }
    }
    if (pkg.scripts && pkg.scripts.test) {
      try { run('npm test'); } catch (e) { console.error('tests failed'); process.exit(1); }
    }
  } else {
    console.log('No package.json — skipping npm-based gates');
  }
}

function createPr(branch) {
  try {
    const title = `Draft: ${branch}`;
    run(`gh pr create --title "${title}" --body "Draft PR created by ship-it" --head "${branch}" --base main --draft`);
    console.log('Draft PR created (see gh output)');
  } catch (e) {
    console.error('gh pr create failed. Ensure gh is authenticated and you have repo permissions.');
  }
}

if (require.main === module) {
  const args = parseArgs();
  const branch = args.branch || `feature/ai-${Date.now()}`;
  createBranch(branch);
  runQuality();
  console.log('Stopping before push by default.');
  if (args.createPr) {
    console.log('Creating draft PR using gh (requires authentication)');
    createPr(branch);
  }
}

module.exports = { parseArgs, createBranch, runQuality, createPr };
