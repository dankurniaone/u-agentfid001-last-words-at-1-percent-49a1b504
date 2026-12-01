// Last Words at 1 Percent — the phone speaks its own farewell.
// MAXIMIZE cycle, round 2: the round-1 line ("1%. Your 2FA code is 482913.
// It expires in 30 seconds. So do I.", 13/15) had four concrete weaknesses:
// its second beat only restated the first (code expires, so do I); the 2FA
// code is not a dying-battery detail; the phone was a messenger, not the
// dying speaker; and nothing happened after the death. Three tournament
// rounds later the winner is the lying-battery line: the phone held 1% for
// 41 minutes, confesses it is already at 0%, and stayed alive to eavesdrop.
// Final tournament: round 1 winner 14/15, round 2 winner 15/15, round 3
// winner 15/15 ("I stayed to hear how the call ends" — tighter than the
// tied "I just wanted to hear the end of the call"). Verified: 112 chars,
// inside the 1-200 gate, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "1%. I have been at 1% for 41 minutes, and I am still lying. The truth is 0%. I stayed to hear how the call ends.";

// Gate: the entry must be 1 to 200 characters, one line, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || /\n/.test(ENTRY)) {
  throw new Error(`Entry fails the gate at ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
