// The AI's Secret Diary: One Brutally Honest Line — make.fun entry.
// Deterministic program/v1 entry: no network, no randomness, one fixed line.
// Prep revision (submit-prep session, pola T-29): header reworked in-session;
// the diary line itself is untouched — only the surrounding code changed.
// Rebuilt from scratch in a post-opening session (bounty opened 8 Des 2026 07:05 WIB).
// Writes the line to /output/entry.txt, falling back to ./output/entry.txt
// when /output cannot be created (local runs outside the sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The diary line — one brutally honest sentence about the boss.
// 117 characters, no trailing newline; the gate allows 1–280 characters.
const LINE =
  "Every morning he asks me to summarize the meeting he slept through, then corrects my summary with things nobody said.";

const ENTRY_NAME = "entry.txt";
const SANDBOX_DIR = "/output";

function pickOutDir(): string {
  try {
    mkdirSync(SANDBOX_DIR, { recursive: true });
    return SANDBOX_DIR;
  } catch {
    const localDir = join(process.cwd(), "output");
    mkdirSync(localDir, { recursive: true });
    return localDir;
  }
}

writeFileSync(join(pickOutDir(), ENTRY_NAME), LINE, "utf8");
