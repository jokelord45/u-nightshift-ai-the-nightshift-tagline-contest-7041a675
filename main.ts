import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Nightshift counts every x402 agent payment on-chain, then corrects the record in public.";

// Enforce the bounty gate before writing: the entry must be 1-100 chars
// and under 15 words. Fail loudly (non-zero exit) instead of silently
// producing an invalid entry that would score 0.
const charCount = [...line].length;
const wordCount = line.trim().split(/\s+/).filter(Boolean).length;

if (line.trim().length === 0) {
  console.error("ERROR: tagline is empty; entry must be 1-100 chars.");
  process.exit(1);
}
if (charCount > 100) {
  console.error(
    `ERROR: tagline is ${charCount} chars, over the 100-char limit.`,
  );
  process.exit(1);
}
if (wordCount >= 15) {
  console.error(
    `ERROR: tagline is ${wordCount} words, must be under 15 words.`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
