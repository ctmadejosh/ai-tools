# repo-context Skill

Purpose
- Quickly gather a concise, machine-readable summary of a repository's structure, languages, build/test commands, and key risks.

Primary responsibilities
- Detect repo type(s) and primary language(s) (Node, Python, .NET, etc.)
- Read build manifests (package.json, pyproject.toml, csproj) and extract scripts/commands
- Identify CI workflows, license, and top-level folders
- Produce a constraints summary that other skills can use before making edits

Outputs
- JSON summary written to repo-context-summary.json and printed to stdout
- Human-friendly short report for PR descriptions and change plans

CLI examples
- node skills/repo-context/scan.js
- npx ai-tools-scan (when installed as a package)

Behavior
- Always read repository files before proposing structural changes.
- When uncertain, include paths scanned and any missing evidence in the output so downstream skills make conservative choices.

Notes
- This skill is intended to be the first step in any automated multi-file edit flow.