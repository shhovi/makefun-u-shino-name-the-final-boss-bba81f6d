import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "Vhalgorath, End of Every Dawn";

const name = NAME.trim();

if (name.length < 1 || name.length > 60 || /[\r\n]/.test(name)) {
  console.error(
    `Invalid entry: expected a single line of 1-60 characters, got ${name.length}.`,
  );
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), name, "utf8");
