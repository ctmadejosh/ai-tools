# ship-it Skill

Purpose
- Provide an opinionated, safe workflow to implement changes: create a branch, run quality gates, and produce a PR draft. Stop before push unless explicitly authorized.

Primary responsibilities
- Create a well-named branch and format commit messages according to repo rules
- Run quality gates (lint, type-check, tests, build)
- Generate a PR draft with a descriptive title and body using repository context
- Provide an explicit stop before push/merge unless the user approves automated push

CLI examples
- Create branch and run gates (local only):
  node skills/ship-it/ship-it.js --branch feature/add-thing

- Create branch, run gates, and create a draft PR (requires authenticated gh):
  node skills/ship-it/ship-it.js --branch feature/add-thing --create-pr

Output
- Console progress and exit code reflecting success/failure of quality gates
- Draft PR URL (if --create-pr passed) but do not merge

Safety
- The default behavior stops before any remote mutation.
- When creating PRs, use `gh` with the user's credentials; the script will not prompt for tokens via chat.