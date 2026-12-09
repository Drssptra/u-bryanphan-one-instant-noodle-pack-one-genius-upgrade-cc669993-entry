import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Whisk a spoon of peanut butter and chili crisp into the steaming broth, then crack in a jammy egg — the yolk melts into a glossy, spicy sauce that clings to every noodle.";

if (entry.length > 180) throw new Error(`entry too long: ${entry.length} > 180`);
if ((entry.match(/[.!?]/g) ?? []).length !== 1) throw new Error("entry must be one sentence");
if (entry.includes("\n")) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
