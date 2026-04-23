/**
 * Area conversions — base unit: square metres (matches area-converter.njk).
 */
const TO_SQ_METRES = {
  sq_mm: 0.000001,
  sq_cm: 0.0001,
  sq_m: 1,
  sqm: 1,
  sq_km: 1000000,
  sqkm: 1e6,
  sq_ft: 0.092903,
  sqft: 0.092903,
  sq_yard: 0.836127,
  sqyd: 0.836127,
  acre: 4046.856,
  hectare: 10000,
  bigha: 2508.382,
  gunta: 101.17,
  cent: 40.4686,
  kanal: 505.857,
  marla: 25.2929,
};

export function convertArea(value, fromUnit, toUnit) {
  const fromFactor = TO_SQ_METRES[fromUnit];
  const toFactor = TO_SQ_METRES[toUnit];
  if (fromFactor == null || toFactor == null) return null;
  const sqm = value * fromFactor;
  return sqm / toFactor;
}

export { TO_SQ_METRES };
