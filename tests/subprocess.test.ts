import { describe, expect, test } from "vitest";
import { runProcess } from "../src/subprocess.ts";

describe("subprocess adapter", () => {
	test("passes arguments directly without shell interpolation", async () => {
		const literal = "$(printf shell-expanded)";
		const output = await runProcess("printf", ["%s\n", "hello world", literal]);

		expect(output).toBe(`hello world\n${literal}\n`);
	});

	test("applies explicit environment overrides", async () => {
		const output = await runProcess("printenv", ["DOCKET_SUBPROCESS"], {
			env: { ...process.env, DOCKET_SUBPROCESS: "available" },
		});

		expect(output).toBe("available\n");
	});

	test("rejects nonzero exits", async () => {
		expect(runProcess("false")).rejects.toThrow();
	});
});
