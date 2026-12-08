import * as fs from "node:fs";

const line =
  "SOL bottoms at $57.85 in the next 24 hours — the slide from $61.37 breaks the $58.98 low as sellers press the December downtrend with no bid in sight.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
