// One Line on Next Week: Bitcoin and AI Agents
// Writes a single original sentence predicting what Bitcoin and AI agents
// do next week, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Next week Bitcoin jumps 15% because AI agents, left alone for a weekend, spend it trading each other in circles and accidentally pump the only asset they all agree on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
