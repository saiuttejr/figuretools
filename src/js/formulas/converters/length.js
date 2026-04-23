/**
 * Length/distance conversions — base unit: metres.
 * Matches factors from length-converter.njk exactly.
 */
const TO_METRES = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  inch: 0.0254,
  foot: 0.3048,
  ft: 0.3048,
  yard: 0.9144,
  yd: 0.9144,
  mile: 1609.344,
  mi: 1609.344,
  gaj: 0.9144,
  hath: 0.4572,
  angul: 0.01905,
};

export function convertLength(value, fromUnit, toUnit) {
  const fromFactor = TO_METRES[fromUnit];
  const toFactor = TO_METRES[toUnit];
  if (fromFactor == null || toFactor == null) return null;
  const metres = value * fromFactor;
  return metres / toFactor;
}

export { TO_METRES };
