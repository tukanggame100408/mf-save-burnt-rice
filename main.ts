import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "1. Turn off the heat, leave the lid off for 5 minutes so the steam stops. 2. Slide a spoon under the crust and lift the untouched top layer onto a warm plate. 3. Serve with a splash of soy sauce and keep the bottom for the bin, not a second opinion.";

if (ENTRY.length === 0 || ENTRY.length > 280) {
  throw new Error(`entry text out of range: ${ENTRY.length} chars (must be 1..280)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });
