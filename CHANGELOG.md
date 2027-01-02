# Changelog

What changed in this repo, newest first. The [changelog skill](skills/changelog/SKILL.md) says how to write an entry.

## 2027-01-01

- **New:** A phone-video-editor skill. It covers planning, editing and posting short videos, and lists the creators I use as references, with a link and what to take from each. (#9)
  - **How it works:** A written guide. Whenever I send a new profile, the assistant adds it to the list in the same turn.
  - **Trade-off:** The list is kept by hand in more than one copy, so a copy can fall behind until it's updated.
- **New:** A research-and-compare skill. For any new topic, the assistant researches it, looks at what other people in the same space are doing, and proves the answer with measurable checks. For opinion questions it says where my work is better, worse or the same as theirs. (#8)
  - **How it works:** A written guide with an 8-step checklist, a table of where to find peers by topic (Instagram and TikTok first for social media), and three example test prompts in `evals.json`.
  - **Trade-off:** Full research makes answers slower, so quick facts and follow-ups skip the peer comparison and checks.

## 2026-12-31

- **New:** Two skills: one for auditing a project's security, and one for deploying to AWS safely. (#7)
  - **How it works:** Written guides an assistant follows. Nothing changes live without my approval.
  - **Trade-off:** Stricter deploys mean the list of server changes appears after merging, not on the pull request.
- **Improved:** The changelog skill now asks for how a change works and what was traded off, under the plain-English note. (#6)
  - **How it works:** Two extra parts per entry. On juasoh.com they're folded away until someone opens them.
  - **Trade-off:** Entries take longer to write, and a reason nobody recorded is left out instead of guessed, so some older entries won't have one.
- **New:** A skill that keeps my npm package, `npx juasoh`, up to date whenever my projects or links change. (#5)
- **New:** A changelog skill. Whenever one of my repos changes, it gets a plain-English entry like these. (#4)
- **New:** Seven guides for building and showing a site: case studies, pictures, documentation, plain wording, short videos, diagrams and visitor counts. (#3)

## 2026-08-24

- **New:** First version. Instructions and small tools for scanning a project, writing docs, adding tests and preparing a release.
