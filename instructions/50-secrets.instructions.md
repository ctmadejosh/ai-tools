# 50-secrets

Purpose
- Define safe secret handling for a personal AI tooling repo so automation never exposes credentials.

Rules
- Never paste secrets into chat, files, or commits. Only reference env var names (e.g., GITHUB_TOKEN).
- Store secrets in your OS keyring or GitHub Actions secrets for CI usage.
- Use secret scanning tools (git-secrets, gh-secret-scanner, or service-specific scanners) before merging.

Incident response
1. Revoke compromised credentials immediately.
2. Rotate secrets and update dependent systems.
3. Create an incident note in your runbook and document remediation steps.

How automation should behave
- Skills may reference env var names but must never log secret values.
- When a skill requires temporary elevated access, prompt for interactive authentication rather than accepting tokens via chat.

CI guidance
- Do not hardcode tokens in workflow files. Reference secrets via GitHub Actions secrets or equivalent.
- Limit scopes of tokens used by automation (least privilege).