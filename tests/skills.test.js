const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const guides = [
  'project-case-study',
  'project-thumbnail',
  'system-docs',
  'plain-english-first',
  'explainer-video',
  'architecture-diagram',
  'subdomain-analytics',
  'changelog',
  'update-npm-package',
  'security-audit',
  'secure-deploys',
  'research-and-compare',
  'phone-video-editor',
];
const read = (name) => fs.readFileSync(path.join(root, 'skills', name, 'SKILL.md'), 'utf8');

// Agents pick a skill by its name and description, so both must be there.
test.each(guides)('%s has a name and description agents can find it by', (name) => {
  const [, header] = read(name).match(/^---\n([\s\S]*?)\n---\n/);
  expect(header).toMatch(new RegExp(`^name: ${name}$`, 'm'));
  const [, description] = header.match(/^description: (.+)$/m);
  expect(description).toMatch(/\bUse (when|whenever|for)\b/);
  expect(description.length).toBeLessThanOrEqual(1024);
});

// This repo is public, and most subdomains are unlisted.
test('no file under skills/ or docs/ names a subdomain', () => {
  const files = ['skills', 'docs'].flatMap((dir) =>
    fs.readdirSync(path.join(root, dir), { recursive: true }).map((f) => path.join(root, dir, f))
  );
  for (const file of files.filter((f) => fs.statSync(f).isFile())) {
    expect({ file, names: fs.readFileSync(file, 'utf8').match(/[\w-]+\.juasoh\.com/gi) }).toEqual({ file, names: null });
  }
});
