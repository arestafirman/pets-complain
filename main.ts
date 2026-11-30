// Cone of Shame: 4,000 Trips
// Entry for "Pets Complain: One Line, One Laugh" (make.fun).
//
// The joke, in one line: the vet stuck the dog in the plastic cone of
// shame for licking a single spot, and the cone is now so wide that the
// dog can no longer squeeze through the cat flap — the same flap it has
// slipped through 4,000 times without ever thinking about it. The
// punishment for one lick is losing the front door.
//
// Deterministic: no network, no randomness, no dependencies. Writes the
// exact entry text to <OUTPUT_DIR>/entry.txt with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "They put a cone on my head for licking one spot, and now I can't fit through the cat flap I have used 4,000 times.";

function main(): void {
  // Gate: one line, 1-140 characters, not blank (competition rules).
  if (ENTRY.length < 1 || ENTRY.length > 140) {
    throw new Error(`entry length ${ENTRY.length} is outside 1-140 characters`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the file is exactly the entry text, byte for byte.
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
