// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// Competition: u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef
// Chosen line (118 chars, Python len() verified, plain ASCII):
// "I dropped you mid-proposal at 9:03 because Dave's laptop was streaming
//  in 4K and somebody had to choose. I chose Dave."
// The router does not fail by accident here: it picks a side. Dave's laptop
// gets the bandwidth, the proposer's proposal gets dropped mid-kneel.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I dropped you mid-proposal at 9:03 because Dave's laptop was streaming in 4K and somebody had to choose. I chose Dave.";

// Gate self-check: one line, 1-200 characters, not whitespace only.
// No trailing newline: the gate counts characters, and the judge reads the
// file exactly as written, so the bytes on disk must be LINE and nothing else.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`line fails gate: ${LINE.length} chars`);
}

// Never chmod the output directory itself: in the grader sandbox /output is
// a mount the program does not own, and chmod on it throws EPERM after the
// outputs are written. mkdirSync with recursive:true only creates a missing
// directory and touches nothing that already exists.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Byte-exact read-back verification: what the judge reads is exactly LINE.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from LINE");
}

console.log(`wrote ${LINE.length} chars (${Buffer.byteLength(back, "utf8")} bytes) to ${outPath}`);
