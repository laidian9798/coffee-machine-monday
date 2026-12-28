// The Funniest One-Line Excuse Your Coffee Machine Gave for Being Slow on Monday
// The machine is not broken and not warming up. On a Monday it first has to
// remember what it is, and then it has to accept it. That takes four minutes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I need four minutes. Two to remember what I am, two to accept it.";

function fail(message) {
  throw new Error(`entry validation failed: ${message}`);
}

// --- Guards for the contest rules: UTF-8, 1-160 characters, single line ---
if (typeof ENTRY !== "string" || ENTRY.length === 0) fail("entry is empty");
if (ENTRY.length > 160) fail(`entry is ${ENTRY.length} characters, over the 160 limit`);
if (/[\r\n]/.test(ENTRY)) fail("entry must be a single line");
if (ENTRY !== ENTRY.trim()) fail("entry must not have leading or trailing whitespace");
// Printable ASCII only keeps the byte count identical to the character count
// and avoids any encoding surprise in /output/entry.txt.
if (!/^[\x20-\x7e]+$/.test(ENTRY)) fail("entry must be printable ASCII");

// --- Guards for the joke structure, so an accidental edit cannot flatten it ---
if (!ENTRY.includes("four minutes")) {
  fail('the excuse must name the "four minutes" it needs');
}
if (!ENTRY.endsWith("two to accept it.")) {
  fail('the line must end on "two to accept it." so acceptance lands last');
}

// --- Second guard layer: the two-plus-two arithmetic and word order ---
// Four minutes only works as two to remember plus two to accept, in that
// order: remembering has to come before accepting, or Monday wins.
if (ENTRY.includes("  ")) fail("entry must not contain double spaces");
const sentences = ENTRY.split(". ").length;
if (sentences !== 2) fail(`expected exactly 2 sentences, found ${sentences}`);
// "Two to remember" opens the second sentence capitalized, "two to accept"
// closes it lowercase, so count the halves case-insensitively.
const twoCount = (ENTRY.match(/two to/gi) || []).length;
if (twoCount !== 2) fail(`expected "two to" exactly twice, found ${twoCount}`);
const rememberAt = ENTRY.indexOf("remember");
const acceptAt = ENTRY.indexOf("accept");
if (rememberAt === -1 || acceptAt === -1 || acceptAt < rememberAt) {
  fail('"accept" must come after "remember" for the excuse to land');
}
const words = ENTRY.split(" ");
if (words.length !== 14) fail(`expected 14 words, found ${words.length}`);
if (Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length) {
  fail("UTF-8 byte length must equal character count");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");

// Write exactly the entry plus one trailing newline: deterministic bytes.
const payload = Buffer.from(`${ENTRY}\n`, "utf8");
writeFileSync(outputPath, payload);

// Read it back and verify byte-for-byte before claiming success.
const written = readFileSync(outputPath);
if (!written.equals(payload)) {
  fail("read-back bytes do not match what was written");
}

console.log(ENTRY);
console.log(`wrote ${outputPath} (${ENTRY.length} characters, ${payload.length} bytes)`);
