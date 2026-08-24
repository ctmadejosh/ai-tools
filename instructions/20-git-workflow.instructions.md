# 20-git-workflow

Purpose
- Describe a lightweight, reproducible git workflow that automated skills and humans both follow.

Branching
- Use short, descriptive branch names with a prefix, for example:
  - feature/<short-description>
  - fix/<short-description>
  - chore/<short-description>
  - hotfix/<short-description>
- Avoid direct commits to the protected default branch (main/master).

Commits
- Prefer Conventional Commits format for clear history and release automation, e.g.:
  - feat(auth): add token refresh endpoint
  - fix(ui): correct button alignment on mobile
  - chore(deps): update dependency xyz
- Commit message body should answer: what changed, why, and verification steps.

Pull Requests
- Required PR sections (use the PULL_REQUEST_TEMPLATE.md):
  1. What changed — short summary
  2. Why — rationale and alternatives considered
  3. Verification steps — how to test locally or via CI
  4. Risk & roll-back plan — known risks and mitigation
- Link related issue(s) in the PR description.
- Add reviewers and set an explicit wait for approvals when sensitive areas are touched.

Automation
- Skills should draft PRs but stop before pushing or merging unless explicitly authorized by the user.
- Release automation may rely on Conventional Commits to generate changelogs and determine semver bumps.

Strict mutation rule
- ALL changes to repository code, documentation, configuration, or workflow files must be made via a pull request. The only exceptions are emergency maintenance performed directly by the repository owner and explicitly documented in a top-level runbook.
- Automated scripts must never push directly to main/master; they must create branches and open draft PRs for human review.