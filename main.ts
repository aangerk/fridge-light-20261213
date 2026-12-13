// Your Fridge Light Saw Everything at 3 A.M.
// Deterministic entry program: writes one line (<=160 chars) spoken by the
// fridge light at 3 a.m. naming the leftover, the excuse, and who gets
// blamed at breakfast, ending on a turn. Node stdlib only, no network,
// no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "3 a.m. and I'm lit on Dad's cold lasagna — \"just checking the expiry,\" you mumble. At breakfast Grandma takes the fall; I never blink.";

// Self-check against the sealed gate (1-160 chars, not only whitespace),
// plus the judge essentials: fridge-light voice at 3 a.m., the concrete
// leftover, the mumbled excuse, the breakfast blame, and the closing turn.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length out of gate: ${ENTRY.length}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
for (const needle of [
  "3 a.m.",
  "I'm lit",
  "cold lasagna",
  "checking the expiry",
  "Grandma",
  "never blink",
]) {
  if (!ENTRY.includes(needle)) {
    throw new Error(`entry missing required element: ${needle}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
