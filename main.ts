// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// Writes the compact 279-character formula to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "0-2s: alarm 06:00, balance up: 'My AI made money while I slept.' Loop: how much? Captions word-by-word, bold yellow on money, lower third. 02:00/03:30/05:00, 1 line each; 15s re-hook: what broke; end: balance now + tomorrow's Q. CapCut + ElevenLabs voice. Same alarm every Short.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
