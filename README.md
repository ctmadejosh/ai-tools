# ai-tools

Personal AI tools repository scaffolded from a context pack. This repository contains opinionated local tooling (skills) and a set of deterministic instruction files designed to be consulted by agents or humans before automated edits.

Purpose
- Store repo-local instructions, skills, and bootstrapping artifacts for personal AI-assisted workflows.

Quick start
1. Edit `me.yml` with your personal values (name, email, github login, default branch).
2. Read the files in `instructions/` (read-before-write guardrails).
3. Run `node skills/repo-context/scan.js` to generate a quick repo summary.
4. Use the skills in `skills/` to draft changes; review before pushing or merging.

Installed tools (examples)
- Node.js scripts under `skills/` that can scan the repo, create branches, draft PRs (via `gh`), generate docs, add tests, and prepare releases.

- Written guides for building and showing sites: case studies, thumbnails, docs, plain-English wording, explainer videos, architecture diagrams, analytics, changelogs, keeping `npx juasoh` current, security audits, safe deploys and phone video editing. See [docs/skills.md](docs/skills.md).

Usage examples
- Run a repo scan:
  node skills/repo-context/scan.js

- Create a branch and run quality gates (local):
  node skills/ship-it/ship-it.js --branch feature/my-change

- Create a draft PR (requires authenticated `gh`):
  node skills/ship-it/ship-it.js --branch feature/my-change --create-pr

Contributing
- Customize instruction files to match your preferences.
- Add or improve skill implementations under `skills/`.

License
- This scaffold includes an MIT license in LICENSE. Update the copyright line in LICENSE to your preferred form.

Notes
- This is an actively maintained personal toolkit. Always back up important branches before experimenting with automation.