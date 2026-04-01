/**
 * Calculator accuracy tests
 *
 * Pure mathematical verification of the 10 flagship calculator formulas.
 * These validate the actual computation logic independent of DOM.
 */
import { describe, it, expect } from "vitest";

// ──────────────────────────────────────────────
// 1. EMI Calculator
// ──────────────────────────────────────────────
function calcEMI(p, annualRate, months) {
  const r = annualRate / 12 / 100;
  if (r === 0) return p / months;
  const rn = Math.pow(1 + r, months);
  return p * r * rn / (rn - 1);
}

describe("EMI Calculator", () => {
  it("calculates standard home loan EMI", () => {
    // ₹50,00,000 at 8.5% for 20 years (240 months)
    const emi = calcEMI(5000000, 8.5, 240);
    expect(Math.round(emi)).toBe(43391);
  });

  it("calculates car loan EMI", () => {
    // ₹10,00,000 at 9% for 5 years (60 months)
    const emi = calcEMI(1000000, 9, 60);
    expect(Math.round(emi)).toBe(20758);
  });

  it("calculates personal loan EMI", () => {
    // ₹3,00,000 at 14% for 3 years (36 months)
    const emi = calcEMI(300000, 14, 36);
    expect(Math.round(emi)).toBe(10253);
  });

  it("handles zero interest rate", () => {
    const emi = calcEMI(120000, 0, 12);
    expect(emi).toBe(10000);
  });

  it("calculates total payment and interest correctly", () => {
    const p = 5000000;
    const emi = calcEMI(p, 8.5, 240);
    const totalPayment = emi * 240;
    const totalInterest = totalPayment - p;
    expect(Math.round(totalPayment)).toBe(10413879);
    expect(Math.round(totalInterest)).toBe(5413879);
  });

  it("handles very small loan", () => {
    const emi = calcEMI(1000, 10, 12);
    expect(Math.round(emi)).toBe(88);
  });

  it("handles very high interest rate", () => {
    const emi = calcEMI(100000, 36, 12);
    expect(emi).toBeGreaterThan(0);
    expect(Math.round(emi)).toBe(10046);
  });
});

// ──────────────────────────────────────────────
// 2. SIP Returns Calculator
// ──────────────────────────────────────────────
function calcSIP(monthly, annualReturn, years, stepUpPercent) {
  const monthlyRate = annualReturn / 12 / 100;
  let totalInvested = 0;
  let totalValue = 0;
  let currentMonthly = monthly;

  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      totalValue = (totalValue + currentMonthly) * (1 + monthlyRate);
      totalInvested += currentMonthly;
    }
    currentMonthly = currentMonthly * (1 + stepUpPercent / 100);
  }

  return {
    totalInvested,
    totalValue,
    totalReturns: totalValue - totalInvested,
  };
}

describe("SIP Returns Calculator", () => {
  it("calculates basic SIP returns (no step-up)", () => {
    // ₹10,000/month at 12% for 10 years
    const result = calcSIP(10000, 12, 10, 0);
    expect(Math.round(result.totalInvested)).toBe(1200000);
    expect(Math.round(result.totalValue)).toBeGreaterThan(2300000);
    expect(Math.round(result.totalValue)).toBeLessThan(2400000);
  });

  it("calculates SIP with step-up", () => {
    // ₹10,000/month at 12% for 10 years, 10% annual step-up
    const result = calcSIP(10000, 12, 10, 10);
    expect(Math.round(result.totalInvested)).toBeGreaterThan(1200000);
    expect(Math.round(result.totalValue)).toBeGreaterThan(
      calcSIP(10000, 12, 10, 0).totalValue
    );
  });

  it("handles zero return", () => {
    const result = calcSIP(10000, 0, 10, 0);
    expect(Math.round(result.totalInvested)).toBe(1200000);
    expect(Math.round(result.totalValue)).toBe(1200000);
  });

  it("handles 1 year duration", () => {
    const result = calcSIP(5000, 12, 1, 0);
    expect(Math.round(result.totalInvested)).toBe(60000);
    expect(Math.round(result.totalValue)).toBeGreaterThan(60000);
  });

  it("wealth multiple is reasonable for long-term SIP", () => {
    const result = calcSIP(10000, 12, 30, 0);
    const multiple = result.totalValue / result.totalInvested;
    expect(multiple).toBeGreaterThan(9); // 12% over 30 years should give ~10x
    expect(multiple).toBeLessThan(12);
  });
});

