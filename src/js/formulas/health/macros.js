/**
 * Macro Calculator — protein, carbs, fat split.
 * Protein = 4 cal/g, Carbs = 4 cal/g, Fat = 9 cal/g
 */
export function calcMacros(calories, proteinPct, carbsPct, fatPct) {
  const proteinCal = calories * proteinPct / 100;
  const carbsCal = calories * carbsPct / 100;
  const fatCal = calories * fatPct / 100;

  return {
    proteinG: proteinCal / 4,
    carbsG: carbsCal / 4,
    fatG: fatCal / 9,
    proteinCal,
    carbsCal,
    fatCal,
  };
}
