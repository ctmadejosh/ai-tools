# 10-defaults

Purpose
- Establish repository-wide defaults so automated tools make consistent decisions.
- Define tool preference order for tasks performed by agent skills.

Defaults to record
- Default branch: main (or master) — state it explicitly in me.yml
- Model policy: Opus 5 for planning and final synthesis; fast-edit model for bulk mechanical edits
- Tool preference order (example):
  1. Repo-local skills and scripts
  2. Native CLIs present on the machine (gh, npm, dotnet, python)
  3. External REST/APIs when required

Quality gate sequence (enforced by skills/CI)
1. lint (if configured)
2. type-check (tsc, mypy, etc.)
3. test (unit/integration)
4. build/package

Guardrails
- Always read numbered instruction files before making changes (read-before-write).
- If a repo-local script exists to perform a task, prefer it over ad-hoc edits.
- For mechanical bulk edits, a faster model may be used but final output must be validated with Opus 5.

Examples
- If package.json contains "scripts.test", skills should run `npm test` rather than inventing a test command.
- If eslint is present, run it during the lint step.