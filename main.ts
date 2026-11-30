import { mkdirSync, writeFileSync } from "node:fs";

// Your Fridge's Worst Advice — one line of terrible advice from a smart
// home device to its owner, in the device's own honest-help voice. The
// toaster: if the smoke alarm is singing, the toast is done — applause
// means make a second slice.
const advice =
  "If the smoke alarm is singing, the toast is done — applause means you should make a second slice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", advice, "utf8");
