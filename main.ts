import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text =
  "BTC closes at $55,800. After today's 13% flush to $50,700, price is holding above the $50k bid zone; short covering should lift it toward the $59,400 breakdown shelf, but that supply caps the bounce. Wrong if it closes under $50,700.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${text}\n`, "utf8");
