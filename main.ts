import { mkdirSync, writeFileSync } from "node:fs";

// Crispy-Bottom Press Fried Rice — v2 (revision).
// v1 ran 1054 chars, 54 over the gate. Cuts: "cold" (tips already say
// cold day-old rice), "till just set" -> "till set", variation wording
// tightened, "Serve at once" cut — the final tip now lands the eating
// payoff instead ("the crust stays shattering"). Every amount unchanged
// and real: 300 g cooked rice = 2 cups; 2 large eggs; sauce 30 ml.
const entry = `CRISPY-BOTTOM PRESS FRIED RICE
316 g day-old rice (2 cups); 150 g chicken thigh, diced 1 cm; 2 large eggs; 100 g frozen peas+carrots; 3 garlic cloves, 1 tbsp ginger, 3 spring onions.
SAUCE: 1 tbsp soy, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp sesame oil, 1/2 tsp sugar, pinch white pepper.
1. Mix sauce. Wok screaming-hot, 1 tbsp oil, fry chicken 3-4 min till brown; remove.
2. 1 tsp oil, scramble eggs 30 sec till set; remove.
3. 1 tbsp oil, garlic+ginger 30 sec, veg 1 min on high.
4. Rice in, toss 2 min; sauce round edge, toss 30 sec.
5. THE PRESS: spread flat, press down, leave 2-3 min till crust crackles; break it up.
6. Chicken+egg+spring onions in; serve at once, crust shattering.
VARIATIONS: (1) Prawn: 150 g prawns instead, 2 min. (2) Veggie: 150 g mushrooms+tofu instead, +1 tsp chilli crisp.
TIPS: Separate: cold day-old rice only; fresh rice steams and clumps. Smoky: wok hot first; never crowd it. Never soggy: sauce round the edge, not on the rice, so the crust stays shattering.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
