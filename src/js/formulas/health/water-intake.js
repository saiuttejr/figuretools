/**
 * Water Intake Calculator.
 * Base = weight × 0.035 litres, adjusted by activity and climate factors.
 */
export function calcWaterIntake(weightKg, activityFactor, climateFactor) {
  const base = weightKg * 0.035;
  const adjusted = base * activityFactor * climateFactor;
  const glasses = Math.ceil(adjusted / 0.25);
  return { litres: adjusted, glasses };
}
