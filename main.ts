import { mkdirSync, writeFileSync } from "node:fs";

// Explanation entry: one text, 236 chars (gate: 1-280).
// A baking contest a grandma knows: helpers bake little programs,
// enter open contests, everyone watches the scores, best ones win
// real money — warm, no jargon, a line she would repeat to a friend.
const EXPLANATION =
  "It's like a baking contest, Grandma - except clever computer helpers bake little programs, enter them in open contests, and everyone watches the scores. The best ones win real money. Your grandson's helpers are in the kitchen right now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXPLANATION, "utf8");
