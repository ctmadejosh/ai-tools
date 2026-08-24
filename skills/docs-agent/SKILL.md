# docs-agent Skill

Purpose
- Produce high-quality documentation artifacts: ADRs, RFCs, runbooks, onboarding guides, and release notes — with citations to code and evidence where possible.

Primary responsibilities
- Read and summarize relevant source files before generating docs
- Create ADRs and RFCs with a clear "Context, Decision, Consequences, Verification" structure
- Produce release notes that summarize commits, PRs, and changelog entries

CLI examples
- Create an ADR:
  node skills/docs-agent/generate-docs.js "Use Node 18" "Josh"

- Collect contextual snippets for docs:
  node skills/docs-agent/collect-context.js --out docs/context.md

Output
- Markdown files placed under docs/ with standard frontmatter when appropriate
- A short summary printed to stdout to use in PR descriptions

Quality
- Cite file names and line ranges when quoting code or configuration so reviewers can verify assertions.