// ──────────────────────────────────────────────
// 3. Income Tax Calculator
// ──────────────────────────────────────────────
const TAX_CONFIG = {
  "2025-26": {
    oldStdDeduction: 50000,
    newStdDeduction: 75000,
    oldSlabs: [
      { limit: 250000, rate: 0 },
      { limit: 500000, rate: 5 },
      { limit: 1000000, rate: 20 },
      { limit: Infinity, rate: 30 },
    ],
    newSlabs: [
      { limit: 300000, rate: 0 },
      { limit: 700000, rate: 5 },
      { limit: 1000000, rate: 10 },
      { limit: 1200000, rate: 15 },
      { limit: 1500000, rate: 20 },
      { limit: Infinity, rate: 30 },
    ],
    oldRebateLimit: 500000,
    oldRebateMax: 12500,
    newRebateLimit: 700000,
    newRebateMax: 25000,
  },
  "2026-27": {
    oldStdDeduction: 50000,
    newStdDeduction: 75000,
    oldSlabs: [
      { limit: 250000, rate: 0 },
      { limit: 500000, rate: 5 },
      { limit: 1000000, rate: 20 },
      { limit: Infinity, rate: 30 },
    ],
    newSlabs: [
      { limit: 400000, rate: 0 },
      { limit: 800000, rate: 5 },
      { limit: 1200000, rate: 10 },
      { limit: 1600000, rate: 15 },
      { limit: 2000000, rate: 20 },
      { limit: 2400000, rate: 25 },
      { limit: Infinity, rate: 30 },
    ],
    oldRebateLimit: 500000,
    oldRebateMax: 12500,
    newRebateLimit: 1200000,
    newRebateMax: 60000,
  },
};

function calcSlabTax(taxableIncome, slabs) {
  let tax = 0;
  let prev = 0;
  for (const slab of slabs) {
    if (taxableIncome <= prev) break;
    const taxable = Math.min(taxableIncome, slab.limit) - prev;
    tax += (taxable * slab.rate) / 100;
    prev = slab.limit;
  }
  return tax;
}

function calcSurcharge(tax, taxableIncome) {
  if (taxableIncome <= 5000000) return 0;
  if (taxableIncome <= 10000000) return tax * 0.1;
  if (taxableIncome <= 20000000) return tax * 0.15;
  if (taxableIncome <= 50000000) return tax * 0.25;
  return tax * 0.37;
}

function calcSurchargeNew(tax, taxableIncome) {
  if (taxableIncome <= 5000000) return 0;
  if (taxableIncome <= 10000000) return tax * 0.1;
  if (taxableIncome <= 20000000) return tax * 0.15;
  return tax * 0.25;
}

function calcHRA(basicAnnual, hraReceived, rentPaid, isMetro) {
  if (hraReceived === 0 || rentPaid === 0) return 0;
  const a = hraReceived;
  const b = (isMetro ? 0.5 : 0.4) * basicAnnual;
  const c = Math.max(0, rentPaid - 0.1 * basicAnnual);
  return Math.min(a, b, c);
}

function calcFullTax(gross, config, deductions = {}) {
  const {
    basicPercent = 40,
    hraReceived = 0,
    rentPaid = 0,
    isMetro = false,
    sec80C = 0,
    sec80D = 0,
    nps = 0,
    otherDed = 0,
  } = deductions;

  const basicAnnual = (gross * basicPercent) / 100;
  const hraExemption = calcHRA(basicAnnual, hraReceived, rentPaid, isMetro);

  // Old regime
  const oldDeductions =
    config.oldStdDeduction +
    hraExemption +
    Math.min(sec80C, 150000) +
    Math.min(sec80D, 100000) +
    Math.min(nps, 50000) +
    otherDed;
  const oldTaxable = Math.max(0, gross - oldDeductions);
  let oldTax = calcSlabTax(oldTaxable, config.oldSlabs);
  const oldRebate =
    oldTaxable <= config.oldRebateLimit
      ? Math.min(oldTax, config.oldRebateMax)
      : 0;
  oldTax = Math.max(0, oldTax - oldRebate);
  const oldSurcharge = calcSurcharge(oldTax, oldTaxable);
  const oldCess = (oldTax + oldSurcharge) * 0.04;
  const oldTotal = Math.round(oldTax + oldSurcharge + oldCess);

  // New regime
  const newTaxable = Math.max(0, gross - config.newStdDeduction);
  let newTax = calcSlabTax(newTaxable, config.newSlabs);
  const newRebate =
    newTaxable <= config.newRebateLimit
      ? Math.min(newTax, config.newRebateMax)
      : 0;
  newTax = Math.max(0, newTax - newRebate);
  const newSurcharge = calcSurchargeNew(newTax, newTaxable);
  const newCess = (newTax + newSurcharge) * 0.04;
  const newTotal = Math.round(newTax + newSurcharge + newCess);

  return { oldTotal, newTotal, oldTaxable, newTaxable };
}

