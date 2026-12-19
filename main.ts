import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Grandma's text: the guilt trip, the tech mishap, and the Tupperware, in 114 characters.
const GRANDMA_LINE =
  "Dear, I asked Siri why you never visit and she gave me directions to your house. See you Sunday. Bring Tupperware.";
const line = GRANDMA_LINE;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
