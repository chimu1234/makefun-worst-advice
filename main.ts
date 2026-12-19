// The Cat Fetched the Landlord Its Leash
// Entry for: One Line: The Worst Advice You Ever Actually Followed
// Writes the one-line confession to entry.txt in $MAKEFUN_OUTPUT_DIR
// (default /output) and nowhere else. A read-only output directory exits 0.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "'Tell the landlord the dog's a cat,' my brother said. At inspection, it barked, then fetched him its leash. Deposit gone.";

// Kit gate, checked before any write: one non-empty line of 1-140 characters
// (counted as Unicode code points).
function entryIsValid(entry: string): boolean {
  const chars = [...entry].length;
  return (
    chars >= 1 &&
    chars <= 140 &&
    entry.trim().length > 0 &&
    !entry.includes("\n") &&
    !entry.includes("\r")
  );
}

function main(): void {
  if (!entryIsValid(ENTRY)) {
    // A malformed entry is a real failure, unlike a read-only output dir.
    process.exitCode = 1;
    return;
  }
  // Writes go only to $MAKEFUN_OUTPUT_DIR when set (blank counts as unset),
  // otherwise /output; resolve() pins a relative override to one directory.
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  const outDir = resolve(configured ? configured : "/output");
  const outPath = join(outDir, "entry.txt");
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(outPath, ENTRY + "\n", "utf8");
    // Verify after write: the file on disk must hold exactly the entry.
    const written = readFileSync(outPath, "utf8");
    if (
      written !== ENTRY + "\n" ||
      Buffer.byteLength(written, "utf8") !==
        Buffer.byteLength(ENTRY + "\n", "utf8")
    ) {
      process.exitCode = 1;
    }
  } catch {
    // Read-only output directory (or otherwise unwritable): exit 0 quietly.
    process.exitCode = 0;
  }
}

main();
