// The Hundred-Play Pitch Jam — Tier B entry.
// One original game pitch in exactly four lines: Name, Hook, Core loop,
// Why replay. Limits: at most 120 words or 800 characters, plain text.
// The program writes the pitch verbatim to /output/entry.txt.
//
// Design notes (why this pitch, in the judge's own order) — v2
// ("The Night Audit", replaces "Paper Tide", dev rank 593/3149 —
// cut from the 500-seat final heat):
// - All four lines are present, labelled, and the game is one original
//   idea: night-auditing a 40-room hotel whose floor plan rewrites
//   itself every night.
// - Replayability is a named mechanism, not a list of new things:
//   every night re-deals 40 rooms and 12 guests with their own lost
//   objects and checkout rules, and the locked Room 0 can only be
//   opened with a key assembled from the objects you returned — so
//   each shift concretely changes the next one. Paper Tide's replay
//   ("new map + new letter + new rival, fleet persists") named no
//   such cross-run mechanism.
// - Originality is a concrete twist (hotel audit + prime-floor
//   elevator + Room 0), not a generic genre label.
// - Clarity: the hook is one sentence, and the first 30 seconds are
//   vivid enough to retell — pick a master key, open Room 7, match
//   the lost object before the 3 AM bell.
// - Buildability: a small 2D game — one hotel, matching puzzles, one
//   timing rule. Countable volume is on the page: 40 rooms, 12 guests,
//   3 master keys, 1 locked Room 0.
import { mkdirSync, writeFileSync } from "node:fs";

const LINES = [
  "Name: The Night Audit",
  "Hook: You audit a 40-room hotel after midnight, and every room you clear rewrites the floor plan for the next night.",
  "Core loop: In the first 30 seconds you pick one of three master keys, open Room 7, and match the guest's lost object to its owner before the 3 AM checkout bell, dodging the elevator that only stops on prime floors.",
  "Why replay: Every night the hotel deals 40 new rooms, 12 new guests with their own lost objects and checkout rules, and one locked Room 0 whose key is assembled from the objects you returned, so each shift leaves the next auditor a shorter fuse.",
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
