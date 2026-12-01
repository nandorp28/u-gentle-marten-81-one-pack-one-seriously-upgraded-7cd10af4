// One Pack, One Seriously Upgraded Bowl — make.fun entry (program/v1, Node 22).
// Writes the recipe to <output dir>/entry.txt, where the output dir comes
// from MAKEFUN_OUTPUT_DIR and defaults to /output. Deterministic and
// self-contained: no network, no files read, no arguments.
// Gate self-check: the entry must be 1-1000 UTF-8 characters and not only
// whitespace, or the program fails instead of writing an invalid file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES = [
  "One pack (80g) chicken instant noodles, seasoning sachet kept.",
  "Broth boost: 1 tbsp peanut butter, 1 tsp black vinegar, 1 tsp chilli crisp, 1 tsp soy sauce.",
  "Protein: 100g minced pork, fried 4 min on medium-high till browned.",
  "Vegetables: 2 spring onions, sliced; 1/4 cucumber, ribboned.",
  "Egg: 1 egg, boiled 6 1/2 min, peeled, halved.",
  "Toppings: 1 tsp sesame seeds.",
  "Cook: boil 500ml water, noodles 3 min on medium. Drain, keep 4 tbsp water. Whisk peanut butter, vinegar, chilli crisp, soy and sachet into the water, toss noodles 1 min till glossy. Top with pork, egg, spring onion, cucumber, sesame.",
  "Variations: swap pork for 100g firm tofu, fried the same way; swap peanut butter for 1 tbsp tahini plus lime juice.",
  "Tips: cook noodles 30 seconds short - they finish in the sauce; keep back the 4 tbsp water or the sauce seizes; eat at once - in 5 minutes the noodles drink the sauce and go soft. My brother, who calls instant noodles a crime, asked for the recipe before his bowl was empty.",
];

const ENTRY = LINES.join("\n");

const count = [...ENTRY].length;
if (count < 1 || count > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${count} characters (need 1-1000)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
// Verify the write round-trips byte for byte, so a truncated or partial
// write can never silently pass as a valid entry.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error(`entry.txt round-trip mismatch at ${outPath}`);
}
console.log(`wrote ${count} characters to ${outPath}`);
