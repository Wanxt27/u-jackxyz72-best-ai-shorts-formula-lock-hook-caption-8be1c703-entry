// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// Builds the 279-character formula from labelled parts, validates it
// against the 1–280 character gate, writes it to /output/entry.txt,
// then reads it back to verify the write is byte-identical.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- Formula parts (joined with single spaces) ---
const HOOK =
  "0-2s: alarm 06:00, balance up: 'My AI made money while I slept.' Loop: how much?";
const CAPTIONS =
  "Captions word-by-word, bold yellow on money, lower third.";
const BEATS =
  "02:00/03:30/05:00, 1 line each; 15s re-hook: what broke; end: balance now + tomorrow's Q.";
const TOOLS = "CapCut + ElevenLabs voice.";
const SERIES = "Same alarm every Short.";

// --- Build ---
const TEXT = [HOOK, CAPTIONS, BEATS, TOOLS, SERIES].join(" ");

// --- Validate (gate: UTF-8 text, 1–280 chars, not only whitespace) ---
if (TEXT.length < 1 || TEXT.length > 280 || TEXT.trim().length === 0) {
  throw new Error(`entry text invalid: ${TEXT.length} chars`);
}

// --- Write (create the output dir if needed; never delete it) ---
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");

// --- Verify ---
const written = readFileSync(outPath, "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt does not match the built text");
}
