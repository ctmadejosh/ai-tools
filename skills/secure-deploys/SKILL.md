---
name: secure-deploys
description: Set up or check how GitHub Actions deploys to AWS with Terraform, without stored keys or broad access. Use when adding a deploy pipeline, writing IAM roles for CI, or reviewing an existing one.
---

# secure-deploys

A pipeline should be able to do its job and nothing else.

## The rules

1. **No stored keys.** Use GitHub's OIDC sign-in.
2. **Pull requests get no cloud access.** A pull request can edit the workflow and Terraform it runs. Run tests and scans on it; plan after merging, before the approval.
3. **Pin the trust.** Require the audience, the exact branch or environment, and the repository's permanent ID, not only its name.
4. **Protect the deploy.** A `production` environment with a required reviewer. Check the setting; code can't prove it.
5. **Plan reads settings only.** Don't attach `ReadOnlyAccess`: it can read user data. Let the plan role read state, never write it.
6. **State is one named file.** Only the deploy role writes it and its lock.
7. **Cap the roles the pipeline creates** with a permissions boundary the pipeline can't edit or remove.
8. **Limit by resource name** wherever AWS allows it, and write down why any wildcard stays.
9. **Test the rules.** Use `terraform test` to assert the trust conditions and limits, and break each on purpose once to see the test fail.
10. **Pin actions to commits** and scanners to versions.

## Rolling out tighter access

Role changes are applied by Josh, outside the pipeline, before the next deploy.

1. Say how many resources the plan should add, change and destroy, and to stop if it differs.
2. Apply, then run the deploy workflow and read its plan before approving.
3. Keep the previous commit as the way back.
4. Never re-run an older deploy afterwards: it puts older code back.

Try the change against a simulated AWS first if you can, and say what the simulation couldn't cover.

## Running commands in AWS CloudShell

- Send one line joined with `&&`. A multi-line paste can lose lines while an install is running.
- Installed tools disappear between sessions, so include the install.
- The home folder is small. Keep Terraform's downloads out of it with `export TF_DATA_DIR=/tmp/tf`.
- Never delete `terraform.tfstate`.
