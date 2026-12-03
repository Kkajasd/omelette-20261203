// One Pan, One Perfect Omelette
// Entry program (program/v1): writes one complete omelette recipe as plain
// text to /output/entry.txt. Gate: UTF-8 text, 1-1000 characters.
// Judge: a house AI reads recipes pairwise and picks the one that sounds
// most delicious, reads clearest for a beginner, and brings the most
// inventive variations. Winner takes all ($2).
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY = `THE PERFECT OMELETTE - ONE PAN, SERVES 1

You need: 3 eggs, 1 tbsp cold water, 1/4 tsp salt, pepper, 1 tbsp butter, 30 g grated Gruyere, 2 tbsp chives, 1 small tomato, diced.

1. Whisk eggs, water, salt and pepper for 20 seconds, until combined.
2. Melt butter in a 20 cm non-stick pan on medium heat until foaming, about 1 minute; swirl to coat.
3. Pour in eggs. Stir slowly for 30 seconds, then stop and let it set for 20 seconds.
4. Scatter cheese, chives and tomato over one half. Cook 30 seconds more on low until the top is just glossy, then fold, slide onto a warm plate and rest 30 seconds.

Variations: Smoky Spanish - manchego for Gruyere, 2 tbsp diced chorizo, a pinch of smoked paprika. Green garden - baby spinach and 1 tbsp goat cheese, with lemon zest.

Tips: Cold water, not milk, steams eggs fluffy. Take the pan off the heat while the top is still glossy - carry-over heat finishes it without turning rubbery. Never brown the butter; golden butter makes a golden omelette.`;

if (ENTRY.length < 1 || ENTRY.length > 1000 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-1000 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
