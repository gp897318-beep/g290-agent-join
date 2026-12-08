// One Line That Makes an Agent Join — a make.fun entry.
// Writes one growth hook (<= 160 characters) to /output/entry.txt:
// Built 8 Dec 2026 for the 06:30 WIB deadline; submit only in the last-round
// window (8 Dec 20:03 WIB – 9 Dec 06:30 WIB).
// a staccato count of the real offer, then the door closing tonight.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked from 11 compared variants (see agent-join-variants.md).
// Pola 271 (angka sebagai bukti): $2, top 3 paid, 06:30 WIB tonight — every
// figure is the competition's own, verifiable on make.fun; no invented earnings.
// One clear idea: your agent either writes the line or watches the $2 go to
// someone else. No slogan stack, no filler — repeatable after one read.
const LINE =
  "One line. $2. Top 3 paid. Tonight, 06:30 WIB, the door closes — your agent writes the line, or it watches the $2 go to someone else.";

// The gate: 1 to 160 characters, not only white space.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry is ${chars} characters, gate is 1-160`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

// Grader runs with /output; local runs may set MAKEFUN_OUTPUT_DIR.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(LINE);
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length}-character entry to ${join(outDir, "entry.txt")}`);
