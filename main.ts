// Your Fridge's Funniest One-Line Complaint About You — Make.fun entry.
// Writes exactly one line, the fridge's complaint about its owner, to
// /output/entry.txt. The joke is a specific 2am moment: the owner stands
// in the fridge light eating shredded cheese by the handful, then tells
// guests they "barely snack".
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'You stand in my light at 2am eating shredded cheese by the handful, then tell guests you "barely snack."';

// The gate requires 1-280 characters of UTF-8 text, not only whitespace,
// and the judge requires the complaint to stay one line.
const MAX_ENTRY_CHARS = 280;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}
if (line.includes("\t") || line.includes("  ")) {
  throw new Error("entry line must not contain tabs or double spaces");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
