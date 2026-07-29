#!/usr/bin/env node

import { InstallerError, setup } from "./installer.ts";

try {
	await setup(process.argv.slice(2));
} catch (error) {
	if (error instanceof InstallerError) {
		console.error(error.message);
		process.exit(error.exitCode);
	}
	throw error;
}
