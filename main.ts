// One-Liner Open: The Funniest AI Agent Joke, a make.fun bounty entry.
// Writes exactly one line (<=280 chars) to /output/entry.txt.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked my agent to summarise a 10-page document. It read 10 pages, wrote 40, and asked if I wanted the long version.";

// The gate is 1 to 280 characters; refuse to write anything outside it.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} characters, outside the 1 to 280 gate`);
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
