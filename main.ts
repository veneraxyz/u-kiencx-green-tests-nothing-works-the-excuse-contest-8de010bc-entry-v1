import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const entry =
  "The tests run against a snapshot of yesterday's code — of course they're green, they're not testing anything I actually shipped.";

writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
process.exit(0);
