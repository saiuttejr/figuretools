/**
 * Weight/mass conversions — base unit: kilograms (matches weight-converter.njk).
 */
const TO_KG = {
  mg: 0.000001,
  g: 0.001,
  kg: 1,
  tonne: 1000,
  ton: 1000,
  oz: 0.0283495,
  lb: 0.453592,
  tola: 0.0116638,
  masha: 0.00097198,
  ratti: 0.000121498,
  quintal: 100,
};

export function convertWeight(value, fromUnit, toUnit) {
  const fromFactor = TO_KG[fromUnit];
  const toFactor = TO_KG[toUnit];
  if (fromFactor == null || toFactor == null) return null;
  const kg = value * fromFactor;
  return kg / toFactor;
}

export { TO_KG };
