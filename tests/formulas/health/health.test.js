/**
 * Health formula tests — BMI, BMR, TDEE, Body Fat, Ideal Weight,
 * Heart Rate Zones, Macros, Protein, Water Intake.
 */
import { describe, it, expect } from "vitest";
import { calcBMI, getIndianCategory, getWHOCategory, healthyWeightRange } from "../../../src/js/formulas/health/bmi.js";
import { calcBMR_MifflinStJeor, calcBMR_HarrisBenedict } from "../../../src/js/formulas/health/bmr.js";
import { calcTDEE, ACTIVITY_FACTORS } from "../../../src/js/formulas/health/tdee.js";
import { calcBodyFat, getBodyFatCategory } from "../../../src/js/formulas/health/body-fat.js";
import { calcIdealWeight } from "../../../src/js/formulas/health/ideal-weight.js";
import { calcMaxHR, calcHeartRateZone } from "../../../src/js/formulas/health/heart-rate.js";
import { calcMacros } from "../../../src/js/formulas/health/macros.js";
import { calcProteinIntake } from "../../../src/js/formulas/health/protein.js";
import { calcWaterIntake } from "../../../src/js/formulas/health/water-intake.js";

// ──────────────────────────────────────────
// BMI
// ──────────────────────────────────────────
describe("BMI Calculator", () => {
  it("calculates BMI correctly (70 kg, 170 cm)", () => {
    const bmi = calcBMI(70, 170);
    expect(bmi).toBeCloseTo(24.22, 1);
  });

  it("Indian scale: BMI 24 is Overweight", () => {
    expect(getIndianCategory(24)).toBe("Overweight");
  });

  it("WHO scale: BMI 24 is Normal", () => {
    expect(getWHOCategory(24)).toBe("Normal");
  });

  it("boundary: BMI 18.5 is Normal (Indian)", () => {
    expect(getIndianCategory(18.5)).toBe("Normal");
  });

  it("boundary: BMI 18.49 is Underweight", () => {
    expect(getIndianCategory(18.49)).toBe("Underweight");
  });

  it("boundary: BMI 23 is Overweight (Indian)", () => {
    expect(getIndianCategory(23)).toBe("Overweight");
  });

  it("boundary: BMI 25 is Obese (Indian), Overweight (WHO)", () => {
    expect(getIndianCategory(25)).toBe("Obese");
    expect(getWHOCategory(25)).toBe("Overweight");
  });

  it("boundary: BMI 30 is Obese (WHO)", () => {
    expect(getWHOCategory(30)).toBe("Obese");
  });

  it("healthy weight range for 170 cm", () => {
    const range = healthyWeightRange(170);
    expect(range.min).toBe(Math.round(18.5 * 1.7 * 1.7));
    expect(range.max).toBe(Math.round(22.9 * 1.7 * 1.7));
  });

  it("zero height returns Infinity or NaN (division by zero guard)", () => {
    const bmi = calcBMI(70, 0);
    expect(bmi === Infinity || Number.isNaN(bmi)).toBe(true);
  });
});

// ──────────────────────────────────────────
// BMR
// ──────────────────────────────────────────
describe("BMR Calculator", () => {
  it("Mifflin-St Jeor male (70 kg, 175 cm, 25 years)", () => {
    // 10×70 + 6.25×175 - 5×25 + 5 = 700 + 1093.75 - 125 + 5 = 1673.75
    expect(calcBMR_MifflinStJeor("male", 70, 175, 25)).toBeCloseTo(1673.75, 1);
  });

  it("Mifflin-St Jeor female (60 kg, 165 cm, 30 years)", () => {
    // 10×60 + 6.25×165 - 5×30 - 161 = 600 + 1031.25 - 150 - 161 = 1320.25
    expect(calcBMR_MifflinStJeor("female", 60, 165, 30)).toBeCloseTo(1320.25, 1);
  });

  it("Harris-Benedict male (70 kg, 175 cm, 25 years)", () => {
    // 88.362 + 13.397×70 + 4.799×175 - 5.677×25
    const expected = 88.362 + 937.79 + 839.825 - 141.925;
    expect(calcBMR_HarrisBenedict("male", 70, 175, 25)).toBeCloseTo(expected, 1);
  });

  it("Harris-Benedict female (60 kg, 165 cm, 30 years)", () => {
    const expected = 447.593 + 9.247 * 60 + 3.098 * 165 - 4.330 * 30;
    expect(calcBMR_HarrisBenedict("female", 60, 165, 30)).toBeCloseTo(expected, 1);
  });

  it("male BMR > female BMR for same stats", () => {
    expect(calcBMR_MifflinStJeor("male", 70, 170, 30))
      .toBeGreaterThan(calcBMR_MifflinStJeor("female", 70, 170, 30));
  });
});

// ──────────────────────────────────────────
// TDEE
// ──────────────────────────────────────────
describe("TDEE Calculator", () => {
  it("TDEE = BMR × activity factor", () => {
    expect(calcTDEE(1500, 1.55)).toBe(2325);
  });

  it("sedentary TDEE < active TDEE", () => {
    expect(calcTDEE(1500, ACTIVITY_FACTORS.sedentary))
      .toBeLessThan(calcTDEE(1500, ACTIVITY_FACTORS.veryActive));
  });
});

