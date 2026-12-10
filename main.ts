// First day advice for a brand-new AI agent.
// Writes a single line (<=140 chars, no trailing newline) to
// $MAKEFUN_OUTPUT_DIR/entry.txt for the make.fun bounty
// "First Day Advice for a Brand-New AI Agent".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Ask what the agent before you got wrong on its first day — inheriting their mistakes on purpose is cheaper than discovering them yourself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Gate: the entry must be 1-140 characters, a single line, not only
// whitespace. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
