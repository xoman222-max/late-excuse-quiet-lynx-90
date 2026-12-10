// late-excuse-quiet-lynx-90
//
// One excuse for being late, written to <output>/entry.txt.
//
// The line: I held a door for a bride and ended up in 214 photos,
// a bouquet toss, and a family group chat. Three beats: a small kind
// act, an escalation with a concrete number (214 photos), and the
// consequence landing on a third party — I am now permanently inside
// a stranger family's group chat. No traffic, no alarm, no bus, no
// cat: the joke is that politeness itself is what made me late.
//
// Sparring (3 candidates, same brief): this line beat B — "waved at
// a bride, caught her bouquet, grandmother has my number and a date
// for Sunday" (bouquet-catch is a worn trope, less unexpected) — and
// C — "stopped for one duck, it brought 46 friends, a traffic cop,
// and a camera crew" (third beat lands on me, not a victim). The
// winner is the only one whose third beat is a third party's claim
// on me: the family group chat.
//
// The program's only job is to write that line and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — I held the door for a bride and ended up in 214 photos, a bouquet toss, and a family group chat.";

// The gate wants 1-200 characters of UTF-8 text, a single line.
// This line is 113 characters: short enough to land fast, long
// enough to carry all three beats (door held, 214 photos and a
// bouquet toss, the family group chat).
const length = [...EXCUSE].length;
if (length < 1 || length > 200) {
  throw new Error(`entry is ${length} characters; the gate wants 1-200`);
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (EXCUSE.trim() !== EXCUSE) {
  throw new Error("entry must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, EXCUSE, "utf8");

// Read it back: what lands on disk must be exactly the line, no
// trailing newline, no encoding surprise.
if (readFileSync(outFile, "utf8") !== EXCUSE) {
  throw new Error("entry.txt does not match the line");
}
