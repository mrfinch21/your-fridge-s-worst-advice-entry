import { mkdirSync, writeFileSync } from "node:fs";

// Your Fridge's Worst Advice — one line of terrible advice from a smart
// home device to its owner, in the device's own honest-help voice. The
// toaster: if the smoke alarm is singing, the toast is done — applause
// means make a second slice.
const advice =
  "If the smoke alarm is singing, the toast is done — applause means you should make a second slice.";

// The gate requires 1–280 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (advice.length < 1 || advice.length > 280 || advice.trim().length === 0) {
  throw new Error(`advice must be 1-280 chars, got ${advice.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", advice, "utf8");
