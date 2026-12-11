// Baccarat Rouge 540: Write the Home Recipe — make.fun entry.
//
// The grader runs this program (Node 22, standard library only, no
// network) and reads the single text it writes to /output/entry.txt.
// When run outside the grader container, MAKEFUN_OUTPUT_DIR stands in
// for /output, e.g.:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Gate (kit RULES.txt): entry.txt must be UTF-8 text of 1-1000
// characters and not only whitespace. The program checks its own
// output against that gate and fails loudly instead of handing in
// a bad entry.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The recipe is kept as named parts so the blend order (header,
// materials, concentrate, maceration, wear) is explicit in code.
const PARTS = {
  header: 'Home BR540 — inspired-by EDP, 10 mL at 20%.',
  materials:
    "Materials (DIY perfumery supplier: Perfumer's Apprentice): saffron absolute, jasmine absolute, amberwood (Cedramber), ambergris accord (ambrettolide), ambroxan, fir balsam, cedarwood Virginia, oakmoss absolute, ethyl maltol (sugar-cane sweetness), perfumer's alcohol, 10 mL dark-glass spray bottle. Buy ambroxan, saffron and oakmoss as 10% dilutions.",
  concentrate:
    'Concentrate first, base to top (38 drops ≈ 1.9 mL): fir balsam 4, cedarwood 5, oakmoss 10% 2, ethyl maltol 10% 6, ambroxan 10% 6, amberwood 6, ambergris accord 3, jasmine 4, saffron 10% 2. Swirl, rest 10 min, add 8 mL perfumer\'s alcohol, cap and shake.',
  maceration:
    'Macerate 4–6 weeks in a cool dark cupboard, shaking weekly; wearable at 2 weeks, best at 6, when the alcohol edge softens and the saffron-amberwood glow comes forward.',
  wear: "Wear: 2 sprays on pulse points, don't rub; 1 in heat. Store upright away from light and heat; use within 12 months. Patch-test first: oakmoss can sensitise, keep it at 2 drops.",
};

function buildRecipe(parts: typeof PARTS): string {
  return [parts.header, parts.materials, parts.concentrate, parts.maceration, parts.wear].join('\n\n');
}

function checkGate(text: string): number {
  const chars = [...text].length;
  const bytes = new TextEncoder().encode(text).length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry is ${chars} chars, but the gate needs 1-1000`);
  }
  if (!/\S/.test(text)) {
    throw new Error('entry is only whitespace');
  }
  if (bytes === 0) throw new Error('entry is empty');
  return chars;
}

const RECIPE = buildRecipe(PARTS);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const charCount = checkGate(RECIPE);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), RECIPE, 'utf8');
console.log(`wrote entry.txt (${charCount} chars)`);
