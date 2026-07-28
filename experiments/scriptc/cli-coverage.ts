import { main } from "../../src/cli.js";

async function boot(): Promise<void> {
	await main();
}

boot();
