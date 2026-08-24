# Copilot / Local AI Instructions Index

This file is the authoritative read-before-write index for repository-local automation and Copilot-style agents.

Read these files in numeric order before making edits. Local skills and automated agents must consult these files first.

Instruction files (read in numeric order):
- instructions/00-identity.instructions.md
- instructions/10-defaults.instructions.md
- instructions/20-git-workflow.instructions.md
- instructions/30-project-management.instructions.md
- instructions/40-platform-urls.instructions.md
- instructions/50-secrets.instructions.md
- instructions/60-engineering-quality.instructions.md
- instructions/99-precedence.instructions.md

Model policy
- Default model for planning and synthesis: Opus 5.
- For bulk mechanical edits a faster model may be used, but final validation must be performed using Opus 5.

Guidelines for agents
1. Always run `repo-context` to gather constraints and tool availability before making cross-cutting changes.
2. Never push or merge without explicit user approval (see 20-git-workflow).
3. Never log secrets; reference env var names only (see 50-secrets).
4. Record precedence decisions in commit messages or PR descriptions (see 99-precedence).

If a local instruction conflicts with a user command, follow the precedence rules documented in instructions/99-precedence.instructions.md.

Repository mutation policy
- All repository changes must be made via pull requests. Direct pushes to the default branch (main/master) are prohibited except in emergency maintenance by the repository owner.
- Automated skills and scripts must prepare changes in branches and either (a) create draft PRs or (b) provide a detailed PR body for the user to review and submit. Never perform unattended pushes or merges.