# 30-project-management

Purpose
- Define how issues, tasks, and personal project artifacts are tracked and linked to code changes.

Key rules
- Default tracker: record the default in me.yml (e.g., github_issues).
- Artifact linking rule: always reference issue numbers in branch names, commit messages, and PRs (e.g., feature/123-add-login).
- Mutation safety: automation is read-only by default. Any tooling that mutates tracker state must request explicit approval.

Suggested workflow
1. Create an issue in the default tracker and include acceptance criteria.
2. Create a branch referencing the issue ID.
3. Include the issue link in PR and commit messages.

Labels and priorities
- Use lightweight labels for triage: bug, feature, enhancement, urgent
- Prefer simple priority: P0, P1, P2 — map these to your personal workflow.

Automation integration
- If you use external trackers (Linear, Jira), document mapping rules to GitHub issues in this file to keep skills deterministic.