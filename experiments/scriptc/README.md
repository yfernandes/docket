# scriptc experiment

This is a compatibility snapshot for compiling Docket with
[vercel-labs/scriptc](https://github.com/vercel-labs/scriptc). It does not
replace Docket's supported Bun build.

## Environment

- Date: 2026-07-29
- scriptc: 0.0.17 (globally installed)
- Host: Linux x86-64
- clang: 22.1.8
- Bun: 1.3.14

`tsconfig.json` deliberately excludes project-global Bun types. Without that
isolation, scriptc's Node fallback declarations collide with `@types/bun`
before it can analyze Docket code.

## Fully static probe

`frontmatter-smoke.ts` imports Docket's real frontmatter parser and serializer.

```console
$ scriptc coverage experiments/scriptc/frontmatter-smoke.ts
statements analyzed   50
compile statically    50  (100%)

fully static — this program has no dynamic remainder.
```

Build outside the repository so generated C/LLVM/IR artifacts stay untracked:

```console
$ scriptc build experiments/scriptc/frontmatter-smoke.ts \
    -o /tmp/docket-frontmatter-native --emit-ir
$ /tmp/docket-frontmatter-native
---
id: scriptc-smoke
status: ready-for-agent
tags: [native, experiment]
closed_at: null
---
# Native smoke test
```

On this host the default LLVM binary is 594,224 bytes and links only the normal
Linux loader, libc, and libm. Its stdout matches the same entry run with Bun.

An illustrative 50-run startup microbenchmark measured 0.90 ms for the native
probe and 12.2 ms for Bun. This tiny probe is useful for startup comparison,
not a claim about end-to-end Docket performance.

The C backend also builds under AddressSanitizer:

```console
$ scriptc build experiments/scriptc/frontmatter-smoke.ts \
    --backend c --sanitize -o /tmp/docket-frontmatter-native-c-asan
$ ASAN_OPTIONS=detect_leaks=0 /tmp/docket-frontmatter-native-c-asan
```

LeakSanitizer itself cannot run in the current ptrace-constrained environment;
disabling leak detection lets the AddressSanitizer binary and scriptc's runtime
reference-count audit complete successfully.

## Child-process follow-up

Docket's Bun `$` tagged-template calls now go through a small
`node:child_process` adapter using `execFileSync`. Unlike Node's `exec`,
`execFileSync` does not start a shell: command arguments remain distinct, so
paths, commit messages, and AI prompts cannot become shell syntax.

Docket invokes these operations serially already. The synchronous form also
matches scriptc 0.0.17's static child-process lowering without introducing a
promisified result type that the compiler currently mistakes for a stream.

```console
$ scriptc coverage experiments/scriptc/subprocess-smoke.ts
statements analyzed   9
compile statically    9  (100%)

fully static — this program has no dynamic remainder.
$ scriptc build experiments/scriptc/subprocess-smoke.ts \
    -o /tmp/docket-subprocess-native
$ /tmp/docket-subprocess-native
scriptc-child-process
```

The resulting Linux x86-64 binary is 404,784 bytes and links only the normal
loader, libc, and libm. Focused Bun tests verify literal argument passing,
explicit environment overrides, and nonzero-exit rejection.

`bun-shim.d.ts` declares only the remaining Bun globals for the coverage entry.
This keeps scriptc analysis honest without reintroducing the ambient
`@types/bun`/Node declaration collisions.

## Whole CLI coverage

`cli-coverage.ts` imports the complete editable CLI through the isolated
scriptc type environment:

```console
$ scriptc coverage experiments/scriptc/cli-coverage.ts
statements analyzed   1634
compile statically    1489  (91%)
(+2 functions not analyzed — signature blocked)

runs with --dynamic   2 sites
```

Before replacing `$`, the same probe reported 1,473 of 1,632 statements static
and 26 dynamic-required sites. With `--dynamic`, the new probe keeps 1,485
statements static and moves 9 into the embedded engine. A complete executable
still does not build. The main blockers reported by 0.0.17 are:

- the remaining Bun `spawn` and stdin calls;
- the API `fetch` path;
- `import.meta`-based root discovery;
- missing lowerings such as `Date`, `fs.renameSync`, two-argument
  `String.split`, and `Array.toSorted`;
- exact-shape, union, tuple, dynamic-key, and class-value restrictions;
- one upstream typescript-go checker panic while examining a tuple type.

`--dynamic` handles some Bun-typed and `fetch` sites, but it does not make the
remaining static compiler restrictions disappear. Shipping the full `task`
binary would therefore require a deliberate Node-compatible process layer and
several source-shape changes, not just a build flag.

## Small compatibility fixes found

The experiment made four safe issues visible in normal source:

- replaced two-argument `Array.indexOf` in the frontmatter parser with an
  equivalent slice-first search, allowing that module to compile fully static;
- made the JSON protocol exit-code variable wide enough for nonzero codes;
- narrowed settled slot state to the two statuses selected by its filter;
- replaced an undefined `die()` call in `gitPath()` with the existing
  operational error path and added a regression test.

## Next useful step

The next Bun boundary is `gitIn()`, which still uses `Bun.spawn`. Moving that
onto the child-process adapter should remove the remaining dynamic `GitResult`
site. Re-run `cli-coverage.ts` after each compiler upgrade before changing more
source: at this age, upstream coverage is moving faster than a local port.
