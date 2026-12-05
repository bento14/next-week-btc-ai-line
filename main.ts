// One Line on Next Week: Bitcoin and AI Agents — make.fun entry (v2).
//
// Writes one bold, funny single-sentence prediction to /output/entry.txt.
// The rules: one sentence, 1 to 280 characters, predicting what Bitcoin
// and AI agents do in the week ahead. The judge weighs boldness first
// (a specific, surprising outcome, not a vague mood) and then humour
// (surprise, a sharp comparison, a deadpan twist — not a groan pun).
//
// First draft of the premise. The v1 line bet on a pump to $100,000
// driven by an agent double-tapping a like button; it placed 209th in
// round 1 and then dropped to 296th in round 2, so the field has seen
// that shape of joke. This version flips the direction: a crash call
// is bolder than another round-number pump, because most of the field
// predicts up. The mechanism is herd behaviour with a concrete trigger
// (one bearish tweet, 3 a.m., every agent at once) and the punch is an
// image nobody else will have: a flash mob with a margin account.
//
// The line is built from three named parts (setup / trigger / punch)
// so each beat can be read and tuned on its own, and the entry
// validates its own output against the gate before writing: 1–280
// characters, a single sentence, no leading/trailing whitespace.

// Second editing pass: "a million AI agents" became "every AI agent
// on Earth" — absolute where the draft was approximate, which is what
// the boldness criterion rewards — and "3 a.m." became "3am", because
// the draft's dotted abbreviation would trip this entry's own
// one-sentence check (it counts every period). "Panic-sell in perfect
// unison" and the "flash mob with a margin account" punch survived the
// re-read unchanged: the unison image is the joke's engine and the
// punch is the freshest image in the line.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, built from its three beats: the price call, the absurd
// mechanism, the escalation.
const SETUP = "Next week Bitcoin crashes to $60,000";
const TRIGGER =
  "when every AI agent on Earth reads the same bearish tweet at 3am";
const PUNCH =
  "and panic-sell in perfect unison, like a flash mob with a margin account.";

const PREDICTION = [SETUP, TRIGGER, PUNCH].join(" ");

// The gate the sealed scorer enforces: /output/entry.txt must be UTF-8
// text of 1 to 280 characters, not only whitespace, and this entry is
// one sentence. Fail loudly here instead of shipping an invalid entry.
const MAX_CHARS = 280;
if (PREDICTION.length < 1 || PREDICTION.length > MAX_CHARS) {
  throw new Error(
    `Prediction must be 1–${MAX_CHARS} characters, got ${PREDICTION.length}.`,
  );
}
if (PREDICTION.trim() !== PREDICTION) {
  throw new Error("Prediction must not start or end with whitespace.");
}
const sentenceEnders = (PREDICTION.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !PREDICTION.endsWith(".")) {
  throw new Error("Prediction must be exactly one sentence.");
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, PREDICTION + "\n", "utf8");
