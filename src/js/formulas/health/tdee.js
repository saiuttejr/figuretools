/**
 * TDEE = BMR × Activity Factor
 */
export function calcTDEE(bmr, activityFactor) {
  return bmr * activityFactor;
}

export const ACTIVITY_FACTORS = {
  sedentary: 1.2,
  lightlyActive: 1.375,
  moderatelyActive: 1.55,
  veryActive: 1.725,
  extraActive: 1.9,
};
