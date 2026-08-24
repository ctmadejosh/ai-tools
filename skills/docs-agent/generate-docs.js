#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function createADR(title, author) {
  const safeTitle = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const fileName = `docs/adr-${safeTitle}.md`;
  const content = `# ADR: ${title}\n\nDate: ${new Date().toISOString()}\nAuthor: ${author}\n\n## Context\n\nDescribe the context and problem.\n\n## Decision\n\nDescribe the decision made.\n\n## Consequences\n\nDescribe consequences and verification steps.\n`;

  if (!fs.existsSync('docs')) fs.mkdirSync('docs');
  fs.writeFileSync(fileName, content, { encoding: 'utf8' });
  console.log(`Wrote ${fileName}`);
}

if (require.main === module) {
  const title = process.argv[2] || 'New decision';
  const author = process.argv[3] || 'Unknown';
  createADR(title, author);
}

module.exports = { createADR };
