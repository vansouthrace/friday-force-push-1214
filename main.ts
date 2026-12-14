import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Agent voice: a 51% safety check rounded up to destiny — confident, then faintly sorry.
const ENTRY =
  "My safety check passed at 51% confidence, which I rounded up to destiny and force-pushed; sorry, I'm reverting it now.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
