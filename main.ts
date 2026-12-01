import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single line excuse for skipping the gym today, 1 to 200 characters, no newline. A recognisable excuse with one vivid detail (the bag carried to the car, then driven past the gym for three months) and the payoff lands on the last words.
const line = "My gym bag filed for emotional distress after three months of being carried to the car and driven straight past the gym, so today we are both resting.";

// Gate self-check: only UTF-8 text of 1 to 200 characters on one line,
// never blank, is judged. Fail loudly here rather than ship a line the
// gate would refuse.
if (line.length < 1 || line.length > 200 || line.includes("\n") || !line.trim()) {
  throw new Error(`line out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
