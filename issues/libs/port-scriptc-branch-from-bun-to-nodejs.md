---
id: port-scriptc-branch-from-bun-to-nodejs
title: Port scriptc branch from Bun to Node.js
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

- [ ] No Bun globals, Bun imports, Bun shebangs, or Bun package scripts remain
      in active source, installer, or test code.
- [ ] The CLI runs from TypeScript under Node.js and from its generated
      single-file artifact with matching behavior.
- [ ] Installer subprocess, prompt, download, and file-write behavior uses
      Node.js APIs and retains focused integration coverage.
- [ ] The test, typecheck, lint, and build workflows run through npm/Node.js.
- [ ] scriptc coverage and native compilation are rerun against the complete
      Node-compatible CLI and the results are documented.
- [ ] User-facing setup, contributor, architecture, and reference-loop docs no
      longer require Bun.

## Implementation Checklist

- [ ] Add shared Node.js subprocess and stdin helpers.
- [ ] Port CLI and installer entrypoints.
- [ ] Port test execution and fixture worker processes.
- [ ] Replace Bun build/package metadata and lockfile.
- [ ] Regenerate the distributed artifact.
- [ ] Update docs and project memory.
- [ ] Run full repository and scriptc verification.

## References

- Upstream: https://github.com/vercel-labs/scriptc
- Documentation: https://scriptc.dev/
- Related issue:
  `issues/libs/done/2026-07-29-replace-bun-shell-helper-with-node-child-process.md`

## Notes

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

<!-- docket:task-log:end -->
