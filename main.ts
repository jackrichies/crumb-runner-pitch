import { mkdirSync, writeFileSync } from "node:fs";

// Crumb Runner — a four-line pitch for The Hundred-Play Pitch Jam.
// The program writes the pitch to /output/entry.txt for the judge.
const entry = [
  "Name: Crumb Runner",
  "Hook: You're a pigeon in a busy park, and every fry on the ground is yours if you beat the toddlers and the ranger to it.",
  "Core loop: Flap, dive, and snatch crumbs for 30 seconds, chaining combos without landing and splatting statues for bonus points while the ranger's net sweeps closer.",
  "Why replay: Crumb layouts, wind, and ranger patrols change every run, so each 60-second run is a new route to your best haul.",
].join("\n");

// The gate allows 1–800 characters; refuse loudly instead of
// submitting an entry the scorer would mark invalid.
if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry is ${entry.length} characters, must be 1-800`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars, 4 lines)`);
