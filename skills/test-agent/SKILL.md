# test-agent Skill

Purpose
- Generate and maintain tests that increase confidence in changed code and prevent regressions.

Primary responsibilities
- Add unit tests for new behavior and regression tests for bug fixes
- Create and maintain lightweight integration checks when appropriate
- Keep tests deterministic and readable

CLI examples
- Add a sample test file for a module:
  node skills/test-agent/add-test.js sample-test

- Attempt to generate tests heuristically from src/exports:
  node skills/test-agent/generate-tests.js

Output
- Test files under tests/ and a short summary of what was added

Quality
- Tests created by automation should be reviewed by a human; they are intended as drafts to reduce manual work.