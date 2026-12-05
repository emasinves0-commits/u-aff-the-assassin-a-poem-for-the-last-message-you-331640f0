// The Assassin — A Poem for the Last Message You Never Sent
// Writes one poem to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
// Node + Bun compatible: node:fs only, no runtime-specific APIs.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const POEM_LINES: string[] = [
  'You type "hey" into the draft folder',
  "where his name still sits at the top",
  "of the suggestion bar — not a contact",
  "you've dialed in eleven months —",
  "just thumb-memory.",
  "",
  "What you mean is: the dog still sleeps",
  "on your side of the couch. What you mean is:",
  "your sister played the recital piece",
  'and looked for you in the third row.',
  '"hey" autocorrects to "he said"',
  "and the cursor blinks on a thread",
  'frozen in February, his last "k"',
  "still there, your thumb hovering",
  'over "k" back when you were',
  "still two people who used the same",
  "word for goodnight.",
  "",
  "You delete it. The suggestion bar",
  "learns. Next time, his name",
  "is one keypress further away.",
];

function poemText(): string {
  return POEM_LINES.join("\n");
}

function main(): void {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  const outDir = envDir && envDir.trim() !== "" ? envDir : "/output";
  const text = poemText();
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 1000) {
    throw new Error(`poem must be 1-1000 characters, got ${charCount}`);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, text, "utf8");
  const written = readFileSync(`${outDir}/entry.txt`, "utf8");
  if (written !== text) {
    throw new Error("read-back mismatch: entry.txt differs from poem text");
  }
  console.log(`wrote entry.txt (${charCount} chars)`);
}

main();
