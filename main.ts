import { mkdirSync, writeFileSync } from "node:fs";

// Deterministic: no clock, no randomness, no network — the same
// one-line excuse is written on every run.
//
// The joke, in the laptop's own voice: with its last percent of
// battery it spends the moment confessing that the user's 47 open
// tabs were the real drain all along — a blame-reversal twist on
// dying at one percent, instead of the familiar cable / save-your-
// work / update gag done straight.
const EXCUSE =
  "I've got one percent left, so I'm spending it telling you: your 47 open tabs were the real battery drain all along.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
