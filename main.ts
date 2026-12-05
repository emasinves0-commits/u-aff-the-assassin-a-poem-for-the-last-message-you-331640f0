// The Assassin — A Poem for the Last Message You Never Sent
// Writes one poem to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
// Node + Bun compatible: node:fs only, no runtime-specific APIs.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const POEM_LINES: string[] = [
  'I sent: "No worries. Take care."',
  'He wrote back: "You too."',
  '',
  'The other one is still in the box,',
  'under my thumb, where it lives,',
  'under his "You too":',
  '',
  '"The plums came in early this year.',
  'Your mother asked after you at the market.',
  'I told her you were well. I lied',
  'with a bag of plums in my hand.',
  'Your blue mug is still in the cupboard.',
  'I make two cups of tea most mornings',
  'and drink the second one standing up,',
  'so it doesn\'t feel like sitting down',
  'to a table with one chair pushed in."',
  '',
  'I read it twice. I put the phone',
  'face down on the counter.',
  '',
  'The second cup went cold beside the sink,',
  'a skin on the tea, unbroken —',
  'nothing had touched it but air —',
  'and I poured it out slowly,',
  'the way you pour out something',
  'you made for someone else.',
  '',
  'Tomorrow, two cups again.',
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
