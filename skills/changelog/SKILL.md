---
name: changelog
description: Add a plain-English changelog entry whenever one of Josh's repositories or sites changes. Use whenever a pull request is opened or merged, or a site is deployed, in any of his repos, even if nobody asks for a changelog.
---

# changelog

**The rule:** whenever we change one of our repos, we add a changelog entry. A change isn't finished until it has one.

## Where the entry goes

| What changed | Where the entry goes | When |
|---|---|---|
| The website repo, `ctmadejosh/joshua-asoh-portfolio-website` | `src/data/changelogs.ts`, under `this-website` | In the same pull request |
| Any other repo | `CHANGELOG.md` at the top of that repo. Create it if it's missing. If the repo already keeps a list of changes somewhere else, use that | In the same pull request |
| A project shown on juasoh.com/projects | Also in the website repo's `src/data/changelogs.ts`, under that project | In a small website pull request, once the change is live |

If a project isn't shown on juasoh.com/projects, stop at its own `CHANGELOG.md`. Never mention it in the website repo, which is public.

A project with no repo still gets a website entry if it's shown there. Use the day it was deployed.

## Writing an entry

Each entry has a date, a kind, a title and a note.

- **Date:** the day it was merged or released, Connecticut time.
- **Kind:** the first one that fits.
  - **New:** something people couldn't do or see before
  - **Improved:** something that was there and got better
  - **Fixed:** something that was broken
  - **Behind the scenes:** testing, safety and upkeep people won't notice
- **Title:** what changed, in a few everyday words. "Short videos now play on iPhone", not "Add range request support".
- **Note:** one or two sentences on what's different and why it matters. Technical detail stays in the pull request.
- **Pull requests:** their numbers. Several small ones, such as routine updates, can share one entry.

Only write what the pull request shows. If something is built but not switched on, or wasn't tested, don't write that it works.

**Leave out:** people's names, passwords and keys, private addresses, security weaknesses, and anything about a client's or employer's records. A changelog on the website is public even when the code is private.

## In a CHANGELOG.md

Newest first, grouped by day:

```md
# Changelog

## 2026-12-31

- **New:** Search in the staff area. Type a word to find a form instead of scrolling. (#16)
- **Fixed:** Sign out now ends the whole session. (#32)
```

## On juasoh.com

Copy the shape of the entries already in `src/data/changelogs.ts`. The website repo's `docs/changelogs.md` explains each field. A project that's new to the list also needs `repo` if its code is public, or `source` if it isn't. The page and its links are made from the data.

## Check

1. List the merged pull requests and make sure each number is in the changelog:

   ```sh
   gh api "repos/OWNER/REPO/pulls?state=closed&per_page=100" --jq '.[] | select(.merged_at) | "\(.number) \(.merged_at) \(.title)"'
   ```

   Add any that were missed. Closed pull requests that never merged don't count.
2. In the website repo, run the build, then `npx playwright test changelog`.
3. Read the entry as someone who doesn't write code. If a word needs explaining, change it.
