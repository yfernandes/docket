import { describe, expect, test } from "bun:test";
import { runProcess } from "../src/subprocess";

describe("subprocess adapter", () => {
	test("passes arguments directly without shell interpolation", async () => {
		const literal = "$(printf shell-expanded)";
		const output = await runProcess(process.execPath, [
			"-e",
			"process.stdout.write(JSON.stringify(process.argv.slice(1)))",
			"--",
			"hello world",
			literal,
		]);

		expect(JSON.parse(output)).toEqual(["hello world", literal]);
	});

	test("applies explicit environment overrides", async () => {
		const output = await runProcess(
			process.execPath,
			["-e", 'process.stdout.write(process.env.DOCKET_SUBPROCESS ?? "")'],
			{
				env: { ...process.env, DOCKET_SUBPROCESS: "available" },
			},
		);

		expect(output).toBe("available");
	});

	test("rejects nonzero exits", async () => {
		expect(
			runProcess(process.execPath, ["-e", "process.exit(7)"]),
		).rejects.toThrow();
	});
});
