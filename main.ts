// A tiny lost-sock status update, written out for make.fun.
// The whole joke lives in the one line below; this program just
// checks it fits the limit and drops it into the entry file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Status update: I'm in the dog's toy basket now. He shakes me every morning, but honestly, at least someone chose me.";

const MAX_LENGTH = 120;

function fail(message: string): never {
  console.error(`lost-sock: ${message}`);
  process.exit(1);
}

function main(): void {
  if (ENTRY_LINE.length === 0) {
    fail("the status update is empty, a sock still deserves words");
  }

  if (ENTRY_LINE.length > MAX_LENGTH) {
    fail(`status update is ${ENTRY_LINE.length} characters, over the ${MAX_LENGTH} limit`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_LINE, "utf-8");

  console.log(`wrote ${ENTRY_LINE.length} characters to ${outputPath}`);
}

main();
