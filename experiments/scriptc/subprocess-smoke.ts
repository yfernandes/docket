import { runProcess } from "../../src/subprocess.ts";

async function main(): Promise<void> {
	const output = await runProcess("printf", ["scriptc-child-process\n"]);
	console.log(output.trim());
}

main();
