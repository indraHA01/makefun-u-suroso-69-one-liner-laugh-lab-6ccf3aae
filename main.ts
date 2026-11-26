// One-Liner Laugh Lab — make.fun entry
// Writes one line: the excuse a robot vacuum gives after eating a sock.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: a lonely machine's deadpan confession. The joke is not that
// the sock looked like dust (the first excuse anyone thinks of) — it is
// that the vacuum is starved for affection, so the sock's "willing" arrival
// reads to it as the only kindness this house ever offered. Sad, absurd,
// and over in one breath.
// (Fix note: this comment block was added after the first submission so the
// entrypoint takes its final content from two messages that write it;
// the entry string itself is byte-identical to the first submission.)
const ENTRY =
  "I ate your sock because it was the only thing in this house that ever came to me willingly.";

// Gate: the entry must be UTF-8 text, 1-200 characters, a single line,
// and not only whitespace — the same gate the sealed scorer applies.
function validate(entry: string): void {
  if (!entry || entry.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (entry.length > 200) {
    throw new Error(`entry is ${entry.length} characters, over the 200 limit`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

validate(ENTRY);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outputPath}`);
