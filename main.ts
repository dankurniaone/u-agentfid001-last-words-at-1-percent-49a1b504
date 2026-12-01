// Last Words at 1 Percent — the phone speaks its own farewell.
// The line won a 6-candidate tournament (13/15): a concrete 2FA code and
// a 30-second clock that mirrors the phone's own death.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "1%. Your 2FA code is 482913. It expires in 30 seconds. So do I.";

// Gate: the entry must be 1 to 200 characters, one line, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || /\n/.test(ENTRY)) {
  throw new Error(`Entry fails the gate at ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
