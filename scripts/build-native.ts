import { spawnSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";

const output = ".scriptc/task";
rmSync(output, { force: true });

const result = spawnSync(
	"scriptc",
	["build", "src/main.ts", "--dynamic", "--out", output],
	{ stdio: "inherit" },
);

if (result.status !== 0 || !existsSync(output)) {
	console.error("scriptc did not produce .scriptc/task.");
	process.exit(result.status || 1);
}
