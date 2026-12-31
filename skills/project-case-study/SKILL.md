---
name: project-case-study
description: Add a project card or case study to juasoh.com for something Josh built, backed by GitHub links and documentation. Use whenever a new site, app or subdomain is built or launched, or when asked whether the portfolio is up to date.
---

# project-case-study

**The rule:** every subdomain gets a project card or a case study on juasoh.com, unless Josh keeps it private. Building the site isn't finished until that's decided.

Works in the website repo, `ctmadejosh/joshua-asoh-portfolio-website`.

## 1. Decide if it can be public

A subdomain is **private until Josh says otherwise**. If he hasn't said, ask him once, then follow the answer.

If it's private:
- Don't add a card, a card thumbnail, a case study, documentation, a sitemap entry or a link.
- Don't name or describe it in code, tests, commits, branch names or pull requests. The website repo and this one are public. "A private site for someone" is still a mention.
- Tell Josh in the conversation that you left it out, not in the pull request.

A site made for someone else, or with other people's names, photos or details in it, stays off unless Josh says those people are fine with it. A client's site needs the client's OK.

## 2. Pick the size

| Use | When |
|---|---|
| **Project card** (`src/data/projects.ts`) | One or two sentences cover it: a game, a tool, an experiment |
| **Case study** (`src/data/work.ts`) plus a card | There was a real problem, decisions worth explaining, and a result |

If Josh asked for one of them, use that.

## 3. Collect the facts

Read the project's code and open the live site. Every number and feature must come from one of them. If something isn't built, tested or used by real people yet, say so. Don't guess at users, savings or dates.

## 4. Write the documentation first

Create `docs/projects/<slug>.md` in the shape of the pages already there, following the `system-docs` skill, and add a row to `docs/projects/README.md`. The case study can only claim what this page or public code backs up.

Leave out private addresses, account names, tokens, resource IDs and other people's details.

## 5. Add the entry

- Card: `title`, `context`, `description`, `stack`, `status` (`Live` or `Beta`, or leave it out if finished), `links`, and `caseStudy` if it has one.
- Case study: fill in the `CaseStudy` type. Plain English first in `lede`, `tldr` and `facts`; technical detail goes in the sections (see `plain-english-first`). If the project connects to other services, one section explains how.

**Links are required:**
1. The live site, if it's public.
2. The code on GitHub, if the repo is public.
3. The documentation page, always for Josh's own projects.
4. If the code isn't public, `codeNote` says why in one sentence.

Never make a repo public to get a link. Check its files and history for private data, then ask Josh. Work for an employer has no docs page, because the code belongs to the employer; `codeNote` says that.

## 6. Add the visuals

- **Thumbnail, required:** use the `project-thumbnail` skill for the card, and for the subdomain's own link preview.
- The case study's link preview: `npm run og`, and commit only the new image.
- Video: use the `explainer-video` skill.
- Diagram, if several parts talk to each other: use the `architecture-diagram` skill.

The video and diagram can come later. If you skip one, tell Josh which.

## 7. Check and open a pull request

```bash
npm run lint && npm run typecheck && npm run build && npm run test:e2e
```

`e2e/evidence.spec.ts` fails if a project has no GitHub link or thumbnail, or a linked page is missing. Look at the new page at phone and desktop width. Search the diff for private names before you push, including the commit message.

Open the pull request with the preview link. **Merge only when Josh says to.**
