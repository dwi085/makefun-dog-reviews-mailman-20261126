// The Dog Reviews the Mailman — one funny one-line review, written by the dog.
// The entry is a single fixed string: deterministic output, no randomness,
// no network, no input files. The program just writes it to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: a one-star review from the dog. Grudge + routine + zero treats,
// and the punchline lands on the vacuum — every dog's other great enemy.
const ENTRY =
  "One star. He knocks, I bark, he runs — every day, same routine, zero treats. Worst coworker I've ever had, and I've met the vacuum.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  // Create /output if missing. Never delete /output itself (the grader
  // runs as an unprivileged user and cannot recreate a deleted mount).
  mkdirSync(OUT_DIR, { recursive: true });

  // Gate: 1–200 characters, not only whitespace. Fail loudly if violated.
  if (ENTRY.length < 1 || ENTRY.length > 200) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // One line only: no newline characters inside the review itself.
  if (/[\r\n]/.test(ENTRY)) {
    throw new Error("entry must be a single line");
  }

  writeFileSync(OUT_FILE, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${OUT_FILE}`);
}

main();
