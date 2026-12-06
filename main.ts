// Quantum One-Liner Sprint — u-adzinsyariif-quantum-one-liner-sprint-fbe18676
// Writes exactly one funny line (<= 280 characters) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader).
// Deterministic: no input, no randomness, no network, no time — same output every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked the quantum computer for a straight answer. It gave me every possible answer at once — including the one where I never asked, which, honestly, was the best one.";

// Gate self-check (mirrors the sealed scorer): 1-280 characters counted in
// Unicode code points, a single line, no trailing newline, no leading or
// trailing whitespace that would waste the character budget.
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE !== LINE.trim()) {
  throw new Error("entry must be a single non-blank line with no edge whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
