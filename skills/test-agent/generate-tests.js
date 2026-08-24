#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function findExports(file) {
  try {
    const content = fs.readFileSync(file, 'utf8');
    const match = content.match(/module\.exports\s*=\s*\{([\s\S]*?)\}/m);
    if (!match) return [];
    const body = match[1];
    return Array.from(body.matchAll(/([a-zA-Z0-9_\-]+)\s*:/g)).map(m => m[1]);
  } catch (e) { return []; }
}

function generateTests(root = process.cwd()) {
  const src = path.join(root, 'src');
  if (!fs.existsSync(src)) { console.log('No src/ folder found'); return; }
  const files = fs.readdirSync(src).filter(f => f.endsWith('.js'));
  files.forEach(f => {
    const p = path.join(src, f);
    const exports = findExports(p);
    if (!exports.length) return;
    const testFile = path.join(root, 'tests', f.replace('.js', '.generated.test.js'));
    if (!fs.existsSync(path.dirname(testFile))) fs.mkdirSync(path.dirname(testFile));
    const lines = [
      `const mod = require('../src/${f}');`,
      '',
    ];
    exports.forEach(name => {
      lines.push(`test('auto ${name} smoke', () => {`);
      lines.push(`  expect(typeof mod['${name}']).toBe('function');`);
      lines.push('});\n');
    });
    fs.writeFileSync(testFile, lines.join('\n'), 'utf8');
    console.log(`Wrote ${testFile}`);
  });
}

if (require.main === module) generateTests();

module.exports = { generateTests };
