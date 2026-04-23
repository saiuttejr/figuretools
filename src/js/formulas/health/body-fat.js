/**
 * Body Fat % — US Navy Method.
 * Male: 86.010 × log10(waist - neck) - 70.041 × log10(height) + 36.76
 * Female: 163.205 × log10(waist + hip - neck) - 97.684 × log10(height) - 78.387
 */
export function calcBodyFat(gender, heightCm, neckCm, waistCm, hipCm = 0) {
  let bf;
  if (gender === "male") {
    bf = 86.010 * Math.log10(waistCm - neckCm) - 70.041 * Math.log10(heightCm) + 36.76;
  } else {
    bf = 163.205 * Math.log10(waistCm + hipCm - neckCm) - 97.684 * Math.log10(heightCm) - 78.387;
  }
  return Math.max(bf, 0);
}

export function getBodyFatCategory(bf, gender) {
  if (gender === "male") {
    if (bf <= 5) return "Essential Fat";
    if (bf <= 13) return "Athlete";
    if (bf <= 17) return "Fitness";
    if (bf <= 24) return "Average";
    return "Obese";
  } else {
    if (bf <= 13) return "Essential Fat";
    if (bf <= 20) return "Athlete";
    if (bf <= 24) return "Fitness";
    if (bf <= 31) return "Average";
    return "Obese";
  }
}
