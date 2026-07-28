---
id: experiment-with-scriptc-native-compilation
title: Experiment with scriptc native compilation
status: in-progress
priority: P2
owner: codex
owner_type: agent
agent_id: codex
tags: [libs]
created_at: 2026-07-28
closed_at: null
---

## Context

scriptc 0.0.17 is globally installed and is a very new experimental compiler
for turning ordinary TypeScript into native executables. Docket currently ships
as a Bun-targeted single-file script and uses Bun-specific APIs in its source.

## Objective

Measure scriptc's current compatibility with Docket and leave a reproducible
prototype or, where compilation is blocked, a precise compatibility report
grounded in actual compiler diagnostics.

## Constraints

- Keep Bun's existing `task` artifact and normal build workflow unchanged.
- Do not add scriptc as a project dependency; use the globally installed CLI.
- Keep generated native binaries and compiler translation units untracked.
- Do not paper over unsupported behavior with unsafe semantic changes.

## Acceptance Criteria

- [ ] Record the installed scriptc version and reproducible commands.
- [ ] Run scriptc coverage against representative Docket entry points.
- [ ] Attempt a native build and capture the first actionable compatibility
      boundaries.
- [ ] Add a minimal native experiment only if it exercises real Docket logic
      without altering the supported Bun distribution.
- [ ] Verify the normal Bun build, typecheck, and tests still pass.

## Implementation Checklist

- [ ] Baseline the current Bun CLI.
- [ ] Probe scriptc static and dynamic coverage.
- [ ] Build and smoke-test the smallest useful native surface.
- [ ] Document results, limitations, artifact sizes, and next steps.
- [ ] Run repository verification.

## References

- Upstream: https://github.com/vercel-labs/scriptc
- Documentation: https://scriptc.dev/

## Notes

## Task Log

<!-- docket:task-log:start -->

### Commits

### Implementation Notes

### History

- 2026-07-28T13:00:04.100Z — task created by human
<!-- docket:event id=create-2026-07-28T13:00:04.100Z -->

- 2026-07-28T13:00:31.638Z — task triaged needs-triage -> ready-for-agent
<!-- docket:event id=triage-2026-07-28T13:00:31.638Z -->

- 2026-07-28T13:00:31.687Z — codex claimed task
<!-- docket:event id=claim-2026-07-28T13:00:31.687Z -->

<!-- docket:task-log:end -->
