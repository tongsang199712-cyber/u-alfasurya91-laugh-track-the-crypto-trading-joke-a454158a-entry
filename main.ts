// Laugh Track — The Crypto Trading Joke Contest
// make.fun bounty: u-alfasurya91-laugh-track-the-crypto-trading-joke-a454158a
//
// The whole entry is one joke, kept in two pieces so the shape of it is
// obvious: a setup every trader has heard from a sensible adult, and the
// turn where sensible advice meets a memecoin portfolio. The program joins
// the pieces, checks the result against the gate (UTF-8 plain text, 1-200
// characters, a single line, not blank, no trailing newline) and writes it
// to /output/entry.txt for the judge.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "My financial advisor told me to diversify, so I bought five different memecoins";
const TURN = "now I lose money in five group chats, and every one of them swears we're still early.";

const joke: string = `${SETUP} — ${TURN}`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

function assertGateOk(text: string): void {
  if (text.length === 0 || text.length > 200) {
    throw new Error(`gate: need 1-200 characters, have ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("gate: text must be exactly one line");
  }
}

assertGateOk(joke);

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, joke, { encoding: "utf8" });

const onDisk = readFileSync(outputFile, "utf8");
if (onDisk !== joke) {
  throw new Error("verification failed: file contents differ from the joke");
}

console.log(`entry.txt written: ${joke.length} characters`);
console.log(joke);
