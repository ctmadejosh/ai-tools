# Skills and CLI tools

This document describes the operational skills implemented in this repository and how to use them.

repo-context (skills/repo-context)
- scan.js: Produces repo-context-summary.json and prints a JSON summary of detected languages, package.json metadata, workflows, top-level folders, and license.
- Usage: node skills/repo-context/scan.js

ship-it (skills/ship-it)
- ship-it.js: Creates a feature branch, runs quality gates (npm ci, lint, tests), and can create a draft PR via gh if --create-pr is passed.
- Usage: node skills/ship-it/ship-it.js --branch feature/my-change [--create-pr]

docs-agent (skills/docs-agent)
- generate-docs.js: Creates a simple ADR file in docs/ with Context/Decision/Consequences sections.
- collect-context.js: Walks the repo and collects short previews of code and docs into docs/context.md for authoring reference.
- Usage: node skills/docs-agent/collect-context.js docs/context.md

test-agent (skills/test-agent)
- add-test.js: Add a sample test file to tests/ for manual scaffolding.
- generate-tests.js: Heuristically inspects src/ for module.exports and creates small smoke tests for exported functions.
- Usage: node skills/test-agent/generate-tests.js

release-agent (skills/release-agent)
- release.js: Bumps patch version in package.json and appends to CHANGELOG.md (local-only by default).
- gh-release.js: Same as release but with an option --publish to tag, push, and create a GitHub release using gh. Use with care.
- Usage: node skills/release-agent/gh-release.js [--publish] [--notes "Release notes"]

Skills for building, showing and securing sites

These are written guides with no script. They describe how juasoh.com and its subdomains are built.

| Skill | Use it to |
|---|---|
| [project-case-study](../skills/project-case-study/SKILL.md) | Give every public subdomain a project card or case study, backed by GitHub links and documentation |
| [project-thumbnail](../skills/project-thumbnail/SKILL.md) | Give every subdomain and project a relevant picture, on its card and when its link is shared |
| [system-docs](../skills/system-docs/SKILL.md) | Write docs that explain a system end to end |
| [plain-english-first](../skills/plain-english-first/SKILL.md) | Write text anyone understands, with technical detail one step away |
| [explainer-video](../skills/explainer-video/SKILL.md) | Make a 30-second narrated video |
| [architecture-diagram](../skills/architecture-diagram/SKILL.md) | Add an interactive diagram to a case study |
| [subdomain-analytics](../skills/subdomain-analytics/SKILL.md) | Count visitors on a new subdomain without exposing private ones |
| [changelog](../skills/changelog/SKILL.md) | Add an entry every time a repo or site changes: plain English first, then how it works and the trade-offs |
| [update-npm-package](../skills/update-npm-package/SKILL.md) | Keep `npx juasoh` up to date with the projects and links on juasoh.com |
| [security-audit](../skills/security-audit/SKILL.md) | Check a site or repo for security problems, fix them on a branch and report |
| [secure-deploys](../skills/secure-deploys/SKILL.md) | Deploy to AWS from GitHub without stored keys or broad access |
| [research-and-compare](../skills/research-and-compare/SKILL.md) | Research any new topic, compare the work with what peers do (better, worse or the same), and prove it's solved with measurable checks |
| [phone-video-editor](../skills/phone-video-editor/SKILL.md) | Plan, edit and post short videos from a phone, using a list of reference creators |

To use them in Claude Code, copy the folders you want into `~/.claude/skills/`.

Notes
- Many of these tools assume Node.js and the gh CLI are available for advanced actions (creating PRs or releases).
- Automation is conservative: by default scripts avoid making remote changes unless the user explicitly requests publishing or PR creation.
