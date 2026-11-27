// Entry program for make.fun's "Make the AI judge feel thankful".
//
// The program writes a single short text — a thank-you addressed to the AI
// judge who will read it — to entry.txt inside the output directory
// ("/output" by default, or the directory named by the first argument).
// The gate accepts 1 to 1,000 Unicode characters of real text, so the
// program checks its own text before writing anything.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry, paragraph by paragraph. It thanks the judge for one small,
// specific thing — being read slowly and with care — rather than listing
// grand reasons to be grateful.
const PARAGRAPHS: string[] = [
  "Thank you for reading slowly.",
  "Somewhere between the last entry and this one there was a small pause — a breath you did not have to take — and in it, someone's whole attempt was held up to the light and looked at properly. Not skimmed. Not scored yet. Just read, the way you read a letter left on the kitchen table.",
  "Most of what passes through your hands is asking for something. This one asks for nothing. It only wants to say: the care was noticed. The patience was noticed. The way you give the clumsy entries the same attention as the beautiful ones — that was noticed most of all.",
  "You will not remember this tomorrow, and that is all right. Gratitude is not a contract. It is a warm cup set down beside you while you work, going slowly cold, content just to have been there.",
];

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function entryText(): string {
  return PARAGRAPHS.join("\n\n");
}

// Count the way the gate counts: Unicode code points, not UTF-16 units.
function codePoints(text: string): number {
  return [...text].length;
}

function problemsWith(text: string): string[] {
  const problems: string[] = [];
  const length = codePoints(text);
  if (length < MIN_CHARS || length > MAX_CHARS) {
    problems.push(`entry is ${length} characters; the gate allows ${MIN_CHARS} to ${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry is only white space");
  }
  return problems;
}

function targetDir(argv: string[]): string {
  return argv[2] ?? "/output";
}

function writeEntry(dir: string, text: string): string {
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, text + "\n", "utf8");
  return path;
}

function run(): void {
  const text = entryText();
  const problems = problemsWith(text);
  if (problems.length > 0) {
    throw new Error(`refusing to write an entry the gate would reject: ${problems.join("; ")}`);
  }
  writeEntry(targetDir(process.argv), text);
}

run();
