// make.fun bounty entry: "The End Is Nigh: Funniest Doomsday Prediction"
// Writes a single-line doomsday prediction to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tuesday, 9 September 2081 — the warranty on the universe expires, and customer service puts humanity on hold forever.";

// The bounty gate requires 1-200 characters, a single line, not whitespace-only.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (/\r|\n/.test(LINE)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the validated line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
