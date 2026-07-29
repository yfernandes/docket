import { main } from "../../src/cli.ts";

async function boot(): Promise<void> {
	await main();
}

boot();
