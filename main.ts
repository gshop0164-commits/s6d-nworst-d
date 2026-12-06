import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const LINE = 'I stopped reading after line twelve — if the first twelve lines look like this, I\'m not scrolling through the other eight hundred to find out how much worse it gets.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const text = LINE.trim();
const chars = [...text].length;
if (chars < 1 || chars > 280) { throw new Error(`line is ${chars} characters, gate needs 1-280`); }
if (text.includes('\n') || text.includes('\r')) { throw new Error('line must be a single line'); }
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
console.log(`wrote entry.txt (${chars} chars)`);