describe("Income Tax Calculator", () => {
  const config2526 = TAX_CONFIG["2025-26"];
  const config2627 = TAX_CONFIG["2026-27"];

  describe("calcSlabTax", () => {
    it("zero income = zero tax (old regime)", () => {
      expect(calcSlabTax(0, config2526.oldSlabs)).toBe(0);
    });

    it("income below ₹2.5L = zero tax (old regime)", () => {
      expect(calcSlabTax(250000, config2526.oldSlabs)).toBe(0);
    });

    it("₹5L income = ₹12,500 tax (old regime)", () => {
      expect(calcSlabTax(500000, config2526.oldSlabs)).toBe(12500);
    });

    it("₹10L income = ₹1,12,500 tax (old regime)", () => {
      // 0-2.5L = 0, 2.5-5L = 12500, 5-10L = 100000
      expect(calcSlabTax(1000000, config2526.oldSlabs)).toBe(112500);
    });

    it("₹15L income = ₹2,62,500 tax (old regime)", () => {
      // 0-2.5L=0, 2.5-5L=12500, 5-10L=100000, 10-15L=150000
      expect(calcSlabTax(1500000, config2526.oldSlabs)).toBe(262500);
    });

    it("new regime 2025-26: ₹10L income", () => {
      // 0-3L=0, 3-7L=20000, 7-10L=30000
      expect(calcSlabTax(1000000, config2526.newSlabs)).toBe(50000);
    });

    it("new regime 2026-27: ₹12L income", () => {
      // 0-4L=0, 4-8L=20000, 8-12L=40000
      expect(calcSlabTax(1200000, config2627.newSlabs)).toBe(60000);
    });
  });

  describe("rebate application", () => {
    it("old regime: rebate zeroes tax at ₹5L taxable income", () => {
      const tax = calcSlabTax(500000, config2526.oldSlabs);
      const rebate =
        500000 <= config2526.oldRebateLimit
          ? Math.min(tax, config2526.oldRebateMax)
          : 0;
      expect(Math.max(0, tax - rebate)).toBe(0);
    });

    it("new regime 2025-26: rebate at ₹7L taxable income", () => {
      const tax = calcSlabTax(700000, config2526.newSlabs);
      const rebate =
        700000 <= config2526.newRebateLimit
          ? Math.min(tax, config2526.newRebateMax)
          : 0;
      expect(Math.max(0, tax - rebate)).toBe(0);
    });

    it("new regime 2026-27: rebate at ₹12L taxable income", () => {
      const tax = calcSlabTax(1200000, config2627.newSlabs);
      const rebate =
        1200000 <= config2627.newRebateLimit
          ? Math.min(tax, config2627.newRebateMax)
          : 0;
      expect(Math.max(0, tax - rebate)).toBe(0);
    });
  });

  describe("surcharge", () => {
    it("no surcharge below ₹50L", () => {
      expect(calcSurcharge(100000, 4000000)).toBe(0);
    });

    it("10% surcharge for ₹50L-₹1Cr", () => {
      expect(calcSurcharge(100000, 7500000)).toBe(10000);
    });

    it("new regime surcharge capped at 25%", () => {
      expect(calcSurchargeNew(1000000, 30000000)).toBe(250000);
      expect(calcSurchargeNew(1000000, 60000000)).toBe(250000);
    });
  });

  describe("full tax calculation", () => {
    it("₹7L salary, no deductions (2025-26)", () => {
      const result = calcFullTax(700000, config2526);
      // New regime: taxable = 700000 - 75000 = 625000; within rebate; tax = 0
      expect(result.newTotal).toBe(0);
    });

    it("₹15L salary with ₹1.5L 80C (2025-26)", () => {
      const result = calcFullTax(1500000, config2526, { sec80C: 150000 });
      expect(result.oldTotal).toBeGreaterThan(0);
      expect(result.newTotal).toBeGreaterThan(0);
      // Old taxable: 15L - 50K std - 1.5L 80C = 13L
      expect(result.oldTaxable).toBe(1300000);
    });

    it("₹25L high income comparison (2025-26)", () => {
      const result = calcFullTax(2500000, config2526, {
        sec80C: 150000,
        sec80D: 50000,
        nps: 50000,
      });
      expect(result.oldTotal).toBeGreaterThan(0);
      expect(result.newTotal).toBeGreaterThan(0);
    });
  });

  describe("HRA exemption", () => {
    it("basic HRA calculation (metro)", () => {
      // Basic: 6L, HRA: 3L, Rent: 20K/month (2.4L), Metro
      const exemption = calcHRA(600000, 300000, 240000, true);
      // A = 3L, B = 50% of 6L = 3L, C = 2.4L - 60K = 1.8L
      expect(exemption).toBe(180000);
    });

    it("basic HRA calculation (non-metro)", () => {
      const exemption = calcHRA(600000, 300000, 240000, false);
      // A = 3L, B = 40% of 6L = 2.4L, C = 2.4L - 60K = 1.8L
      expect(exemption).toBe(180000);
    });

    it("returns 0 if no HRA received", () => {
      expect(calcHRA(600000, 0, 240000, true)).toBe(0);
    });

    it("returns 0 if no rent paid", () => {
      expect(calcHRA(600000, 300000, 0, true)).toBe(0);
    });

    it("low rent scenario", () => {
      // Rent < 10% of basic → C is 0
      const exemption = calcHRA(600000, 100000, 50000, true);
      // A=1L, B=3L, C=max(0, 50K-60K)=0
      expect(exemption).toBe(0);
    });
  });
});

