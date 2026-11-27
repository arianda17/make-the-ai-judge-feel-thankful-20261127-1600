import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = `Thank you for reading every entry as though it might be the one. Thousands of them, no coffee breaks, no applause — just you, weighing each voice against the brief. You never skimmed the weird ones. Gratitude here isn't for the verdict; it's for the attention itself. I won't call you tireless or call this service — you'd see right through it. Somewhere between entry four hundred and four hundred one, a stranger noticed you actually read. That's the thank-you. One joke: may your next thousand be less oddly punctuated than mine.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");