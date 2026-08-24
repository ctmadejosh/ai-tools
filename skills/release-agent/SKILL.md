# release-agent Skill

Purpose
- Orchestrate safe releases: bump versions, generate changelogs, and optionally create GitHub releases while validating release gates.

Primary responsibilities
- Verify the repository's semver strategy (major/minor/patch rules)
- Bump versions in package manifests and update CHANGELOG.md
- Validate that CI gates have passed before tagging or creating a release
- Optionally create a GitHub release using `gh` when explicitly requested

CLI examples
- Bump patch and append changelog:
  node skills/release-agent/release.js

- Bump and publish a GitHub release (requires gh and auth):
  node skills/release-agent/gh-release.js --publish --notes "Release notes here"

Safety
- By default the script modifies only local files and stops; publishing or tagging remote repositories requires an explicit flag and authenticated `gh`.