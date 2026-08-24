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

Notes
- Many of these tools assume Node.js and the gh CLI are available for advanced actions (creating PRs or releases).
- Automation is conservative: by default scripts avoid making remote changes unless the user explicitly requests publishing or PR creation.
