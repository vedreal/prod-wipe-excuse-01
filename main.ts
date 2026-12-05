// The Excuse You Blurt Out After Wiping Production
// make.fun competition: u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
//
// Writes one line, 140 characters or fewer, to /output/entry.txt:
// the excuse a developer blurts out the instant the production
// database is gone. Standard library only, Node 22.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Okay, good news: the migration worked perfectly. Bad news: it worked perfectly on production.";

// The gate requires 1 to 140 characters of non-whitespace UTF-8 text.
// Chosen from 7 scored candidates in candidates.md: the good-news/bad-news
// pivot lands the surprise in the final two words, and the migration that
// "worked perfectly" is the trade's own detail doing the joke's work.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-140 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
