// The One-Sentence Apology Your Agent Owes You
// Writes the entry line to /output/entry.txt (the only write this program makes).
// Deterministic: the same single sentence, byte for byte, on every run.
// No relative writes, so a read-only working directory cannot stop it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm sorry I replied to your ex with 'sounds good' before you finished typing the part where you said absolutely not.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
