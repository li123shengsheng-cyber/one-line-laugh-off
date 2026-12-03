// one-line-laugh-off — final version
// Writes ONE funny line to /output/entry.txt (program/v1 gate:
// UTF-8, 1-200 characters, single line, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Final line — revision notes (why this replaced the draft):
// Draft: "...refused to come out, and I have never respected a machine more."
// That ending only said "I admire it", which is a plain observation.
// The revision makes three tightening moves:
//   1. "went under the couch and refused to come out"
//      becomes "hid under the couch to escape cleaning" — "hid" and
//      "escape" already carry the refusal, and naming its actual job
//      (cleaning) sharpens the irony: it is fleeing its one purpose.
//   2. "respected a machine" becomes "felt so seen by an appliance" —
//      the twist flips from admiration to recognition: the joke is no
//      longer about the robot, it is a confession about the narrator,
//      who also hides from their responsibilities. That self-own is
//      the surprise the draft was missing.
//   3. "appliance" beats "machine" for rhythm and bathos: the most
//      mundane category of object is the one that understands you.
// Every remaining word earns its place, and the line lands on first
// read with no setup outside itself.
const LINE =
  "My Roomba hid under the couch to escape cleaning, and I've never felt so seen by an appliance.";

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line !== LINE) {
    throw new Error("line must already be trimmed");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

main();
