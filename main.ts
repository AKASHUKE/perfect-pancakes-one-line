// One-Line Recipe for the Perfect Pancakes — make.fun entry.
// The whole recipe has to survive on a single line, so this file
// guards that promise before anything is written out.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Whisk 2 cups flour, 1 tbsp baking powder, 1 tsp soda, sugar, salt; fold in 1.5 cups buttermilk + 2 eggs until lumpy, rest 10 min, butter a 375F griddle, flip when bubbles pop — lumps are lift.";
const CHAR_LIMIT = 200;

function checkRecipe(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("recipe is empty");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("recipe must stay on one line");
  }
  if (text !== text.trim()) {
    throw new Error("recipe must not carry leading or trailing space");
  }
  if (text.length > CHAR_LIMIT) {
    throw new Error(`recipe is ${text.length} chars, limit is ${CHAR_LIMIT}`);
  }
}

checkRecipe(RECIPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");

console.log(RECIPE);
console.log(`${RECIPE.length}/${CHAR_LIMIT} characters`);
