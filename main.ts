// Christmas Day Bitcoin Call — entry writer.
// Writes the forecast text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Bitcoin trades at $47,831, rebounding from the $40,800 weekend low after a leveraged-long flush and short squeeze. The Fed decision this week sets the macro tone into year-end, while institutional inflows typically lift liquidity into the holidays. Resistance sits near the $52,000 breakdown level; a clean break opens a run toward $58,000, while a hawkish Fed surprise risks a retest of $48,000. Christmas Day call: $52,450 (Range: $48,000-$58,000; Confidence: 68%).`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate: the bounty requires /output/entry.txt to be 1-800 UTF-8 characters.
if ([...ENTRY].length < 1 || [...ENTRY].length > 800) {
  console.error(`Entry is ${[...ENTRY].length} chars, outside the 1-800 gate`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
