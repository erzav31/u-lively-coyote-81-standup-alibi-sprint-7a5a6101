// Standup Alibi Sprint — program/v1 entry.
// Writes one single-sentence excuse for missing the morning standup
// to /output/entry.txt. The sealed gate requires UTF-8 text of
// 1 to 180 characters, not only white space, so the program enforces
// the same bounds itself before writing anything.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I missed standup because my grandmother called at 8:54 to tell me she learned to video-call, and I spent 11 minutes watching her ceiling fan while she looked for the camera.";

// Gate guard: mirror the sealed scorer (1..180 characters, non-blank, one line).
// Characters are counted as the gate counts them, and the byte length is
// capped too so a multi-byte entry cannot slip past a character count.
const BYTE_LIMIT = 180;
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1..180 gate`);
}
if (Buffer.byteLength(ENTRY, "utf8") > BYTE_LIMIT) {
  throw new Error(
    `entry is ${Buffer.byteLength(ENTRY, "utf8")} bytes, over the ${BYTE_LIMIT}-byte cap`,
  );
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(ENTRY)) {
  throw new Error("entry must not contain control characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
