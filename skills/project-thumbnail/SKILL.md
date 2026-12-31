---
name: project-thumbnail
description: Give a subdomain, app or project a relevant thumbnail, both for its card on juasoh.com and for the preview people see when its link is shared. Use whenever a subdomain or project is added, or when one is missing a picture.
---

# project-thumbnail

**The rule:** nothing launches without a thumbnail that shows what the thing is. A subdomain needs two pictures:

| Picture | Where it shows | Needed when |
|---|---|---|
| **Link preview** (`og:image`, 1200 x 630) | iMessage, LinkedIn and other apps, when someone shares the link | Every subdomain, private ones too |
| **Card thumbnail** (16:9) | The project and case study cards on juasoh.com | Only projects that may be shown publicly (see `project-case-study`) |

## What makes it relevant

Someone who sees only the picture should be able to guess what the project does.

- **Show the real thing** if it has a screen anyone may see: a screenshot of its best screen with sample data, not a login page or an empty state.
- **Draw it** if you can't show it: an employer's tool, a site that shows other people, or something with no screen. Draw the one moment that explains it, such as a barcode being scanned or a question being answered.
- Don't use a stock photo, a plain logo, or the title on a background.
- At card size, a drawing's words must be readable: five short lines at most.

## Never in a picture

- Real names, faces, messages, emails or account details, unless Josh says that person is fine with it
- An address or name of a private site, including in a browser tab or address bar
- An employer's or client's internal screens
- Made-up results that look real. Use sample data that says it's a sample, or a drawing

## Card thumbnail

In the website repo, `ctmadejosh/joshua-asoh-portfolio-website`:

1. For a screenshot, save it at 1280 x 800 as `scripts/thumbnails/<slug>.jpg` and add the slug to `SHOTS` in `scripts/thumbnails.mjs`. For a drawing, add a scene to `SCENES`. Pick a different background from the cards next to it.
2. Run `npm run thumbs -- <slug>`. It writes `public/thumbs/<slug>.jpg`.
3. In `src/data/projects.ts`, set `thumbnail` to the slug. A case study finds its picture by its own slug.
4. Commit the source and the picture together. `e2e/evidence.spec.ts` fails if a picture is missing.

## Link preview

On the subdomain itself:

1. Make a 1200 x 630 JPEG or PNG under about 300 KB: the project's name in large text beside the same picture. Keep the important parts away from the edges, because apps crop them.
2. Put it on the site and add this to the `<head>`, with the full address of the image:

   ```html
   <meta property="og:title" content="…">
   <meta property="og:description" content="…">
   <meta property="og:image" content="https://…/og-v1.jpg">
   <meta property="og:image:width" content="1200">
   <meta property="og:image:height" content="630">
   <meta property="og:image:alt" content="…">
   <meta name="twitter:card" content="summary_large_image">
   ```
3. If you change the picture, change its file name too. Apps keep the old one for a long time.

A private site's preview shows its name and nothing personal, because it appears to anyone the link is forwarded to. If the site is behind a login, the image can't load, so skip it and tell Josh.

A case study page's own link preview is separate: `npm run og`.

## Check

- Look at the picture at about 340 px wide. Can you tell what the project is?
- Look at the card on a phone and a computer, in light and dark.
- Open the image's address in a private window, to be sure it loads without signing in.
