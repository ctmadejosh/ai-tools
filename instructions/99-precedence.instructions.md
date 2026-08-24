# 99-precedence

Purpose
- Provide a deterministic rule for resolving conflicts between the user's instructions, repository policies, and model defaults when automation runs.

Precedence order (highest to lowest)
1. User explicit instruction — the direct command or approval the user gives in an interaction.
2. Security and governance constraints — anything that blocks execution for safety or compliance (secrets, access control).
3. Repo-level instructions (instructions/ numbered files) — local conventions and rules.
4. Personal defaults (me.yml) — individual preferences like default_branch.
5. Model defaults — the AI model's internal defaults or global defaults.

Examples
- If a user says "create and push the branch", that overrides a repo rule that says "stop before push" only if the user also approves credentials and security checks.
- If a model suggests changing a secret file, security constraints prevent the change regardless of model confidence.

Auditability
- Skills must log the precedence decision in any automated change record (commit message, PR description) to make it clear why a non-default action was taken.

Repository mutation override
- The precedence rules do not waive the repository's strict mutation rule: all changes must be performed via pull requests unless an emergency override is explicitly granted by the repo owner.
- Any emergency direct commit must be followed by a post-facto PR describing the change, why the emergency was necessary, and steps taken to revert or reconcile the event.