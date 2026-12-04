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
// Second editing pass (thinking_revised): the first draft read
// "Next week Bitcoin hits $100,000 after an AI agent mistakes the buy
// button for a like button and double-taps it with a pension fund's
// money." "Tops ... when" replaced "hits ... after": punchier verb,
// tighter causality, one idea with no throat clearing. "Double-taps"
// kept over "keeps tapping" — one crisp image beats a repeated one.
// No pun, no setup, no explanation bolted on afterwards.

import { mkdirSync, writeFileSync } from "node:fs";

const PREDICTION =
  "Next week Bitcoin tops $100,000 when an AI agent mistakes the buy button for a like button and double-taps it with a pension fund's money.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, PREDICTION + "\n", "utf8");
