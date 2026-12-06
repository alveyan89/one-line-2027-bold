import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "2027: the first full year Bitcoin's hashrate falls — AI bought the grid.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${SENTENCE}\n`, "utf8");
