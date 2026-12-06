// The Worst Sentence in a Code Review, variant D — stopped reading at line 12.
// Entry line (165 chars): if the first twelve lines look like this, the reviewer
// is not scrolling through the other eight hundred to find out how much worse it gets.
// Node 22, standard library only. Writes the line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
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
console.log(`wrote entry.txt (${chars}/280 chars)`);
