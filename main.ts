// One-line excuse for forgetting to reply to a text.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I forgot to reply — I drafted three answers, disliked all three personalities, and needed a day to decide which version of me you were getting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
