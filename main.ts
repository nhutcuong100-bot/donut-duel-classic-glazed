import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "Classic Glazed Ring Donuts — yeasted, fried.",
  "Dough: 250 g bread flour, 7 g instant yeast, 40 g sugar, 5 g salt, 120 ml warm milk (40°C), 1 egg, 30 g soft butter.",
  "Glaze: 120 g icing sugar, 2 tbsp milk, 1/2 tsp vanilla.",
  "1. Whisk flour, yeast, sugar, salt. Add milk and egg; knead 8 min.",
  "2. Work in butter; knead 5 min more until smooth and elastic.",
  "3. Cover; rise 60 min in a warm spot until doubled.",
  "4. Roll 1 cm thick; cut 8 cm rings with a 3 cm hole. Rest 20 min.",
  "5. Fry in oil at 175°C, 60–75 seconds a side, until deep golden.",
  "6. Drain 2 min on paper. Whisk glaze; dip the tops while warm.",
  "7. Set 10 min. Makes 8 donuts.",
];

const out = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const text = lines.join("\n");
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} outside the 1-1000 char gate`);
}
writeFileSync(join(out, "entry.txt"), text, "utf8");
