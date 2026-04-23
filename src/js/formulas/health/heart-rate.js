/**
 * Heart Rate Zone Calculator — Karvonen Method.
 * Target HR = ((MaxHR − RestingHR) × %Intensity) + RestingHR
 */
export function calcMaxHR(age) {
  return 220 - age;
}

export function calcHeartRateZone(maxHR, restingHR, lowPct, highPct) {
  const low = Math.round(((maxHR - restingHR) * lowPct) + restingHR);
  const high = Math.round(((maxHR - restingHR) * highPct) + restingHR);
  return { low, high };
}

export const ZONES = [
  { name: "Zone 1 – Warm Up", low: 0.50, high: 0.60 },
  { name: "Zone 2 – Fat Burn", low: 0.60, high: 0.70 },
  { name: "Zone 3 – Aerobic", low: 0.70, high: 0.80 },
  { name: "Zone 4 – Anaerobic", low: 0.80, high: 0.90 },
  { name: "Zone 5 – Max Effort", low: 0.90, high: 1.00 },
];
