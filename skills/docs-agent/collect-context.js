#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function scanFiles(root = process.cwd(), outFile = 'docs/context.md') {
  const snippets = [];
  const walker = (dir) => {
    const entries = fs.readdirSync(dir);
    entries.forEach(e => {
      const p = path.join(dir, e);
      try {
        const stat = fs.statSync(p);
        if (stat.isDirectory()) {
          if (e === 'node_modules' || e === '.git') return;
          walker(p);
        } else if (stat.isFile()) {
          const ext = path.extname(e).toLowerCase();
          if (['.md', '.js', '.py', '.json', '.yaml', '.yml'].includes(ext)) {
            const content = fs.readFileSync(p, 'utf8');
            const lines = content.split('\n').slice(0, 40).join('\n');
            snippets.push({ path: p, preview: lines });
          }
        }
      } catch (err) {
        // ignore permission errors
      }
    });
  };
  walker(root);
  if (!fs.existsSync(path.dirname(outFile))) fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const out = ['# Repository contextual snippets', `Generated: ${new Date().toISOString()}`, ''];
  snippets.forEach(s => {
    out.push(`## ${s.path}`);
    out.push('```');
    out.push(s.preview);
    out.push('```\n');
  });
  fs.writeFileSync(outFile, out.join('\n'), 'utf8');
  console.log(`Wrote ${outFile} with ${snippets.length} snippets`);
}

if (require.main === module) {
  const out = process.argv[2] || 'docs/context.md';
  scanFiles(process.cwd(), out);
}

module.exports = { scanFiles };
