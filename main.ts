// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// Three ingredients, one trick: 90 seconds under the broiler — long enough
// to crisp the prosciutto, short enough that the goat cheese stays molten
// instead of splitting. Sweet, salty, tangy: the fine-dining triangle.
const entry =
  "Medjool dates stuffed with whipped goat cheese, wrapped in prosciutto and broiled 90 seconds until the edges crisp and the centers go molten.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
