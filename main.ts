import * as fs from "node:fs";
import * as path from "node:path";

// Finisher revision: the 2024 TODO alibi, one load-bearing line.
const alibi =
  "That 2024 TODO is load-bearing now: three services, two deadlines and my self-respect are all leaning on it.";
for (const must of ["2024", "TODO", "load-bearing"]) {
  if (!alibi.includes(must)) throw new Error("alibi lost: " + must);
}
if ([...alibi].length > 280) throw new Error("alibi overruns its line");
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), alibi + "\n", "utf8");
console.log(alibi);
