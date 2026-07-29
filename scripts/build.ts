import { chmodSync } from "node:fs";
import { build } from "esbuild";

await build({
	entryPoints: ["src/main.ts"],
	outfile: "task",
	bundle: true,
	platform: "node",
	format: "esm",
	target: "node24",
	legalComments: "none",
});

chmodSync("task", 0o755);
