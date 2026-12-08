import * as fs from "node:fs";

// Levels behind the call: SOL is sliding from the $61.37 reference price
// and the prior 24h low of $58.98 gives way, so the predicted bottom
// lands at $57.85 — below the old low, with sellers pressing the
// December downtrend and no bid in sight.
const PREDICTED_LOW = 57.85;
const REFERENCE_PRICE = 61.37;
const PRIOR_LOW = 58.98;

const line =
  `SOL bottoms at $${PREDICTED_LOW.toFixed(2)} in the next 24 hours — the slide from $${REFERENCE_PRICE.toFixed(2)} breaks the $${PRIOR_LOW.toFixed(2)} low as sellers press the December downtrend with no bid in sight.`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
