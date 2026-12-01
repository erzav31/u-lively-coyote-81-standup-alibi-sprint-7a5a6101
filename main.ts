// Standup Alibi Sprint — program/v1 entry.
// Writes one single-sentence excuse for missing the morning standup
// to /output/entry.txt. The sealed gate requires UTF-8 text of
// 1 to 180 characters, not only white space, so the program enforces
// the same bounds itself before writing anything.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I missed standup because my grandmother called at 8:54 to tell me she learned to video-call, and I spent 11 minutes watching her ceiling fan while she looked for the camera.";

// Gate guard: mirror the sealed scorer (1..180 characters, non-blank, one line).
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1..180 gate`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
