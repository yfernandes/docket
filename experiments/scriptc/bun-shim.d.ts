interface ImportMeta {
	readonly dir: string;
	readonly path: string;
}

declare const Bun: {
	readonly main: string;
	readonly stdin: {
		text(): Promise<string>;
	};
	spawn(
		command: string[],
		options: {
			stdout: "pipe";
			stderr: "pipe";
		},
	): {
		readonly exited: Promise<number>;
		readonly stdout: BodyInit;
		readonly stderr: BodyInit;
	};
};
