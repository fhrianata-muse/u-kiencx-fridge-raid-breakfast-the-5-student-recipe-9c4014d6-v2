// run227 — u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6
// "Fridge Raid Breakfast: The $5 Student Recipe Contest"
// One complete 10-minute, high-protein student breakfast recipe:
// catchy name, ingredients with amounts, numbered steps, protein per
// serving. The program keeps the recipe as a literal and writes it to
// /output/entry.txt. It reads nothing from the network or disk.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Golden Fridge-Raid Scramble — the 10-minute breakfast your sleepy self can actually cook.\n" +
  "\n" +
  "Serves 1. About 26g protein. Costs under $1.\n" +
  "\n" +
  "You need: 2 eggs, 1 slice bread, 100g plain yogurt, 40g oats, 100g frozen mixed veg, 1 tsp oil, salt, pepper, chilli flakes.\n" +
  "\n" +
  "1. Heat the oil in a pan on medium. Tip in the frozen veg and fry 2 minutes until hot and dry.\n" +
  "2. Beat the eggs with a pinch of salt and pepper. Pour over the veg and stir gently until just set, about 2 minutes.\n" +
  "3. While the eggs cook, toast the bread and stir the oats into the yogurt with a pinch of salt.\n" +
  "4. Spoon the eggs onto the toast. Dollop the oat yogurt beside them and scatter chilli flakes on top.\n" +
  "5. Eat straight away, while the toast is still crisp and the eggs are soft.\n" +
  "\n" +
  "Why it works: the veg brings colour and crunch, the eggs bring the protein, and the oat yogurt eats like a creamy side instead of a sad diet bowl. One pan, one plate, no washing-up mountain before class.";

// The competition gate: UTF-8 text of 1 to 1000 characters, not only
// whitespace. The recipe is checked before it is written, so a bad edit
// fails loudly here instead of at the grader.
// Protein (honest rough estimate, stated in the recipe itself):
// 2 eggs ~12g + 100g plain yogurt ~5g + 40g oats ~5g
// + 1 slice bread ~4g = ~26g per serving. Total cook time ~8 minutes:
// 2 min veg + 2 min eggs + toast in parallel, inside the 10-minute cap.
function gateFailures(text: string): string[] {
  const failures: string[] = [];
  if (text.length < 1 || text.length > 1000) {
    failures.push(`length ${text.length} outside 1-1000`);
  }
  if (!text.trim()) failures.push("must not be only whitespace");
  if (text.trim() !== text) {
    failures.push("must not start or end with whitespace");
  }
  return failures;
}

const failures = gateFailures(RECIPE);
if (failures.length > 0) {
  for (const failure of failures) console.error(`gate failed: ${failure}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`entry.txt written (${RECIPE.length} chars)`);
