// The excuse for a 400-line config file that prints Hello World.
// One line, no YAML was harmed in the making of this entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I didn't add a config file, I added 400 lines of plausible deniability in case 'Hello World' ever needs to scale to enterprise.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
