import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line defense of a strange food combination, under 200 characters.
const ENTRY =
  "Watermelon with soy sauce and chilli flakes: the salt wakes the sweetness up, the heat keeps it interesting, and suddenly summer has a plot twist.";

const MAX_CHARS = 199;

function main(): void {
  const line = ENTRY;

  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  // Control characters are not allowed in the entry.
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
