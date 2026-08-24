# 00-identity

Purpose
- Record the personal identity and environment defaults used by local AI tooling and automated skills.
- Provide canonical contact information and local path conventions so automated changes can be personalized and deterministic.

Must include
- Full name and preferred display name
- Primary email address used for commits and notifications
- GitHub username and preferred repository ownership (user/org)
- Local projects directory (absolute path on your machine)
- Default branch name (main or master)
- Any personal app IDs, naming prefixes, or conventions used for project resources

Example me.yml fragment

```yaml
name: Josh Madej
email: josh@example.com
github_login: ctmadejosh
default_branch: main
projects_dir: C:/Users/josh/Projects
```

Why this matters
- Skills like `ship-it` and `release-agent` need a canonical identity to create branches, format commits, and generate release notes.
- Keeping these values in a single place (me.yml) prevents inconsistent metadata across automated edits.

Security
- Never store secrets in this file. Use environment variables for credentials and tokens.