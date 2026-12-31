---
name: architecture-diagram
description: Add an interactive architecture diagram to a juasoh.com case study, with plain and technical labels and paths to trace. Use when asked to show how a system fits together, or when a system that has a diagram changes.
---

# architecture-diagram

Works in the website repo. Diagrams are data in `src/data/architecture.ts`, keyed by case study slug. Adding an entry gives that case study an Architecture section.

## Steps

1. **Read the real system**: code, config and deploy files. Draw what runs today, not what's planned.
2. **List the parts** (`nodes`). Each has two names: `plain` ("Front door") and `technical` ("API Gateway"). Keep labels to about 18 characters and details to about 22, because they don't wrap.
3. **Connect them** (`edges`). An arrow points the way the request or data goes.
4. **Group them** (`zones`) by where they run, such as Cloudflare or AWS.
5. **Write the journeys**: things that happen, such as "You send me a message". Each lists the parts it touches in order, with a plain and a technical sentence. Every part must be in at least one journey. If the system signs in to other services, one journey shows how an account gets connected.
6. **Place everything twice**, for `wide` and `narrow` screens. Arrows shouldn't cross a box or a label.
7. **Write `alt`**: the whole drawing as text, for screen readers.
8. Link to the full write-up on GitHub, and update that write-up to match.

## Check

Run `npx playwright test e2e/architecture.spec.ts`, then look at the drawing at phone and desktop width, in both wordings, with each journey selected. The test can't see overlaps.

## Rules

- Plain wording shows first.
- The diagram is public. Leave out account IDs, private addresses and anything that helps an attacker.
- When the system changes, change the diagram in the same pull request.

For a diagram in a Markdown file, use Mermaid, which GitHub draws by itself.
