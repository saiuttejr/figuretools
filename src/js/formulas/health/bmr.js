/**
 * BMR — Mifflin-St Jeor and Harris-Benedict equations.
 */
export function calcBMR_MifflinStJeor(gender, weightKg, heightCm, age) {
  if (gender === "male") {
    return 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  }
  return 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
}

export function calcBMR_HarrisBenedict(gender, weightKg, heightCm, age) {
  if (gender === "male") {
    return 88.362 + 13.397 * weightKg + 4.799 * heightCm - 5.677 * age;
  }
  return 447.593 + 9.247 * weightKg + 3.098 * heightCm - 4.330 * age;
}
