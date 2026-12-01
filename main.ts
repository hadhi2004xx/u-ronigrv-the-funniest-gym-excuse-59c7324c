// The Funniest Gym Excuse: a single line excuse for skipping the gym
// today. One vivid detail carries it, the bag carried to the car then
// driven past the gym for three months, and the payoff lands on the last
// words. Gate: UTF-8, 1 to 200 characters, one line.
// Verified this session: writes exactly 150 characters, byte-identical
// across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "My gym bag filed for emotional distress after three months of being carried to the car ",
  "and driven straight past the gym, so today we are both resting.",
];
const line = parts.join("");
const MAX = 200;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