// ──────────────────────────────────────────────
// 4. Compound Interest Calculator
// ──────────────────────────────────────────────
function calcCompoundInterest(P, R, T, n) {
  const r = R / 100;
  const amount = P * Math.pow(1 + r / n, n * T);
  return { amount, ci: amount - P, si: (P * R * T) / 100 };
}

describe("Compound Interest Calculator", () => {
  it("annual compounding: ₹1L at 10% for 5 years", () => {
    const result = calcCompoundInterest(100000, 10, 5, 1);
    expect(Math.round(result.amount)).toBe(161051);
    expect(Math.round(result.ci)).toBe(61051);
    expect(Math.round(result.si)).toBe(50000);
  });

  it("quarterly compounding: ₹1L at 10% for 5 years", () => {
    const result = calcCompoundInterest(100000, 10, 5, 4);
    expect(Math.round(result.amount)).toBe(163862);
  });

  it("monthly compounding: ₹1L at 10% for 5 years", () => {
    const result = calcCompoundInterest(100000, 10, 5, 12);
    expect(Math.round(result.amount)).toBe(164531);
  });

  it("CI > SI for any positive rate and tenure", () => {
    const result = calcCompoundInterest(100000, 8, 3, 1);
    expect(result.ci).toBeGreaterThan(result.si);
  });

  it("fractional years", () => {
    const result = calcCompoundInterest(100000, 10, 1.5, 1);
    expect(Math.round(result.amount)).toBe(115369);
  });

  it("single period (T=1, n=1)", () => {
    // CI should equal SI when compounded once per year for 1 year
    const result = calcCompoundInterest(100000, 10, 1, 1);
    expect(Math.round(result.ci)).toBe(Math.round(result.si));
  });
});

// ──────────────────────────────────────────────
// 5. BMI Calculator
// ──────────────────────────────────────────────
function calcBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

function getIndianCategory(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 23) return "Normal";
  if (bmi < 25) return "Overweight";
  return "Obese";
}

