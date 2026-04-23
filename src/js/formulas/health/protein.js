/**
 * Protein Intake Calculator.
 * Daily protein = weight × multiplier based on activity + goal.
 */
const MULTIPLIERS = {
  sedentary:  { maintain: 0.8, lose: 1.0, build: 1.2 },
  light:      { maintain: 1.0, lose: 1.4, build: 1.6 },
  moderate:   { maintain: 1.2, lose: 1.6, build: 1.8 },
  active:     { maintain: 1.4, lose: 1.8, build: 2.0 },
  athlete:    { maintain: 1.6, lose: 2.0, build: 2.2 },
};

export function calcProteinIntake(weightKg, activity, goal) {
  const multiplier = (MULTIPLIERS[activity] && MULTIPLIERS[activity][goal]) || 0.8;
  const protein = weightKg * multiplier;
  return {
    protein,
    perMeal: protein / 4,
    calories: protein * 4,
    multiplier,
  };
}
