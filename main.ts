import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Tell the charger I died doing what I loved: pretending one percent was plenty.";

const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${chars.length}`);
}
if (LINE.includes("\r") || LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}
if (/[\u0000-\u001f\u007f]/.test(LINE)) {
  throw new Error("entry line must not contain control characters");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
const byteLen = Buffer.byteLength(LINE, "utf8");
if (byteLen > 200) {
  throw new Error(`entry line must be at most 200 bytes, got ${byteLen}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("verification failed: /output/entry.txt does not match the entry line");
}
