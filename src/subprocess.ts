import { execFileSync } from "node:child_process";

export interface RunProcessOptions {
	env?: Record<string, string | undefined>;
	forwardOutput?: boolean;
}

export async function runProcess(
	command: string,
	args: string[] = [],
	options: RunProcessOptions = {},
): Promise<string> {
	const env = options.env ?? process.env;
	const output = execFileSync(command, args, {
		encoding: "utf8",
		env,
		maxBuffer: 16 * 1024 * 1024,
	});
	if (options.forwardOutput) {
		if (output) process.stdout.write(output);
	}
	return output;
}
