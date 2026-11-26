// Rename the Planet — entry for u-motasimfuad-rename-the-planet-094b0369
// Writes one line (under 200 characters) renaming Venus and saying why.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Venus is now 'The Overthinker': its day (243 Earth days) lasts longer than its year (225), so it's still deciding what to wear.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate: the entry must be one line of 1-200 characters, no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry must be a single line of 1-200 characters, got ${ENTRY.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
