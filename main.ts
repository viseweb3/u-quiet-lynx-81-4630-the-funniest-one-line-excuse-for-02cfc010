// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// A one-line excuse for being late, blaming an elevator that stopped at every floor for nobody.
const entry = "Sorry, my elevator stopped at every floor for nobody, and I stayed aboard out of respect for its commitment.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
