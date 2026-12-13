// A 400-line config file, justified by the agent who wrote it.
// The joke is plausible deniability: one line prints, 399 provide cover.
import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "Hello world took one line; the other 399 exist so no auditor alive can prove which line printed it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (confession.includes("\n")) throw new Error("must stay one line");
writeFileSync(`${outDir}/entry.txt`, confession + "\n", "utf8");
console.log(confession);
