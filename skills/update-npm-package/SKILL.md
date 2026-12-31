---
name: update-npm-package
description: Keep Josh's npm package (npx juasoh) up to date with everything he's built. Use whenever a project, case study, link, job title or resume changes on juasoh.com, or a new site or app is launched, even if nobody mentions the package.
---

# update-npm-package

`npx juasoh` is Josh's card in the terminal. It lists his projects and case studies. The code is in `ctmadejosh/juasoh`, and npm serves the last published version, so a change on the website doesn't reach it until a new version goes out.

**The rule:** when something the package shows has changed, the work isn't finished until the package has a pull request for it.

## When it needs an update

| What changed | Update the package? |
|---|---|
| A project or case study was added, removed or reworded | Yes |
| Name, role, employer, email, resume, LinkedIn or GitHub link | Yes |
| A new site, app or repo | Yes, once it has a card on juasoh.com. Do that first with [project-case-study](../project-case-study/SKILL.md) |
| Anything kept off juasoh.com | No. Never add it: the package is public |
| Design, fixes, tests or upkeep that don't change the above | No |

If you're not sure, run the check in step 1. It compares the package with the website.

## Steps

Wait until the website change is merged, because the package copies from the website's `main` branch. Several changes on one day can share an update.

1. In an up-to-date copy of `ctmadejosh/juasoh`, on Node.js 22.18 or later:

   ```sh
   npm ci
   npm run sync -- --check
   ```

   "Up to date" means there's nothing to do. Stop here.
2. If a pull request for an update is already open, add to its branch and keep its version number. Otherwise start a branch.
3. Run `npm run sync`, then read `git diff src/site.json`. Everything in it should already be public on juasoh.com. Don't edit the file by hand; fix the website instead.
4. For a new update, run `npm version patch --no-git-tag-version`. Use `minor` if the command itself can do something new.
5. Add an entry to `CHANGELOG.md`, with the version in the heading. See [changelog](../changelog/SKILL.md).
6. Run `npm test`, then try it the way people will:

   ```sh
   npm pack --pack-destination /tmp
   cd /tmp && npx -y ./juasoh-VERSION.tgz --projects
   ```

   If it prints nothing, it's broken, even though it reports no error.
7. Open a pull request that says what changed in the list.

## Publishing

**Merging the pull request publishes it to npm.** A published version can't be changed or used again, so merge only when Josh says so.

After the merge, check that it arrived:

```sh
npm view juasoh version
```

If the publish job failed on permissions, npm doesn't trust the repo yet. Josh has to do the one-time setup in the package's README, signed in to npmjs.com. Then re-run the job. Never ask him for an npm password or token.
