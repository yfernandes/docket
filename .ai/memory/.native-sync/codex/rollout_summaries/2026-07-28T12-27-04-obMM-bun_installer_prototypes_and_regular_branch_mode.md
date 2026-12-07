thread_id: 019fa8b1-60e3-7b03-b431-388caebad49c
updated_at: 2026-07-28T12:53:43+00:00
rollout_path: /home/yago/.codex/sessions/2026/07/28/rollout-2026-07-28T09-27-04-019fa8b1-60e3-7b03-b431-388caebad49c.jsonl
cwd: /home/yago/projects/active/docket
git_branch: main

# Added side-by-side Bun installer prototypes and fixed their LSP/type configuration

Rollout context: In `/home/yago/projects/active/docket`, the user first requested a regular-branch installer mode, then asked whether migrating shell installers to Bun was worthwhile, agreed to a side-by-side prototype, requested LSP fixes, and finally requested committing everything without Hunk review.

## Task 1: Add regular-branch install mode

Outcome: success

Preference signals:
- The user asked for a flag to use a regular branch instead of an orphan branch. The implementation preserved the existing orphan behavior by default and added the opt-in `--regular-branch` flag.
- The user explicitly requested: “Commit your changes, no hunk needed.” Future similar work should skip Hunk when explicitly waived and stage only task-owned files unless the user says otherwise.

Reusable knowledge:
- `scripts/setup.sh --regular-branch` uses `git worktree add --no-checkout -b "$DOCKET_BRANCH" "$DOCKET_DIR"`, preserving branch ancestry while keeping the worktree populated only with Docket files.
- Default setup still uses `git worktree add --orphan -b ...`.
- Tests validate both orphan ancestry and regular-branch ancestry.
- Implementation commit: `9ffedc8 feat(setup): support regular worktree branches`.

Failures and how to do differently:
- Initial focused test incorrectly inspected `tasks` from the host worktree and received Git exit code 128; checking `HEAD` from inside `fixture/tasks` correctly validated orphan ancestry.
- Docket close initially rejected the implementation commit because its message lacked the task ID. A linkage commit containing `add-regular-branch-install-mode` was needed before closure.

References:
- Files: `scripts/setup.sh`, `SETUP.md`, `README.md`, `STRUCTURE.md`, `tests/cli.test.ts`.
- Flag: `--regular-branch`.
- Tests: `bun test tests/cli.test.ts --test-name-pattern 'setup'`.

## Task 2: Build side-by-side Bun installers

Outcome: success

Preference signals:
- The user said: “Ok, create it side by side for now. I'll run some errands and we can review this later together” -> preserve the existing Bash scripts and documented commands as the supported default while adding experimental alternatives.
- The user later requested: “Commit everything, no hunk” -> commit the complete prototype and skip Hunk.

Reusable knowledge:
- Added `scripts/installer.ts` with shared setup/update logic, plus executable `scripts/setup.ts` and `scripts/update.ts`.
- Bun implementations support setup flags/environment, orphan and regular branches, config precedence, managed-file update boundaries, fixture preservation, archive download/extraction, Git subprocesses, and help/error handling.
- Bash scripts remain unchanged and remain the documented default.
- Added integration and parser tests; final suite passed with `103 pass`.
- Added `@types/bun`, TypeScript, `scripts/tsconfig.json`, and `bun run typecheck`; `bun run verify` passes.
- `scripts/tsconfig.json` is intentionally scoped to Bun installer files. A root strict TypeScript project exposed many unrelated pre-existing errors in the legacy CLI, so the project configuration avoids imposing that unrelated policy.
- Bun documentation confirmed `@types/bun` plus `"types": ["bun"]` for resolving Bun globals and Node built-ins.
- Final implementation commit: `d96a5ee feat(add-side-by-side-bun-installers): add Bun prototypes`; task closure commit: `972e45d`.

Failures and how to do differently:
- Bun subprocesses with inherited stdio may not provide `stdout`/`stderr`; using optional chaining in the shared command helper fixed the prototype integration tests.
- The initial LSP/typecheck attempt used a root strict config and produced numerous unrelated legacy errors. Scope the config to `scripts/` instead.
- Repository-wide Biome emits two existing informational notices about the schema version/deprecated `recommended` field; these are not caused by the prototype.

References:
- Files: `scripts/installer.ts`, `scripts/setup.ts`, `scripts/update.ts`, `scripts/tsconfig.json`, `tests/installer.test.ts`, `tests/cli.test.ts`, `package.json`, `bun.lock`, `.gitignore`.
- Verification: `bun run verify` -> build passed, typecheck passed, 103 tests passed, Biome passed with two existing informational notices.
- Prototype entrypoints are intentionally not yet advertised as the default installation path.
