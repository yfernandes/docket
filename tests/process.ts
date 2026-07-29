import {
	type SpawnOptions,
	type SpawnSyncOptionsWithBufferEncoding,
	spawn,
	spawnSync,
} from "node:child_process";

interface CommandOptions {
	cwd?: string;
	env?: NodeJS.ProcessEnv;
	stdin?: string;
	stdout?: "pipe" | "inherit" | "ignore";
	stderr?: "pipe" | "inherit" | "ignore";
}

export function spawnSyncCommand(
	command: string[],
	options: CommandOptions = {},
): {
	exitCode: number;
	stdout: Buffer;
	stderr: Buffer;
} {
	const [executable, ...args] = command;
	if (!executable) throw new Error("Command cannot be empty.");
	const spawnOptions: SpawnSyncOptionsWithBufferEncoding = {
		cwd: options.cwd,
		env: options.env,
		input: options.stdin,
		stdio: [
			options.stdin === undefined ? "ignore" : "pipe",
			options.stdout ?? "pipe",
			options.stderr ?? "pipe",
		],
	};
	const result = spawnSync(executable, args, spawnOptions);
	return {
		exitCode: result.status ?? 1,
		stdout: result.stdout ?? Buffer.alloc(0),
		stderr: result.stderr ?? Buffer.alloc(0),
	};
}

export function spawnCommand(
	command: string[],
	options: CommandOptions = {},
): {
	exitCode: Promise<number>;
	exited: Promise<number>;
	stdout: Promise<string>;
	stderr: Promise<string>;
} {
	const [executable, ...args] = command;
	if (!executable) throw new Error("Command cannot be empty.");
	const spawnOptions: SpawnOptions = {
		cwd: options.cwd,
		env: options.env,
		stdio: [
			options.stdin === undefined ? "ignore" : "pipe",
			options.stdout ?? "pipe",
			options.stderr ?? "pipe",
		],
	};
	const child = spawn(executable, args, spawnOptions);
	if (options.stdin !== undefined) child.stdin?.end(options.stdin);
	const stdout = collect(child.stdout);
	const stderr = collect(child.stderr);
	const exitCode = new Promise<number>((resolve, reject) => {
		child.once("error", reject);
		child.once("close", (code) => resolve(code ?? 1));
	});
	return {
		exitCode,
		exited: exitCode,
		stdout,
		stderr,
	};
}

async function collect(stream: NodeJS.ReadableStream | null): Promise<string> {
	if (!stream) return "";
	const chunks: Buffer[] = [];
	for await (const chunk of stream) {
		chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
	}
	return Buffer.concat(chunks).toString();
}

export function sleep(milliseconds: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
