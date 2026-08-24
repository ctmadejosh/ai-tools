#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function addSampleTest(name = 'sample-test') {
  if (!fs.existsSync('tests')) fs.mkdirSync('tests');
  const file = `tests/${name}.test.js`;
  const content = "const { greet } = require('../src/index');\n\ntest('sample greet', () => {\n  expect(greet('Tester')).toBe('Hello, Tester!');\n});\n";
  if (fs.existsSync(file)) {
    console.log(`${file} already exists`);
    return;
  }
  fs.writeFileSync(file, content, { encoding: 'utf8' });
  console.log(`Wrote ${file}`);
}

if (require.main === module) {
  const name = process.argv[2] || 'sample-test';
  addSampleTest(name);
}

module.exports = { addSampleTest };
