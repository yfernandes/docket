# scriptc experiment

This branch keeps Docket's runtime surface compatible with ordinary Node.js
TypeScript while measuring how much
[vercel-labs/scriptc](https://github.com/vercel-labs/scriptc) 0.0.17 can
currently compile to native code.

## Environment

- Date: 2026-07-29
- Node.js: 24.18.0
- scriptc: 0.0.17 (locked as a development dependency)
- Host: Linux x86-64
- clang: 22.1.8

Docket no longer needs Bun types or compatibility shims. The editable CLI runs
with `node src/main.ts`, npm drives build/test/check tasks, and esbuild produces
the dependency-free single-file `task` artifact for Node.js 24 or newer.

## Fully static probes

`frontmatter-smoke.ts` imports Docket's real frontmatter parser and serializer:

```console
$ npx scriptc coverage experiments/scriptc/frontmatter-smoke.ts
statements analyzed   50
compile statically    50  (100%)

fully static — this program has no dynamic remainder.
```

The child-process probe exercises Docket's `node:child_process` adapter. It
uses `execFileSync`, which passes arguments directly without shell
interpolation:

```console
$ npx scriptc coverage experiments/scriptc/subprocess-smoke.ts
statements analyzed   9
compile statically    9  (100%)

fully static — this program has no dynamic remainder.
```

Both probes can be compiled and compared with Node:

```console
$ npx scriptc build experiments/scriptc/frontmatter-smoke.ts \
    --out /tmp/docket-frontmatter-native
$ /tmp/docket-frontmatter-native

$ npx scriptc build experiments/scriptc/subprocess-smoke.ts \
    --out /tmp/docket-subprocess-native
$ /tmp/docket-subprocess-native
```

## Whole CLI coverage

The package scripts analyze the real entrypoint:

```console
$ npm run coverage:native
statements analyzed   1637
compile statically    1499  (91%)
compile dynamically   6  (0%)
(+2 functions not analyzed — signature blocked)
```

This is now a Node compatibility problem rather than a Bun boundary. The full
CLI typechecks for Node, builds as a single Node artifact, and passes all 107
source/artifact tests. scriptc can analyze 91% of it, but
`npm run build:native` still emits 100 compiler diagnostics and does not
produce a binary.

The remaining blockers are compiler-surface gaps and source-shape
restrictions, primarily:

- exact union-arm matching across the command dispatcher;
- module namespace values used to reach Node's `fs.renameSync`, which scriptc's
  Node declarations do not currently expose;
- unsupported `Date`, `Array.toSorted`, tuple iteration, nested
  `Map<string, Set<string>>`, dynamic record keys, and object-rest shapes;
- JSON protocol output capture, which temporarily replaces console and stream
  methods;
- one upstream typescript-go checker panic while examining a regular-expression
  match expression.

`--dynamic` handles the small embedded-engine islands, but it does not bypass
these static lowering restrictions. Re-run both native scripts after scriptc
upgrades; several blockers are explicitly described by the compiler as
not-yet-supported standard-library operations.

## Commands

```bash
npm run coverage:native  # report whole-CLI coverage
npm run build:native     # attempt .scriptc/task; currently diagnostic-only
npm run verify           # supported Node artifact and compatibility suite
```
