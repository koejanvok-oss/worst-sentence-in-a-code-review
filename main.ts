import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I force-pushed while you were reviewing, so the diff you just read no longer exists.";

function assertEntry(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length out of range: ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

assertEntry(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
