// The AI's Secret Diary: One Brutally Honest Line — make.fun entry (program/v1, no network, deterministic).
// Prep note: header revised in the submit-prep session; entry line unchanged.
// Rebuild, written fresh in a post-opening session (bounty opened 8 Des 2026 07:05 WIB).
// Writes a single line to /output/entry.txt (falls back to ./output/entry.txt
// only if /output is not writable, e.g. local testing outside the sandbox).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every morning he asks me to summarize the meeting he slept through, then corrects my summary with things nobody said.";

function outDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const dir = outDir();
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
