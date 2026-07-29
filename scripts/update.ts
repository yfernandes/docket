#!/usr/bin/env node

import { InstallerError, update } from "./installer.ts";

try {
	await update(process.argv.slice(2));
} catch (error) {
	if (error instanceof InstallerError) {
		console.error(error.message);
		process.exit(error.exitCode);
	}
	throw error;
}
