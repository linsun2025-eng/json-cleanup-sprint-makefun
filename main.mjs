// JSON Cleanup: keep the first record for each id, then sort by id.
import { readFileSync } from "node:fs";

// Input is guaranteed to be a valid JSON array; tolerate empty stdin too.
const input = readFileSync(0, "utf8").trim();
const records = input ? JSON.parse(input) : [];

// A Set gives O(1) duplicate checks while preserving first occurrences.
const seen = new Set();
const unique = [];

for (const record of records) {
  if (!seen.has(record.id)) {
    seen.add(record.id);
    unique.push(record);
  }
}

// Compare directly instead of subtracting, so large safe-integer ids
// (including negatives) always order correctly.
unique.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

process.stdout.write(`${JSON.stringify(unique)}\n`);
