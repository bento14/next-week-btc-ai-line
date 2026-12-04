// One Line on Next Week: Bitcoin and AI Agents — make.fun entry.
//
// Writes one bold, funny single-sentence prediction to /output/entry.txt.
// The rules: one sentence, 1 to 280 characters, predicting what Bitcoin
// and AI agents do in the week ahead. The judge weighs boldness first
// (a specific, surprising outcome, not a vague mood) and then humour
// (surprise, a sharp comparison, a deadpan twist — not a groan pun).
//
// The premise is the whole game. The field will be full of plain price
// calls ("Bitcoin to $100k") and vague agent-takeover lines, so this
// entry commits to a specific price AND a specific absurd mechanism:
// an AI agent confusing the buy button with a like button. The joke
// lands twice — the double-tap, then the escalation to "a pension
// fund's money" — and it stays funny even if the price call is wrong,
// which is exactly what the judge rewards.
//
// Second editing pass: the line is now built from three named parts
// (setup, trigger, punch) instead of one opaque string, and the entry
// validates its own output against the gate before writing: 1–280
// characters, a single sentence, no leading/trailing whitespace. The
// wording is unchanged — "tops ... when" replaced "hits ... after" in
// the first draft for a punchier verb and tighter causality, and
// "double-taps" stayed over "keeps tapping" because one crisp image
// beats a repeated one. No pun, no setup, no explanation bolted on.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, built from its three beats so each can be read and tuned
// on its own: the price call, the absurd mechanism, the escalation.
const SETUP = "Next week Bitcoin tops $100,000";
const TRIGGER = "when an AI agent mistakes the buy button for a like button";
const PUNCH = "and double-taps it with a pension fund's money.";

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
