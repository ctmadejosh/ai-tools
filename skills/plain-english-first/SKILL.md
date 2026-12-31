---
name: plain-english-first
description: Write or review website copy, case studies and app text so anyone understands the first thing they see, with technical detail one step away. Use for any text a visitor reads on Josh's sites.
---

# plain-english-first

Technical wording at the top of a page is a barrier to entry. The first things a visitor sees must make sense to someone who doesn't write software. Engineers and hiring managers still get the detail, behind a switch or further down.

## Order on the page

1. What it is and who it's for, in one sentence.
2. The video, if there is one, near the top and easy to spot.
3. What it does for people, with a real number if there is one.
4. Technical detail: a "Plain English / Technical" switch, or its own section.

## Writing it

- Say what happens, not what it's built with: "It's saved before it's emailed, so an email problem can't lose it."
- Swap the term for its effect. If a term has to stay, explain it in the same sentence.
- Short sentences, one idea each. Use "I" for Josh's own work and "the team" for team results.
- Buttons say what they do: "Open the app", not "Learn more".
- Plain isn't vague. Keep the numbers, and never change a fact to make it simpler.

| Technical | Plain |
|---|---|
| 144 pull requests merged across 21 repositories | 144 of my own changes added to the platform engineers use |
| Pre-rendered static assets on an edge network | The page is already finished and waiting, so it shows up fast |
| Idempotent publishing | It never posts the same thing twice |

## In the website repo

- Home page text has both versions: the normal fields plus `plain`, in `src/data/site.ts`. New home page text needs both.
- The switch is `src/components/site/WordingToggle.tsx`. Reuse it.
- Plain is the default.

## Check

Read only what's visible before scrolling, on a phone. If a friend outside tech couldn't say what the thing does and why it matters, rewrite it. Text must never cover a person's face in a photo.
