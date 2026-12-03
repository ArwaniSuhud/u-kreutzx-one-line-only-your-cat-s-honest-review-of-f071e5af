// One Line Only: Your Cat's Honest Review of You — writes one review line to /output/entry.txt.
// No dependencies; plain Node. Run with: node main.ts
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Two stars. The food arrives on time, but the human keeps sitting on my warm laptop and calls it 'work'.";

if (REVIEW.trim().length === 0 || REVIEW.length > 120 || REVIEW.includes("\n")) {
  console.error("entry must be 1 non-blank line of 1-120 characters");
  process.exit(1);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");
writeFileSync(targetFile, REVIEW, "utf8");
chmodSync(targetFile, 0o644);
