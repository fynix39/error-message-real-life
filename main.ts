// Funniest Error Message for Real Life Wins — entry program.
// Writes one error message to /output/entry.txt. No input, no
// dependencies, no network: every run emits identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The code does the setup: 429 is the status a real system prints
// when a client asks too often. The payoff treats knees as that
// client, rate-limited on stairs, squats, and low chairs.
const CODE = "Error 429 Too Many Requests:";
const PAYOFF =
  "your knees have rate-limited stairs, squats, and getting up from low chairs.";
const LINE = `${CODE} ${PAYOFF}`;

const GATE_MIN = 1;
const GATE_MAX = 180;
const WORD_MAX = 25;

function assertLine(text: string): number {
  const length = [...text].length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(
      `line must be ${GATE_MIN}-${GATE_MAX} characters, got ${length}`,
    );
  }
  const words = text.split(/\s+/).length;
  if (words > WORD_MAX) {
    throw new Error(`line must be at most ${WORD_MAX} words, got ${words}`);
  }
  if (!text.startsWith("Error 429") || !text.endsWith("chairs.")) {
    throw new Error("line must keep its code and its punchline");
  }
  if (/[.!?]\s/.test(text.slice(0, -1))) {
    throw new Error("line must be a single sentence");
  }
  return length;
}

const target = `${process.env.OUTPUT_DIR ?? "/output"}/entry.txt`;
const length = assertLine(LINE);
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE, "utf8");
console.log(`entry.txt written (${length} characters)`);
