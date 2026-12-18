import { readdir, unlink } from 'node:fs/promises';
import path from 'node:path';

const outDir = path.resolve('out');

async function removeTxtFiles(directory) {
	const entries = await readdir(directory, { withFileTypes: true });

	for (const entry of entries) {
		const entryPath = path.join(directory, entry.name);

		if (entry.isDirectory()) {
			await removeTxtFiles(entryPath);
		} else if (entry.name.endsWith('.txt')) {
			await unlink(entryPath);
		}
	}
}

await removeTxtFiles(outDir);
