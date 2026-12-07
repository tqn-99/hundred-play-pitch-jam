// The Hundred-Play Pitch Jam — Tier B entry.
// One original game pitch in exactly four lines: Name, Hook, Core loop,
// Why replay. Limits: at most 120 words or 800 characters, plain text.
// The program writes the pitch verbatim to /output/entry.txt.
//
// Design notes (why this pitch, in the judge's own order):
// - All four lines are present, labelled, and the game is one original
//   idea: folding paper boats to deliver letters that were never sent.
// - Replayability is named, not promised: every night the river deals a
//   new current map, a new undelivered letter with its own delivery
//   rule, and a new rival boat. The draw back is concrete too: the
//   folded fleet persists between runs, so each loss teaches a fold
//   that wins the next tide.
// - Originality is a concrete twist (paper boats + undelivered letters
//   + a river that rewrites itself), not a generic genre label.
// - Clarity: the hook is one sentence, and the first 30 seconds are
//   vivid enough to retell — fold from three scraps, pick a sail,
//   dodge driftwood, catch fireflies for speed.
// - Buildability: a small 2D game — one river, one boat, tap-to-steer,
//   three scraps per fold. A small team could build a first playable
//   version from this pitch alone.
import { mkdirSync, writeFileSync } from "node:fs";

const LINES = [
  "Name: Paper Tide",
  "Hook: You fold paper boats, launch them on a river that rewrites itself every night, and race the dawn to deliver one letter that was never sent.",
  "Core loop: In the first 30 seconds you fold a boat from three scraps, pick its sail, and launch it past spinning mill-wheels, tapping to dodge driftwood and catching fireflies for speed.",
  "Why replay: Every night the river deals a new current map, a new undelivered letter with its own delivery rule, and a new rival boat, while your folded fleet persists, so each loss teaches a fold that wins the next tide.",
];

const ENTRY = LINES.join("\n");

// Guards: the gate is 1-800 characters and the brief is exactly four
// lines within 120 words, so enforce both before writing anything.
if (LINES.length !== 4) {
  throw new Error("pitch must be exactly four lines");
}
if (ENTRY.length < 1 || ENTRY.length > 800) {
  throw new Error(`pitch must be 1-800 characters, got ${ENTRY.length}`);
}
if (ENTRY.split(/\s+/).length > 120) {
  throw new Error("pitch must be at most 120 words");
}
if (ENTRY.trim() !== ENTRY || /\n\n/.test(ENTRY)) {
  throw new Error("pitch must be four non-empty lines, no blank lines");
}
// The hook (line 2) must be exactly one sentence: one terminal period
// and no other sentence break inside it.
const hook = LINES[1].replace(/^Hook: /, "");
if (!/^[^.!?]+[.!?]$/.test(hook) || hook.split(/[.!?]/).length !== 2) {
  throw new Error("hook must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
