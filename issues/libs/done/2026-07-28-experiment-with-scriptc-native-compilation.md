---
id: experiment-with-scriptc-native-compilation
title: Experiment with scriptc native compilation
status: done
priority: P2
owner: codex
owner_type: agent
agent_id: codex
tags: [libs]
created_at: 2026-07-28
closed_at: 2026-07-28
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

- [x] Record the installed scriptc version and reproducible commands.
- [x] Run scriptc coverage against representative Docket entry points.
- [x] Attempt a native build and capture the first actionable compatibility
      boundaries.
- [x] Add a minimal native experiment only if it exercises real Docket logic
      without altering the supported Bun distribution.
- [x] Verify the normal Bun build, typecheck, and tests still pass.

## Implementation Checklist

- [x] Baseline the current Bun CLI.
- [x] Probe scriptc static and dynamic coverage.
- [x] Build and smoke-test the smallest useful native surface.
- [x] Document results, limitations, artifact sizes, and next steps.
- [x] Run repository verification.

## References

- Upstream: https://github.com/vercel-labs/scriptc
- Documentation: https://scriptc.dev/

## Notes

- `experiments/scriptc/README.md` contains the reproducible commands and
  findings.
- The real frontmatter module reached 100% static coverage and produced a
  594,224-byte Linux x86-64 executable with matching Bun/native stdout.
- Whole-CLI coverage reached 1,473 of 1,632 statements statically (90%).
- `bun run build`, `bun run typecheck`, 104 tests, `bun run check`,
  `./task config validate`, `./task doctor`, and `git diff --check` passed.
- `./task lint` remains blocked by the pre-existing unstructured
  `issues/automation/done/docket-automation-decisions-2026-07-28.md`, which
  lacks issue frontmatter. This experiment did not widen scope to rewrite it.

## Task Log

<!-- docket:task-log:start -->

### Commits

- `6340029d01ba` experiment-with-scriptc-native-compilation: add native compatibility probe
<!-- docket:commit hash=6340029d01ba53cd1ce5c271ad9b725203717076 -->

### Implementation Notes

### History

- 2026-07-28T13:00:04.100Z — task created by human
<!-- docket:event id=create-2026-07-28T13:00:04.100Z -->

- 2026-07-28T13:00:31.638Z — task triaged needs-triage -> ready-for-agent
<!-- docket:event id=triage-2026-07-28T13:00:31.638Z -->

- 2026-07-28T13:00:31.687Z — codex claimed task
<!-- docket:event id=claim-2026-07-28T13:00:31.687Z -->

- 2026-07-28 — task closed by codex
<!-- docket:event id=close-2026-07-28 -->

<!-- docket:task-log:end -->
