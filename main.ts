import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "My front door's smart lock updated overnight and held me hostage until I accepted the new terms and conditions.";

// Gate: the entry must be one line of 1-159 characters.
if (line.length < 1 || line.length > 159 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
