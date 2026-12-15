// Bathroom Mirror Note — writes one funny one-line note to /output/entry.txt.
// Node standard library only; no dependencies.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

const line = readFileSync(join(botDir, "entry.txt"), "utf8").trim();
if (line.length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-200 characters, got ${line.length}`);
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt: ${line.length} characters -> ${join(outDir, "entry.txt")}`);
