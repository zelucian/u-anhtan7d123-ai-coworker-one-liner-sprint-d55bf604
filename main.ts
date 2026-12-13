"use strict";

// AI Coworker One-Liner Sprint
// A single funny line about working with an AI coworker.
// Final line (77 characters): the parallel past-tense triad
// summarized / flagged / volunteered escalates from helpful, to
// cautious, to a small workplace betrayal — and lands on "me."
// "flagged" replaced the draft's "highlighted": it is four characters
// shorter, sounds more like a real meeting tool, and keeps the rhythm
// tight so the punchline arrives sooner.

const fs = require("fs");
const path = require("path");

const LINE =
  "My AI coworker summarized the meeting, flagged the risks, and volunteered me.";

function selfCheck(line) {
  if (typeof line !== "string") {
    throw new Error("entry must be a string");
  }
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  const charCount = [...trimmed].length;
  if (charCount < 1 || charCount > 120) {
    throw new Error(`entry must be 1-120 characters, got ${charCount}`);
  }
  return trimmed;
}

function main() {
  const entry = selfCheck(LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "entry.txt"), entry + "\n", "utf8");
}

main();
