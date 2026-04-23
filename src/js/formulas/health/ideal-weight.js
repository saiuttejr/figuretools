/**
 * Ideal Weight — Devine, Robinson, Miller, Hamwi formulas.
 * All use inches over 60 (5 feet).
 */
export function calcIdealWeight(gender, heightCm) {
  const inches = heightCm / 2.54;
  const over60 = inches - 60;

  let devine, robinson, miller, hamwi;

  if (gender === "male") {
    devine = 50 + 2.3 * over60;
    robinson = 52 + 1.9 * over60;
    miller = 56.2 + 1.41 * over60;
    hamwi = 48 + 2.7 * over60;
  } else {
    devine = 45.5 + 2.3 * over60;
    robinson = 49 + 1.7 * over60;
    miller = 53.1 + 1.36 * over60;
    hamwi = 45.4 + 2.2 * over60;
  }

  const avg = (devine + robinson + miller + hamwi) / 4;
  return { devine, robinson, miller, hamwi, average: avg };
}
