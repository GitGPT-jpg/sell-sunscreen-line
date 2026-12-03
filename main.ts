import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line pitch selling sunscreen to a vampire (max 199 characters).
const line =
  "SPF 5000: the only sunscreen clinically proven to let vampires sparkle in daylight without bursting into flames — now garlic-free!";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
