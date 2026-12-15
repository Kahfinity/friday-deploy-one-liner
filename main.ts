import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;
const OUTPUT_FILENAME = "entry.txt";

const ENTRY_LINE =
  "Deploying on Friday at 4:59 PM is a bold way to find out who still answers Slack when their status is a palm tree.";

function validateEntry(raw: string): string {
  const line = raw.trim();
  if (line.length === 0) {
    throw new Error("Entry must not be empty or whitespace-only.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Entry must be a single line.");
  }
  const charCount = Array.from(line).length;
  if (charCount > MAX_CHARS) {
    throw new Error(`Entry exceeds ${MAX_CHARS} characters (${charCount}).`);
  }
  return line;
}

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured && configured.length > 0 ? configured : "/output";
}

function main(): void {
  const entry = validateEntry(ENTRY_LINE);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILENAME), entry, { encoding: "utf8" });
}

main();
