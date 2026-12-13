// Compiles every .svelte file with the Svelte compiler and fails on errors.
// Skipped when svelte is not installed (the repo itself has no dependencies).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..');
let compiler = null;
try {
	compiler = await import('svelte/compiler');
} catch {
	/* svelte not installed */
}

for (const file of readdirSync(dir).filter((f) => f.endsWith('.svelte'))) {
	test(`compiles ${file}`, { skip: compiler ? false : 'svelte is not installed (npm i -D svelte to run)' }, () => {
		const source = readFileSync(join(dir, file), 'utf8');
		for (const generate of ['client', 'server']) {
			const result = compiler.compile(source, { filename: file, generate, runes: true });
			assert.ok(result.js.code.length > 0);
		}
	});
}
