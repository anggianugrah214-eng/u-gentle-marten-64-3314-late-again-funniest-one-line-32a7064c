// Late Again: Funniest One-Line Excuse — one line, spoken to the boss.
// The joke: stuck behind a funeral procession, and the speaker would
// rather be late than commit the social crime of overtaking grief.
// Setup ("stuck behind a funeral procession") is a real, plausible delay;
// the punch ("it felt rude to overtake grief") is deadpan wordplay that
// lands in the last words, in the speaker's own straight-faced voice.
// Premise is original: not the alarm, not the traffic, not the dog.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "I got stuck behind a funeral procession for a man I didn't know, and it felt rude to overtake grief.";

// The sealed gate accepts UTF-8 text of 1 to 159 characters, not only
// whitespace. Fail loudly here rather than write an entry that cannot win.
if (line.length < 1 || line.length > 159 || line.trim().length === 0) {
  throw new Error(`entry must be 1-159 characters, got ${line.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, line);
