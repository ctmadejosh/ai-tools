---
name: system-docs
description: Write a README or system document that lets Josh explain a project end to end to an engineering manager. Use for new projects, for missing or outdated docs, and before a case study.
---

# system-docs

The test for a document: could Josh read it once and explain the whole system in an interview, including why it was built that way?

## Read before writing

Read the code, config, deploy files and tests. Every statement needs a source in them. Where the code and an old document disagree, the code wins; fix the document.

## What to cover

Skip a section only if the system has nothing for it. If the answer is "none", such as no queue, say so in one line when a reader would wonder.

1. **The 60-second version**: a short paragraph Josh could say out loud.
2. **A diagram** in Mermaid: the parts, and what moves between them.
3. **The problem**, and how it went from idea to live.
4. **Data flow**: one real request, step by step.
5. **Storage**: each table or store, its keys, and why it has that shape.
6. **Caching and queues**: what's cached, for how long, and what happens when a job fails or runs twice.
7. **Data sources and scripts**: where data comes from, what each script does, when it runs.
8. **Security**: who can do what, and where secrets are kept (names only, never values).
9. **Connections to other services**: how each account gets connected, what permissions it asks for, where the token is kept, and what happens when it expires.
10. **Trade-offs**: what was chosen, instead of what, and the cost.
11. **How to build it again**, from an empty folder, with commands that work.

## Style

- Clear and short. Tables for lists of things, sentences for reasons.
- Explain a term the first time it's used.
- State limits honestly: "This stops accidents, not a determined attacker."
- Run every command you include. If you couldn't run one, say so.

## Where it goes

- In the project's own repo: `README.md` for the short version, `docs/ARCHITECTURE.md` for the full one.
- For a project whose code isn't public: `docs/projects/<slug>.md` in the website repo, with private details left out (see `project-case-study`).

Update the document in the same pull request as the change it describes.
