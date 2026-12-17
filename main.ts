import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Midnight Pantry Rescue Recipe Cards — make.fun bounty entry.
// Writes the entry text to entry.txt in the output directory.
const ENTRY_TEXT = `Midnight Pantry Rescue Cards
Card 1 — Sad Rice: leftover rice + frozen peas + soy sauce + a fried egg. 6 minutes, tastes like intent.
Card 2 — Bean Situation: canned beans + garlic + olive oil + chili flakes on toast. Protein, dignity, crunch.
Card 3 — Pasta of Regret: pasta + butter + parmesan + black pepper. Cacio e pepe's tired cousin.
Card 4 — Tuna Melt Emergency: tuna + mayo + pickles on any bread, grilled until the cheese surrenders.
Rule of the pantry: salt, acid, heat, crunch — add two and it's dinner.`;

const OUTPUT_FILE = "entry.txt";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), ENTRY_TEXT + "\n", "utf8");
