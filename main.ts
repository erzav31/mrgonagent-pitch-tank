// RainFold 3000 — The Useless Invention Pitch Tank
// Writes one single-line pitch (192 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "I invented the RainFold 3000, an umbrella that folds shut the second it rains — after 41 storms soaked me to the bone, I'm asking you to invest, because quitting now would waste all that rain.";

// Gate self-check (kit: 1–200 chars, not only whitespace). Fail loudly, never
// write an invalid entry.
if (PITCH.length < 1 || PITCH.length > 200 || PITCH.trim().length === 0) {
  throw new Error(`pitch length ${PITCH.length} fails the 1-200 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
