import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const title = "One-Line Recipe for the Perfect Pancakes";
const limit = 200;
const expectedChars = 192;
const expectedWords = 38;
const craftNote = "Ratio first (2 cups flour to 1.5 cups buttermilk), soda meets buttermilk acid, 10-minute rest, 375F griddle, bubble-pop flip signal, and 'lumps are lift' as the one trick to remember.";

// One-Line Recipe for the Perfect Pancakes — one line, limit 200 characters.
// Ratio first (2 cups flour to 1.5 cups buttermilk), soda meets buttermilk acid, 10-minute rest, 375F griddle, bubble-pop flip signal, and 'lumps are lift' as the one trick to remember.
const line = "Whisk 2 cups flour, 1 tbsp baking powder, 1 tsp soda, sugar, salt; fold in 1.5 cups buttermilk + 2 eggs until lumpy, rest 10 min, butter a 375F griddle, flip when bubbles pop — lumps are lift.";
if (line.length > limit) throw new Error(title + " line too long: " + line.length + "/" + limit);
if (line.length !== expectedChars) throw new Error("expected exactly " + expectedChars + " chars, got " + line.length);
if (line.split(" ").length !== expectedWords || !line.includes("lumps are lift") || craftNote.length === 0) throw new Error("word count or closing beat drifted");
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars)`);