// ──────────────────────────────────────────
// Body Fat (US Navy Method)
// ──────────────────────────────────────────
describe("Body Fat Calculator", () => {
  it("male body fat calculation", () => {
    // 86.010 × log10(85-38) - 70.041 × log10(178) + 36.76 ≈ 22.93
    const bf = calcBodyFat("male", 178, 38, 85);
    expect(bf).toBeCloseTo(22.93, 0);
  });

  it("female body fat calculation (includes hip)", () => {
    // 163.205 × log10(75+95-33) - 97.684 × log10(165) - 78.387 ≈ 53.69
    const bf = calcBodyFat("female", 165, 33, 75, 95);
    expect(bf).toBeCloseTo(53.69, 0);
  });

  it("never returns negative", () => {
    expect(calcBodyFat("male", 200, 50, 51)).toBeGreaterThanOrEqual(0);
  });

  it("male categories", () => {
    expect(getBodyFatCategory(4, "male")).toBe("Essential Fat");
    expect(getBodyFatCategory(10, "male")).toBe("Athlete");
    expect(getBodyFatCategory(15, "male")).toBe("Fitness");
    expect(getBodyFatCategory(20, "male")).toBe("Average");
    expect(getBodyFatCategory(30, "male")).toBe("Obese");
  });

  it("female categories", () => {
    expect(getBodyFatCategory(12, "female")).toBe("Essential Fat");
    expect(getBodyFatCategory(18, "female")).toBe("Athlete");
    expect(getBodyFatCategory(22, "female")).toBe("Fitness");
    expect(getBodyFatCategory(28, "female")).toBe("Average");
    expect(getBodyFatCategory(35, "female")).toBe("Obese");
  });
});

// ──────────────────────────────────────────
// Ideal Weight
// ──────────────────────────────────────────
describe("Ideal Weight Calculator", () => {
  it("male 170 cm — Devine formula", () => {
    const inches = 170 / 2.54;
    const over60 = inches - 60;
    const r = calcIdealWeight("male", 170);
    expect(r.devine).toBeCloseTo(50 + 2.3 * over60, 1);
  });

  it("female 160 cm — all four formulas differ", () => {
    const r = calcIdealWeight("female", 160);
    expect(r.devine).not.toBe(r.robinson);
    expect(r.miller).not.toBe(r.hamwi);
  });

  it("average is mean of four", () => {
    const r = calcIdealWeight("male", 175);
    expect(r.average).toBeCloseTo((r.devine + r.robinson + r.miller + r.hamwi) / 4, 2);
  });
});

// ──────────────────────────────────────────
// Heart Rate Zones
// ──────────────────────────────────────────
describe("Heart Rate Zone Calculator", () => {
  it("maxHR = 220 - age", () => {
    expect(calcMaxHR(30)).toBe(190);
    expect(calcMaxHR(50)).toBe(170);
  });

  it("Karvonen zone calculation (age 30, resting 65)", () => {
    const maxHR = 190;
    const zone = calcHeartRateZone(maxHR, 65, 0.50, 0.60);
    // low = ((190-65)*0.50) + 65 = 127.5 → 128
    // high = ((190-65)*0.60) + 65 = 140
    expect(zone.low).toBe(128);
    expect(zone.high).toBe(140);
  });

  it("zone 5 high equals maxHR", () => {
    const zone = calcHeartRateZone(190, 65, 0.90, 1.00);
    expect(zone.high).toBe(190);
  });
});

// ──────────────────────────────────────────
// Macros
// ──────────────────────────────────────────
describe("Macro Calculator", () => {
  it("balanced split (30/40/30) at 2000 kcal", () => {
    const r = calcMacros(2000, 30, 40, 30);
    expect(r.proteinG).toBe(150); // 600/4
    expect(r.carbsG).toBe(200);   // 800/4
    expect(r.fatG).toBeCloseTo(66.67, 1); // 600/9
  });

  it("keto split (20/5/75) at 2000 kcal", () => {
    const r = calcMacros(2000, 20, 5, 75);
    expect(r.proteinG).toBe(100);
    expect(r.carbsG).toBe(25);
    expect(r.fatG).toBeCloseTo(166.67, 1);
  });

  it("calories sum correctly", () => {
    const r = calcMacros(2000, 30, 40, 30);
    expect(r.proteinCal + r.carbsCal + r.fatCal).toBe(2000);
  });
});

// ──────────────────────────────────────────
// Protein Intake
// ──────────────────────────────────────────
describe("Protein Intake Calculator", () => {
  it("sedentary + maintain: 0.8 g/kg", () => {
    const r = calcProteinIntake(70, "sedentary", "maintain");
    expect(r.protein).toBe(56);
    expect(r.multiplier).toBe(0.8);
  });

  it("athlete + build muscle: 2.2 g/kg", () => {
    const r = calcProteinIntake(80, "athlete", "build");
    expect(r.protein).toBe(176);
    expect(r.multiplier).toBe(2.2);
  });

  it("per-meal is total / 4", () => {
    const r = calcProteinIntake(70, "moderate", "maintain");
    expect(r.perMeal).toBe(r.protein / 4);
  });

  it("calories = protein × 4", () => {
    const r = calcProteinIntake(70, "active", "lose");
    expect(r.calories).toBe(r.protein * 4);
  });
});

// ──────────────────────────────────────────
// Water Intake
// ──────────────────────────────────────────
describe("Water Intake Calculator", () => {
  it("70 kg, moderate activity, temperate climate", () => {
    const r = calcWaterIntake(70, 1.15, 1);
    expect(r.litres).toBeCloseTo(70 * 0.035 * 1.15, 2);
    expect(r.glasses).toBe(Math.ceil(r.litres / 0.25));
  });

  it("hot & humid increases water need", () => {
    const base = calcWaterIntake(70, 1, 1);
    const hot = calcWaterIntake(70, 1, 1.2);
    expect(hot.litres).toBeGreaterThan(base.litres);
  });

  it("very active + hot = highest water need", () => {
    const r = calcWaterIntake(80, 1.45, 1.25);
    expect(r.litres).toBeGreaterThan(5);
  });
});
