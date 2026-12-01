// Entry for make.fun's "Sell Ice to a Penguin in One Line".
//
// The whole entry is one line, kept below as a constant: a sales
// pitch with a price, a deadline and social proof -- one glacier
// slice, 40 krill, today only -- closing on the seal who laughed
// at the offer and then paid 55 for his. This
// program's only job is to write those exact bytes to
// /output/entry.txt, so every run -- the grader's included --
// produces the identical file. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Penguin, one glacier slice, 40 krill, today only: it's not ice, it's load-bearing architecture — 300 of your neighbours already upgraded, and the seal who laughed just paid 55 for his.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 199 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 199) {
  console.error(`entry line is ${LINE.length} characters, outside 1..199`);
}
