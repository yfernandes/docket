---
id: port-scriptc-branch-from-bun-to-nodejs
title: Port scriptc branch from Bun to Node.js
status: open
priority: P2
owner: human
owner_type: human
agent_id: null
tags: [libs]
created_at: 2026-07-29
closed_at: null
---

## Context

The `experiment/scriptc` branch proved that scriptc can compile focused Docket
modules, then removed Bun's shell tagged-template helper. The remaining CLI,
installer, test, build, and documentation paths still rely on Bun globals and
tooling, which prevents the project from presenting an ordinary Node.js
TypeScript surface to scriptc.

## Objective

Replace Bun-specific APIs and tooling with Node.js equivalents across the
experimental branch while preserving CLI behavior, single-artifact
distribution, installer behavior, and scriptc compatibility evidence.

## Constraints

- Keep runtime code dependency-free.
- Preserve source and generated-artifact compatibility coverage.
- Keep the existing Bash installers available.
- Do not silently weaken subprocess argument handling or task-state safety.
- Treat scriptc as experimental and document any remaining compiler blockers.

## Acceptance Criteria

- [x] No Bun globals, Bun imports, Bun shebangs, or Bun package scripts remain
      in active source, installer, or test code.
- [x] The CLI runs from TypeScript under Node.js and from its generated
      single-file artifact with matching behavior.
- [x] Installer subprocess, prompt, download, and file-write behavior uses
      Node.js APIs and retains focused integration coverage.
- [x] The test, typecheck, lint, and build workflows run through npm/Node.js.
- [x] scriptc coverage and native compilation are rerun against the complete
      Node-compatible CLI and the results are documented.
- [x] User-facing setup, contributor, architecture, and reference-loop docs no
      longer require Bun.

## Implementation Checklist

- [x] Add shared Node.js subprocess and stdin helpers.
- [x] Port CLI and installer entrypoints.
- [x] Port test execution and fixture worker processes.
- [x] Replace Bun build/package metadata and lockfile.
- [x] Regenerate the distributed artifact.
- [x] Update docs and project memory.
- [x] Run full repository and scriptc verification.

## References

- Upstream: https://github.com/vercel-labs/scriptc
- Documentation: https://scriptc.dev/
- Related issue:
  `issues/libs/done/2026-07-29-replace-bun-shell-helper-with-node-child-process.md`

## Notes

- `npm run verify` passes: Node single-file build, TypeScript checking, 107
  Vitest tests across source and generated entrypoints, and Biome checks.
  Biome reports only the pre-existing schema/deprecation information for
  `biome.json`.
- Both focused scriptc probes remain 100% static and compile/run natively.
- Whole-CLI scriptc coverage is 1,499 of 1,637 statements static (91%), with 6
  dynamic statements and 2 signature-blocked functions. A full native build
  still produces 100 scriptc 0.0.17 diagnostics and no binary; the remaining
  compiler restrictions are documented in `experiments/scriptc/README.md`.
- `./task config validate`, `./task doctor`, and `git diff --check` pass.
  `./task lint` reaches a pre-existing tracked Markdown log at
  `issues/automation/done/docket-automation-decisions-2026-07-28.md` that has
  no issue frontmatter and reports its four missing required fields.

## Task Log

<!-- docket:task-log:start -->

### Commits

### Implementation Notes

### History

- 2026-07-29T02:24:55.310Z — task created by human
<!-- docket:event id=create-2026-07-29T02:24:55.310Z -->

- 2026-07-29T02:25:49.722Z — task triaged needs-triage -> ready-for-agent
<!-- docket:event id=triage-2026-07-29T02:25:49.722Z -->

- 2026-07-29T02:25:49.769Z — codex claimed task
<!-- docket:event id=claim-2026-07-29T02:25:49.769Z -->

- 2026-07-29T02:39:09.910Z — codex released task
<!-- docket:event id=release-2026-07-29T02:39:09.910Z -->

<!-- docket:task-log:end -->
