---
name: subdomain-analytics
description: Add visitor counting to a new juasoh.com subdomain without exposing private sites or private page addresses. Use when a subdomain is launched, or when a site's visits are missing from the private Sites tab.
---

# subdomain-analytics

All sites report to one Google Analytics property, and the hostname tells them apart. Josh sees the numbers on the site's private Sites tab.

The tag and how the tab works: [docs/subdomain-analytics.md](https://github.com/ctmadejosh/joshua-asoh-portfolio-website/blob/main/docs/subdomain-analytics.md) in the website repo.

## Steps

1. **Check that it should have the tag.** Skip sites behind a login and sites that belong to a business, unless Josh asks.
2. **Look for private addresses.** If a page address, the part after `#`, a title or a file name can name a person or a private section, the default tag would send it to Google. Turn off automatic page views, send one with a fixed address and title, and turn off enhanced measurement for downloads and clicks. If you can't be sure, don't add the tag.
3. **Work from the real source.** Compare it with the live site first. If they differ, stop and ask Josh, or you could publish unfinished work.
4. **Add the tag** to the `<head>` of every page. If the site sends a Content-Security-Policy, allow the Google hosts listed in the doc.
5. **Get Josh's OK, then publish.** Open the live site and check that the tag loads, the page still works, and there are no console errors.
6. **Add the site to the list** on the Sites tab. The list is stored as data. Never write it into code or docs.

## Keep unlisted sites unlisted

Unless Josh says a site can be public:
- No sitemap, and no link from a public page.
- Send `X-Robots-Tag: noindex, nofollow`.
- Never write its name in a public repo, commit or pull request.
- Unlisted isn't private: certificate logs show every hostname. Anything that must stay private needs a login.

When Josh does make one public, use the `project-case-study` skill.
