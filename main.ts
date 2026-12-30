// A small program that reads the input, solves the problem and prints the answer.
// Every function takes plain values and returns plain values so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';

for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const rows = readFileSync(path);

  writeFileSync(path.replaceAll('in', 'out'), rows.map((line) => ((line | 32) - 97) >>> 0 < 26 ? line ^ 32 : line));
}
