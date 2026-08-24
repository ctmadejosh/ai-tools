# 60-engineering-quality

Purpose
- Establish engineering quality expectations for code changed by humans or automated skills.

Principles
- Fail fast and fail loudly: automated changes should surface failures in CI rather than hiding them.
- Catch only at boundaries; don't swallow errors silently.
- Test behavior, not implementation details. Prefer black-box tests when possible.
- Comment why, not what — code should be self-explanatory where possible.

Testing guidance
- Unit tests for core logic, integration tests for external interactions.
- Add regression tests for any bug fix the skill implements.
- Keep tests small and deterministic; avoid flaky network calls in unit tests.

Code review checklist
- Does this change have automated tests or updated tests?
- Are assumptions documented in code comments or the PR description?
- Are security implications considered (see 50-secrets)?

Automation constraints
- Automated tooling must run the quality gate sequence and must not merge unless configured and authorized to do so.
- Always report precise CI output in PR descriptions or release notes when automation performs changes.