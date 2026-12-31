---
name: security-audit
description: Audit a website, app or repository for security problems and fix them safely. Use when asked for a security review, audit or hardening, when handed a list of findings from someone else, or before a project goes public.
---

# security-audit

Find what is really wrong, fix it on a branch, and leave production to Josh.

## Order of work

1. **Look first.** Read the current code and config, and check the live site with requests that change nothing. Note the commit you reviewed.
2. **Check every finding against the code** before changing anything, including ones from a handoff or another tool. Mark each one: verified, not reproduced, or needs access you don't have.
3. **Fix in this order:** access to servers and data, abuse of public inputs, supply chain, then everything else. Polish comes last.
4. **One branch, one pull request.** Never push to the main branch, deploy, change live settings or rotate secrets without Josh's yes.
5. **Prove each fix.** A new test should fail on the old code and pass on the new.
6. **Report**, then give the rollout steps in order, with how to undo each.

## What to check

| Area | Questions |
|---|---|
| Cloud access | What can a pull request or branch reach? Can a role read user data it has no need for? Can it give itself more? |
| State and secrets | Who can write infrastructure state? Are secrets, account numbers or emails in code, logs or history? |
| Public inputs | Is there a limit per sender, counted on the server? Does bad input get a clear rejection, not a crash? |
| Sign-in | Is it checked on the server for every private route? Is a second factor required? |
| Browser | Security headers, content security policy, third-party scripts, consent before analytics. |
| Supply chain | Build steps pinned to exact versions, dependency advisories, secret scanning, branch rules. |
| Public data | Does a status page or API return more than it needs to? |
| Privacy wording | Does the privacy page match what the code does, including how long data is kept? |

## Rules

- Never weaken a control to make a test pass, and never skip a test.
- Never test attacks against production.
- Severity follows real impact and who could do it. Don't inflate it.
- Don't say a check passed unless you ran it. Don't claim legal compliance.
- In public places (commits, changelogs, pull requests, docs), say what was tightened, not how to exploit what's still open.

## The report

Keep it private. Include: a short summary; a table of ID, severity, status, file and line, finding, impact and fix; files changed and why; test commands and results; what still needs checking elsewhere; rollout and rollback; remaining risks.
