#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function readJson(p) {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { return null; }
}

function detectLanguages(root) {
  const res = [];
  const files = fs.readdirSync(root);
  if (files.includes('package.json')) res.push('JavaScript/Node.js');
  if (files.includes('pyproject.toml') || files.some(f=> f.endsWith('.py'))) res.push('Python');
  if (files.some(f=> f.endsWith('.csproj'))) res.push('.NET');
  return res.length ? res : ['unknown'];
}

function findWorkflows(root) {
  const wfDir = path.join(root, '.github', 'workflows');
  if (!fs.existsSync(wfDir)) return [];
  return fs.readdirSync(wfDir).filter(f=> f.endsWith('.yml') || f.endsWith('.yaml'));
}

function topLevelFolders(root) {
  return fs.readdirSync(root).filter(f => fs.statSync(path.join(root,f)).isDirectory());
}

function scan(root = process.cwd()) {
  const pkg = readJson(path.join(root, 'package.json'));
  const languages = detectLanguages(root);
  const workflows = findWorkflows(root);
  const topFolders = topLevelFolders(root);
  const summary = {
    root: root,
    languages,
    packageJson: pkg ? { name: pkg.name, version: pkg.version, scripts: pkg.scripts || {} } : null,
    workflows,
    topFolders,
    license: pkg && pkg.license ? pkg.license : null,
    detectedAt: new Date().toISOString()
  };
  fs.writeFileSync(path.join(root, 'repo-context-summary.json'), JSON.stringify(summary, null, 2), 'utf8');
  console.log(JSON.stringify(summary, null, 2));
}

if (require.main === module) scan();

module.exports = { scan };
