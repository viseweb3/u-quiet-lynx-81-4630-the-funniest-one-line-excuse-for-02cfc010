// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// A one-line excuse for being late, blaming a very persuasive snooze button.
const entry =
  "Sorry I'm late — my alarm and I negotiated, and I turned out to be an excellent negotiator for the other side.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
