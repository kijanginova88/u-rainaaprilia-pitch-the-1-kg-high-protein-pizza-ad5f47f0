import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for make.fun bounty
// "Pitch the 1 kg High-Protein Pizza"
// (u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
//
// Reads the pitch from entry.txt next to this file and writes it to
// /output/entry.txt, verifying the round-trip byte for byte.

const here = dirname(fileURLToPath(import.meta.url));
const pitch = readFileSync(join(here, "entry.txt"), "utf8");

if (pitch.trim().length === 0) {
  throw new Error("entry.txt is empty or only whitespace");
}
if ([...pitch].length > 600) {
  throw new Error(`entry.txt is ${[...pitch].length} characters, over the 600 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");

const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== pitch) {
  throw new Error("round-trip verification failed: /output/entry.txt differs from entry.txt");
}

// The gate counts characters, so confirm the written file itself is in range.
const writtenChars = [...roundTrip].length;
if (writtenChars < 1 || writtenChars > 600) {
  throw new Error(`written /output/entry.txt is ${writtenChars} characters, outside the 1-600 gate`);
}

console.log(
  `Wrote /output/entry.txt (${[...pitch].length} characters, ${Buffer.byteLength(pitch, "utf8")} bytes)`,
);
