#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function run(cmd) {
  return execSync(cmd, { stdio: 'inherit' });
}

function createBranch(branchName) {
  console.log(`Creating branch ${branchName}`);
  run(`git checkout -b ${branchName}`);
}

function runQualityGates() {
  console.log('Running quality gates: npm run quality');
  try {
    run('npm run quality');
  } catch (e) {
    console.error('Quality gates failed — review output');
    process.exit(1);
  }
}

if (require.main === module) {
  const branch = process.argv[2] || 'feature/ai-skill';
  createBranch(branch);
  runQualityGates();
  // Stop before push/merge as per ship-it contract
  console.log('Branch created and quality gates run. Stopping before push.');
}

module.exports = { createBranch, runQualityGates };