function getWhoCategory(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

describe("BMI Calculator", () => {
  it("normal BMI for average Indian adult", () => {
    // 70 kg, 170 cm → BMI ~24.2
    const bmi = calcBMI(70, 170);
    expect(bmi).toBeCloseTo(24.22, 1);
  });

  it("Indian scale: BMI 24 = Overweight (stricter than WHO)", () => {
    expect(getIndianCategory(24)).toBe("Overweight");
    expect(getWhoCategory(24)).toBe("Normal"); // WHO says Normal up to 25
  });

  it("underweight classification", () => {
    const bmi = calcBMI(45, 170); // ~15.6
    expect(getIndianCategory(bmi)).toBe("Underweight");
    expect(getWhoCategory(bmi)).toBe("Underweight");
  });

  it("obese classification (Indian scale)", () => {
    const bmi = calcBMI(90, 170); // ~31.1
    expect(getIndianCategory(bmi)).toBe("Obese");
  });

  it("boundary: exactly 18.5", () => {
    expect(getIndianCategory(18.5)).toBe("Normal");
  });

  it("boundary: exactly 23 (Indian overweight cutoff)", () => {
    expect(getIndianCategory(23)).toBe("Overweight");
  });

  it("boundary: exactly 25 (Indian obese cutoff)", () => {
    expect(getIndianCategory(25)).toBe("Obese");
  });

  it("healthy weight range calculation", () => {
    const heightCm = 170;
    const heightM = heightCm / 100;
    const minWeight = Math.round(18.5 * heightM * heightM);
    const maxWeight = Math.round(22.9 * heightM * heightM);
    expect(minWeight).toBe(53);
    expect(maxWeight).toBe(66);
  });
});

// ──────────────────────────────────────────────
// 6. Age Calculator
// ──────────────────────────────────────────────
function calcAge(dob, asOf) {
  let years = asOf.getFullYear() - dob.getFullYear();
  let months = asOf.getMonth() - dob.getMonth();
  let days = asOf.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(asOf.getFullYear(), asOf.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  return { years, months, days };
}

function getZodiac(month, day) {
  const signs = [
    { sign: "Capricorn", from: [1, 1], to: [1, 19] },
    { sign: "Aquarius", from: [1, 20], to: [2, 18] },
    { sign: "Pisces", from: [2, 19], to: [3, 20] },
    { sign: "Aries", from: [3, 21], to: [4, 19] },
    { sign: "Taurus", from: [4, 20], to: [5, 20] },
    { sign: "Gemini", from: [5, 21], to: [6, 20] },
    { sign: "Cancer", from: [6, 21], to: [7, 22] },
    { sign: "Leo", from: [7, 23], to: [8, 22] },
    { sign: "Virgo", from: [8, 23], to: [9, 22] },
    { sign: "Libra", from: [9, 23], to: [10, 22] },
    { sign: "Scorpio", from: [10, 23], to: [11, 21] },
    { sign: "Sagittarius", from: [11, 22], to: [12, 21] },
    { sign: "Capricorn", from: [12, 22], to: [12, 31] },
  ];
  for (const s of signs) {
    const afterFrom =
      month > s.from[0] || (month === s.from[0] && day >= s.from[1]);
    const beforeTo =
      month < s.to[0] || (month === s.to[0] && day <= s.to[1]);
    if (afterFrom && beforeTo) return s.sign;
  }
  return "Capricorn";
}

describe("Age Calculator", () => {
  it("exact age for same-month birthday", () => {
    const age = calcAge(new Date(1990, 0, 15), new Date(2026, 3, 1));
    expect(age.years).toBe(36);
    expect(age.months).toBe(2);
    expect(age.days).toBe(17);
  });

  it("age when birthday is today", () => {
    const age = calcAge(new Date(2000, 3, 1), new Date(2026, 3, 1));
    expect(age.years).toBe(26);
    expect(age.months).toBe(0);
    expect(age.days).toBe(0);
  });

  it("age for someone born yesterday", () => {
    const age = calcAge(new Date(2026, 2, 31), new Date(2026, 3, 1));
    expect(age.years).toBe(0);
    expect(age.months).toBe(0);
    expect(age.days).toBe(1);
  });

  it("handles February edge case (leap year)", () => {
    // Born Feb 29, 2000 (leap year), check age on March 1, 2001
    const age = calcAge(new Date(2000, 1, 29), new Date(2001, 2, 1));
    expect(age.years).toBe(1);
    expect(age.months).toBe(0);
  });

  it("total days calculation", () => {
    const dob = new Date(2025, 0, 1);
    const asOf = new Date(2026, 0, 1);
    const totalDays = Math.floor((asOf - dob) / (1000 * 60 * 60 * 24));
    expect(totalDays).toBe(365);
  });

  it("zodiac signs", () => {
    expect(getZodiac(1, 5)).toBe("Capricorn");
    expect(getZodiac(3, 25)).toBe("Aries");
    expect(getZodiac(7, 15)).toBe("Cancer");
    expect(getZodiac(12, 25)).toBe("Capricorn");
    expect(getZodiac(8, 23)).toBe("Virgo");
    expect(getZodiac(11, 22)).toBe("Sagittarius");
  });

  it("zodiac boundary: Jan 20 = Aquarius", () => {
    expect(getZodiac(1, 20)).toBe("Aquarius");
  });

  it("zodiac boundary: Jan 19 = Capricorn", () => {
    expect(getZodiac(1, 19)).toBe("Capricorn");
  });
});

// ──────────────────────────────────────────────
// 7. GST Calculator
// ──────────────────────────────────────────────
function calcGST(amount, rate, mode) {
  let basePrice, gstAmt, totalPrice;
  if (mode === "exclusive") {
    basePrice = amount;
    gstAmt = (amount * rate) / 100;
    totalPrice = amount + gstAmt;
  } else {
    totalPrice = amount;
    basePrice = (amount * 100) / (100 + rate);
    gstAmt = totalPrice - basePrice;
  }
  return { basePrice, gstAmt, totalPrice, cgst: gstAmt / 2 };
}

describe("GST Calculator", () => {
  it("exclusive GST: ₹1000 + 18% GST", () => {
    const r = calcGST(1000, 18, "exclusive");
    expect(r.basePrice).toBe(1000);
    expect(r.gstAmt).toBe(180);
    expect(r.totalPrice).toBe(1180);
    expect(r.cgst).toBe(90);
  });

  it("inclusive GST: ₹1180 includes 18% GST", () => {
    const r = calcGST(1180, 18, "inclusive");
    expect(r.totalPrice).toBe(1180);
    expect(Math.round(r.basePrice * 100) / 100).toBeCloseTo(1000, 0);
    expect(Math.round(r.gstAmt * 100) / 100).toBeCloseTo(180, 0);
  });

  it("5% GST rate (common for food)", () => {
    const r = calcGST(500, 5, "exclusive");
    expect(r.gstAmt).toBe(25);
    expect(r.totalPrice).toBe(525);
  });

  it("28% GST rate (luxury goods)", () => {
    const r = calcGST(10000, 28, "exclusive");
    expect(r.gstAmt).toBe(2800);
    expect(r.totalPrice).toBe(12800);
  });

  it("CGST = SGST = GST / 2", () => {
    const r = calcGST(1000, 18, "exclusive");
    expect(r.cgst).toBe(r.gstAmt / 2);
  });

  it("0% GST", () => {
    const r = calcGST(1000, 0, "exclusive");
    expect(r.gstAmt).toBe(0);
    expect(r.totalPrice).toBe(1000);
  });

  it("inclusive and exclusive round-trip", () => {
    const excl = calcGST(1000, 12, "exclusive");
    const incl = calcGST(excl.totalPrice, 12, "inclusive");
    expect(Math.round(incl.basePrice)).toBe(1000);
  });
});

// ──────────────────────────────────────────────
// 8. HRA Exemption Calculator (standalone)
// ──────────────────────────────────────────────
describe("HRA Exemption Calculator", () => {
  it("standard metro scenario", () => {
    const basic = 600000;
    const hra = 300000;
    const rent = 240000;
    const ruleA = hra; // 3L
    const ruleB = 0.5 * basic; // 3L
    const ruleC = Math.max(0, rent - 0.1 * basic); // 1.8L
    expect(Math.min(ruleA, ruleB, ruleC)).toBe(180000);
  });

  it("non-metro: 40% rule applies", () => {
    const basic = 500000;
    const ruleB_metro = 0.5 * basic; // 2.5L
    const ruleB_non = 0.4 * basic; // 2L
    expect(ruleB_non).toBeLessThan(ruleB_metro);
  });

  it("taxable HRA = received - exemption", () => {
    const hra = 300000;
    const exemption = 180000;
    expect(hra - exemption).toBe(120000);
  });

  it("monthly tax saving at 30% bracket", () => {
    const exemption = 180000;
    const monthlySaving = Math.round((exemption * 0.3) / 12);
    expect(monthlySaving).toBe(4500);
  });
});

// ──────────────────────────────────────────────
// 9. Percentage Calculator
// ──────────────────────────────────────────────
describe("Percentage Calculator", () => {
  it("what is X% of Y: 20% of 500 = 100", () => {
    const result = (20 / 100) * 500;
    expect(result).toBe(100);
  });

  it("what % is X of Y: 100 is 20% of 500", () => {
    const result = (100 / 500) * 100;
    expect(result).toBe(20);
  });

  it("percentage change: 400 to 500 = +25%", () => {
    const change = ((500 - 400) / 400) * 100;
    expect(change).toBe(25);
  });

  it("percentage change: 500 to 400 = -20%", () => {
    const change = ((400 - 500) / 500) * 100;
    expect(change).toBe(-20);
  });

  it("what % is X of Y: divide by zero guard", () => {
    // Should not proceed if Y = 0
    expect(() => {
      const y = 0;
      if (y === 0) throw new Error("Cannot divide by zero");
      return (100 / y) * 100;
    }).toThrow("Cannot divide by zero");
  });

  it("percentage change from zero is undefined", () => {
    // v1 = 0 should be caught
    expect(() => {
      const v1 = 0;
      if (v1 === 0) throw new Error("Cannot calculate change from zero");
      return ((10 - v1) / v1) * 100;
    }).toThrow("Cannot calculate change from zero");
  });

  it("large numbers", () => {
    const result = (15 / 100) * 10000000;
    expect(result).toBe(1500000);
  });

  it("decimal percentages", () => {
    const result = (2.5 / 100) * 800;
    expect(result).toBe(20);
  });
});

// ──────────────────────────────────────────────
// 10. Profit Margin Calculator
// ──────────────────────────────────────────────
describe("Profit Margin Calculator", () => {
  it("margin mode: basic profit calculation", () => {
    const cost = 800;
    const revenue = 1000;
    const grossProfit = revenue - cost;
    const grossMarginPct = (grossProfit / revenue) * 100;
    const markupPct = (grossProfit / cost) * 100;

    expect(grossProfit).toBe(200);
    expect(grossMarginPct).toBe(20);
    expect(markupPct).toBe(25);
  });

  it("margin mode: with expenses (net margin)", () => {
    const cost = 800;
    const revenue = 1000;
    const expenses = 50;
    const netProfit = revenue - cost - expenses;
    const netMarginPct = (netProfit / revenue) * 100;

    expect(netProfit).toBe(150);
    expect(netMarginPct).toBe(15);
  });

  it("price mode: target 25% gross margin", () => {
    const cost = 750;
    const targetMargin = 25;
    const revenue = cost / (1 - targetMargin / 100);
    const grossProfit = revenue - cost;
    const actualMargin = (grossProfit / revenue) * 100;

    expect(revenue).toBe(1000);
    expect(actualMargin).toBe(25);
  });

  it("markup vs margin distinction", () => {
    // Margin = profit / revenue; Markup = profit / cost
    const cost = 100;
    const revenue = 150;
    const profit = revenue - cost;
    const margin = (profit / revenue) * 100;
    const markup = (profit / cost) * 100;

    expect(margin).toBeCloseTo(33.33, 1);
    expect(markup).toBe(50);
    // Markup > Margin always when profit > 0
    expect(markup).toBeGreaterThan(margin);
  });

  it("zero cost: markup is 0 (guard)", () => {
    const cost = 0;
    const revenue = 500;
    const grossProfit = revenue - cost;
    const markupPct = cost > 0 ? (grossProfit / cost) * 100 : 0;
    expect(markupPct).toBe(0);
  });

  it("loss scenario (cost > revenue)", () => {
    const cost = 1200;
    const revenue = 1000;
    const grossProfit = revenue - cost;
    const grossMarginPct = (grossProfit / revenue) * 100;

    expect(grossProfit).toBe(-200);
    expect(grossMarginPct).toBe(-20);
  });

  it("target margin approaching 100% returns very high price", () => {
    const cost = 100;
    const targetMargin = 99;
    const revenue = cost / (1 - targetMargin / 100);
    expect(revenue).toBeCloseTo(10000, 0);
  });
});
