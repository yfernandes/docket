---
id: replace-bun-shell-helper-with-node-child-process
title: Replace Bun shell helper with Node child process
status: in-progress
priority: P2
owner: codex
owner_type: agent
agent_id: codex
tags: [libs]
created_at: 2026-07-29
closed_at: null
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

- [ ] No `from "bun"` `$` imports or `$` tagged templates remain.
- [ ] Git and AI CLI subprocess calls use argument arrays.
- [ ] Existing source and bundled compatibility tests pass.
- [ ] New adapter behavior has focused unit coverage.
- [ ] scriptc static and dynamic coverage is rerun and documented.

## Implementation Checklist

- [ ] Add a small child-process adapter.
- [ ] Migrate repository Git operations.
- [ ] Migrate commit evidence, backend detection, and AI CLI invocation.
- [ ] Regenerate the bundled `task` artifact.
- [ ] Run full repository and scriptc verification.

## References

- Follow-up:
  `issues/libs/done/2026-07-28-experiment-with-scriptc-native-compilation.md`

## Notes

## Task Log

<!-- docket:task-log:start -->

### Commits

### Implementation Notes

### History

- 2026-07-29T02:09:59.899Z — task created by human
<!-- docket:event id=create-2026-07-29T02:09:59.899Z -->

- 2026-07-29T02:10:18.691Z — task triaged needs-triage -> ready-for-agent
<!-- docket:event id=triage-2026-07-29T02:10:18.691Z -->

- 2026-07-29T02:10:18.747Z — codex claimed task
<!-- docket:event id=claim-2026-07-29T02:10:18.747Z -->

<!-- docket:task-log:end -->
