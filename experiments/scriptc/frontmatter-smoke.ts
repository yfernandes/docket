import {
	parseFrontmatter,
	serializeFrontmatter,
} from "../../src/frontmatter.js";

const source = `---
id: scriptc-smoke
status: ready-for-agent
tags: [native, experiment]
closed_at: null
---

# Native smoke test
`;

const parsed = parseFrontmatter(source);
const serialized = serializeFrontmatter(parsed.data);

console.log(serialized);
console.log(parsed.body.trim());
