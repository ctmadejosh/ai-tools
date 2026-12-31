---
name: explainer-video
description: Make a 30-second narrated video for a juasoh.com case study or page, in plain English with an optional technical version. Use when a case study is added, or when asked for a video that explains a project.
---

# explainer-video

A video is a list of scenes in a data file. A script narrates it, films it and writes the captions, so a change means editing text and running one command.

Works in the website repo. Setup, scene types and how it works: [docs/explainer-videos.md](https://github.com/ctmadejosh/joshua-asoh-portfolio-website/blob/main/docs/explainer-videos.md).

## Steps

1. Add an entry to `src/data/explainers.ts`. For a case study, `id` is its slug and the page finds the video by itself. Anywhere else, add `<ExplainerVideo id="…" />`.
2. Write the `plain` version, then a `technical` one if engineers would want it. A shape that works: title, the problem, the idea or the flow, the result, close. That's five or six scenes and about 75 words.
3. Check the scenes as pictures, which takes seconds: `npm run videos -- <slug> --stills`
4. Render it: `npm run videos -- <slug>`
5. Commit the script, `public/explainers/` and `src/data/explainerFiles.json` together. A test fails if the script and video don't match.

## Rules

- Use only facts and numbers already on the site. Label team figures as the team's.
- The plain version has no acronym or product name that needs explaining.
- Example conversations are labelled as examples.
- A render stops if it's over 36 seconds or text leaves the frame. Shorten the words; don't raise the limit.
- The voice misreads some acronyms and names. If you can't listen to it, say so and ask Josh to.
