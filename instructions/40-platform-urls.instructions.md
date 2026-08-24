# 40-platform-urls

Purpose
- Keep canonical platform and service URLs and organization/user slugs so automated tools know where to create PRs, open dashboards, or report incidents.

What to include
- GitHub organization or user (example: github_login in me.yml)
- CI/CD URL or dashboard (GitHub Actions, CircleCI, etc.)
- Package registries you publish to (npm, PyPI, GitHub Packages)
- Cloud console defaults (AWS, GCP, Azure) if you use them

Examples
- github: https://github.com/ctmadejosh
- npm registry: https://registry.npmjs.org/

Why
- Skills that open PRs, create releases, or aggregate metrics need canonical targets for consistent automation.