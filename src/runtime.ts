import { basename, dirname, resolve } from "node:path";

// Source runs from src/, while the bundled artifact lives at the docket root.
const moduleDirectory = dirname(resolve(process.argv[1] ?? process.cwd()));
export const ROOT =
	basename(moduleDirectory) === "src"
		? dirname(moduleDirectory)
		: moduleDirectory;
