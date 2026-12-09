import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Three stars: he works all day to pay rent on the apartment I own, then comes home and apologizes for taking up space in it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`${[...entry].length} chars`);
