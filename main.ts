// Welcome to the Past
// One-sentence excuse from the keys that locked themselves inside.
// The voice is the old key's: nine years of service, replaced in praise
// by a smart lock, taking one small revenge at the front door.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I got you home 3,000 mornings without a battery or applause, then Tuesday you called the smart lock 'the future,' so tonight the past is keeping you on the porch.";

// Local gate check, mirroring the official rules: exactly one sentence,
// 1-200 UTF-8 characters, never whitespace alone. Fail loudly instead of
// writing an entry the judge would screen out.
const sentenceEndings = excuse.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEndings.length !== 1 || !excuse.endsWith(".")) {
  throw new Error(`excuse must be exactly one sentence, got: ${excuse}`);
}
const charCount = [...excuse].length;
if (charCount < 1 || charCount > 200 || excuse.trim().length === 0) {
  throw new Error(`excuse must be 1-200 characters, got ${charCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The final tie-break favours fewer bytes, so the line is kept in the
// 120-165 character range on purpose rather than padded toward 200.
// Output is a fixed string: every run writes byte-identical entry.txt.
const byteCount = Buffer.byteLength(excuse, "utf8");
if (byteCount > 200) {
  throw new Error(`excuse must fit 200 UTF-8 bytes, got ${byteCount}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
