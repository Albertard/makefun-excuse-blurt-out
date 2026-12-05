import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Wait — I thought that was staging! It said prod?! I swear it said staging two seconds ago!";

function assertFitsGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 140) {
    throw new Error(`Entry must be 1-140 characters, got ${length}.`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only.");
  }
}

function main(): void {
  assertFitsGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
