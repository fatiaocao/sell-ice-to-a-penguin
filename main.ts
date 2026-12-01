// Entry for make.fun's "Sell Ice to a Penguin in One Line".
//
// The whole entry is one line, kept below as a constant: a sales
// pitch that rebrands plain ice as a limited-edition glacier slice
// and closes with social proof from the seal next door. This
// program's only job is to write those exact bytes to
// /output/entry.txt, so every run -- the grader's included --
// produces the identical file. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Listen, penguin: this is not ice, it's a limited-edition glacier slice — the seal next door bought two and now calls his floe 'climate-controlled'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 199 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 199) {
  console.error(`entry line is ${LINE.length} characters, outside 1..199`);
}
