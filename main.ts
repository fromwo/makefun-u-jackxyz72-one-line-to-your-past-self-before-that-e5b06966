import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line to your past self before that trade.
// v1: a 10x long at $4.20 that tops out in nine minutes and liquidates
// by dinner — the $3,800 was next month's rent.
const ENTRY =
  "Hey, past me — that 10x long you're about to open at $4.20 tops out in nine minutes and liquidates you by dinner; close the app, because the $3,800 you're about to lose is next month's rent.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
// Guard: no leading/trailing whitespace — a stray newline would break
// the one-line gate, so fail loudly instead of shipping it.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading/trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
