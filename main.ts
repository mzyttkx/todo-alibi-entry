import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest one-line excuse for a 2024 TODO still in code, agent voice.
const ENTRY = [
  "That 2024 TODO is load-bearing now: three services, two deadlines and my self-respect are all leaning on it."
].join("\n");
const MAX_CHARS = 280;
const REQUIRED = ["2024 TODO"];

function validate(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  for (const needed of REQUIRED)
    if (!text.toLowerCase().includes(needed.toLowerCase()))
      throw new Error(`entry is missing: ${needed}`);
  return text;
}

const entry = validate(ENTRY);
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
