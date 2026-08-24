#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function detectRepoType(root = process.cwd()) {
  const detectors = [
    { file: 'package.json', type: 'node' },
    { file: 'pyproject.toml', type: 'python' },
    { file: '*.csproj', type: 'dotnet' },
  ];

  const found = [];
  detectors.forEach(d => {
    if (d.file.includes('*')) {
      // simple glob: check for any file matching pattern
      const dirFiles = fs.readdirSync(root);
      if (dirFiles.some(f => f.endsWith('.csproj'))) found.push(d.type);
    } else if (fs.existsSync(path.join(root, d.file))) {
      found.push(d.type);
    }
  });

  if (found.length === 0) return { type: 'unknown', details: found };
  return { type: found[0], details: found };
}

if (require.main === module) {
  const info = detectRepoType();
  console.log(JSON.stringify(info, null, 2));
}

module.exports = { detectRepoType };
