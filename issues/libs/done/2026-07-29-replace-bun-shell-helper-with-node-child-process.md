---
id: replace-bun-shell-helper-with-node-child-process
title: Replace Bun shell helper with Node child process
status: done
priority: P2
owner: codex
owner_type: agent
agent_id: codex
tags: [libs]
created_at: 2026-07-29
closed_at: 2026-07-29
---

## Context

Docket uses Bun's `$` tagged-template shell helper for Git commands, backend
detection, and invoking AI CLIs. This keeps the whole CLI tied to `bun-types`
and contributes dynamic-only sites in scriptc coverage.

## Objective

Replace `$` with a dependency-free `node:child_process` adapter while
preserving argument boundaries, stdout capture, quiet JSON behavior, exit
failures, environment overrides, and source/bundle compatibility.

## Constraints

- Do not invoke a shell or concatenate command strings.
- Keep unrelated Bun APIs unchanged in this pass.
- Preserve the existing Bun distribution and behavior.
- Measure the scriptc coverage change after implementation.

## Acceptance Criteria

- [x] No `from "bun"` `$` imports or `$` tagged templates remain.
- [x] Git and AI CLI subprocess calls use argument arrays.
- [x] Existing source and bundled compatibility tests pass.
- [x] New adapter behavior has focused unit coverage.
- [x] scriptc static and dynamic coverage is rerun and documented.

## Implementation Checklist

- [x] Add a small child-process adapter.
- [x] Migrate repository Git operations.
- [x] Migrate commit evidence, backend detection, and AI CLI invocation.
- [x] Regenerate the bundled `task` artifact.
- [x] Run full repository and scriptc verification.

## References

- Follow-up:
  `issues/libs/done/2026-07-28-experiment-with-scriptc-native-compilation.md`

## Notes

- `runProcess()` uses `execFileSync` with argument arrays and no shell.
- The focused scriptc probe compiles 9 of 9 statements statically and runs as
  a 404,784-byte Linux x86-64 executable.
- Whole-CLI coverage improved from 1,473 of 1,632 statements static with 26
  dynamic-required sites to 1,489 of 1,634 static (91%) with 2 dynamic sites.
- `bun run build`, `bun run typecheck`, 107 tests, `bun run check`,
  `./task config validate`, `./task doctor`, and `git diff --check` passed.
- `./task lint` remains blocked only by the pre-existing unstructured
  `issues/automation/done/docket-automation-decisions-2026-07-28.md`.

## Task Log

<!-- docket:task-log:start -->

### Commits

- `e6d96d3951a6` replace-bun-shell-helper-with-node-child-process: use execFileSync
<!-- docket:commit hash=e6d96d3951a6637693baf8be34c6d67b79f5a38a -->

### Implementation Notes

### History

- 2026-07-29T02:09:59.899Z — task created by human
<!-- docket:event id=create-2026-07-29T02:09:59.899Z -->

- 2026-07-29T02:10:18.691Z — task triaged needs-triage -> ready-for-agent
<!-- docket:event id=triage-2026-07-29T02:10:18.691Z -->

- 2026-07-29T02:10:18.747Z — codex claimed task
<!-- docket:event id=claim-2026-07-29T02:10:18.747Z -->

- 2026-07-29 — task closed by codex
<!-- docket:event id=close-2026-07-29 -->

<!-- docket:task-log:end -->
