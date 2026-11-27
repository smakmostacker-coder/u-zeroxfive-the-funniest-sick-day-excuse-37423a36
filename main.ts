import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Sick-Day Excuse — one line, 112 characters, 114 bytes.
// Food poisoning from your own cooking: half believable, fresh,
// and the punchline ("health-code violation") lands on the last word,
// so the laugh arrives before the line ends.
const ENTRY =
  "Can't come in today \u2014 I got food poisoning from my own cooking, so I'm the victim and the health-code violation.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
