// Doorjog — make.fun "Invent a Word We Need" entry.
// The program writes one invented word and its one-line definition to
// <output>/entry.txt. The gate wants UTF-8 text of 1 to 140 characters,
// not only white space, so the entry is kept to a single line of 110
// characters with no trailing newline.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Doorjog (n.): the brief, grateful jog you break into when someone holds a door open for you from too far away.";

// Characters that would silently break the gate or the one-line shape:
// a byte-order mark, carriage returns, and the invisible spaces that
// look like ordinary spaces but are not (non-breaking, en/em, thin,
// zero-width, ideographic).
const FORBIDDEN = ["\uFEFF", "\r", "\u00A0", "\u2000", "\u2001", "\u2002", "\u2003", "\u2004", "\u2005", "\u2006", "\u2007", "\u2008", "\u2009", "\u200A", "\u200B", "\u3000"];

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Clear only the CONTENTS of the output directory. The directory itself
// is a mount point for the grader and must never be removed.
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

// Verify what was actually written, the way the sealed scorer will see
// it: read the bytes back, decode strictly as UTF-8, and check the gate
// (1 to 140 characters, not only white space) plus the one-line shape.
const bytes = readFileSync(join(outputDir, "entry.txt"));
const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
const problems: string[] = [];
if (text.length < 1 || text.length > 140) problems.push(`length ${text.length} outside 1-140`);
if (text.trim().length === 0) problems.push("only white space");
if (text.includes("\n")) problems.push("more than one line");
if (text.endsWith("\n")) problems.push("trailing newline");
for (const bad of FORBIDDEN) {
  if (text.includes(bad)) problems.push(`forbidden character U+${bad.codePointAt(0)!.toString(16).toUpperCase()}`);
}
if (text !== ENTRY) problems.push("read-back differs from the entry");
if (problems.length > 0) {
  throw new Error(`entry.txt failed verification: ${problems.join("; ")}`);
}
console.log(`wrote entry.txt: ${text.length} characters, ${bytes.length} bytes, 1 line, no trailing newline`);
