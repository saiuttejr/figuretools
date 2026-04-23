/**
 * Simple Interest, CAGR, ROI, Lumpsum, Inflation, Discount, Gratuity, TDS tests.
 */
import { describe, it, expect } from "vitest";
import { calcSimpleInterest } from "../../../src/js/formulas/finance/simple-interest.js";
import { calcCAGR } from "../../../src/js/formulas/finance/cagr.js";
import { calcROI } from "../../../src/js/formulas/finance/roi.js";
import { calcLumpsum } from "../../../src/js/formulas/finance/lumpsum.js";
import { calcInflation } from "../../../src/js/formulas/finance/inflation.js";
import { calcDiscount } from "../../../src/js/formulas/finance/discount.js";
import { calcGratuity } from "../../../src/js/formulas/finance/gratuity.js";
import { calcTDS } from "../../../src/js/formulas/finance/tds.js";
import { calcHomeLoanEligibility } from "../../../src/js/formulas/finance/home-loan-eligibility.js";

describe("Simple Interest", () => {
  it("SI = (P × R × T) / 100", () => {
    const r = calcSimpleInterest(100000, 10, 3);
    expect(r.si).toBe(30000);
    expect(r.total).toBe(130000);
  });

  it("handles zero rate", () => {
    expect(calcSimpleInterest(50000, 0, 5).si).toBe(0);
  });
});

describe("CAGR Calculator", () => {
  it("₹1L growing to ₹2L in 5 years ≈ 14.87%", () => {
    const r = calcCAGR(100000, 200000, 5);
    expect(r.cagr).toBeCloseTo(14.87, 1);
    expect(r.absoluteReturn).toBe(100);
  });

  it("no growth = 0% CAGR", () => {
    expect(calcCAGR(100000, 100000, 3).cagr).toBe(0);
  });
});

describe("ROI Calculator", () => {
  it("₹1L invested, ₹1.5L returned = 50% ROI", () => {
    const r = calcROI(100000, 150000, 2);
    expect(r.roi).toBe(50);
    expect(r.gainLoss).toBe(50000);
    expect(r.annualisedRoi).toBeCloseTo(22.47, 1);
  });

  it("loss scenario", () => {
    const r = calcROI(100000, 80000, 1);
    expect(r.roi).toBe(-20);
    expect(r.gainLoss).toBe(-20000);
  });
});

describe("Lumpsum Calculator", () => {
  it("₹1L at 12% for 10 years", () => {
    const r = calcLumpsum(100000, 12, 10);
    expect(Math.round(r.futureValue)).toBe(310585);
    expect(r.wealthMultiple).toBeCloseTo(3.1058, 2);
  });
});

describe("Inflation Calculator", () => {
  it("₹100 at 6% for 10 years", () => {
    const r = calcInflation(100, 6, 10);
    expect(r.futureCost).toBeCloseTo(179.08, 1);
    expect(r.presentValue).toBeCloseTo(55.84, 1);
    expect(r.purchasingPowerLost).toBeGreaterThan(40);
  });
});

describe("Discount Calculator", () => {
  it("single 20% discount on ₹1000", () => {
    const r = calcDiscount(1000, 20);
    expect(r.finalPrice).toBe(800);
    expect(r.totalSavings).toBe(200);
    expect(r.effectiveDiscount).toBe(20);
  });

  it("stacked 20% + 10% ≠ 30%", () => {
    const r = calcDiscount(1000, 20, 10);
    expect(r.afterFirst).toBe(800);
    expect(r.finalPrice).toBe(720);
    expect(r.effectiveDiscount).toBeCloseTo(28, 5);
  });
});

describe("Gratuity Calculator", () => {
  it("₹50K basic, 10 years = (50000×15×10)/26", () => {
    const r = calcGratuity(50000, 10);
    expect(Math.round(r.gratuity)).toBe(Math.round((50000 * 15 * 10) / 26));
    expect(r.taxable).toBe(0); // under ₹20L limit
  });

  it("gratuity exceeding ₹20L cap has taxable portion", () => {
    const r = calcGratuity(200000, 25);
    expect(r.gratuity).toBeGreaterThan(2000000);
    expect(r.exempt).toBe(2000000);
    expect(r.taxable).toBe(r.gratuity - 2000000);
  });
});

describe("TDS Calculator", () => {
  it("FD interest with PAN: 10% TDS", () => {
    const r = calcTDS(50000, "194A", true);
    expect(r.tds).toBe(5000);
    expect(r.net).toBe(45000);
    expect(r.rate).toBe(10);
  });

  it("no PAN: 20% TDS", () => {
    const r = calcTDS(50000, "194A", false);
    expect(r.tds).toBe(10000);
    expect(r.rate).toBe(20);
  });

  it("commission (194H): 5% TDS", () => {
    const r = calcTDS(100000, "194H", true);
    expect(r.tds).toBe(5000);
  });
});

describe("Home Loan Eligibility", () => {
  it("₹1L salary, no existing EMIs, 8.5% for 20 years", () => {
    const r = calcHomeLoanEligibility(100000, 0, 8.5, 20);
    expect(r.maxEMI).toBe(50000);
    expect(r.maxLoan).toBeGreaterThan(5000000);
    expect(r.propertyBudget).toBeGreaterThan(r.maxLoan);
  });

  it("over-leveraged: existing EMIs exceed 50% of salary", () => {
    const r = calcHomeLoanEligibility(100000, 60000, 8.5, 20);
    expect(r.maxEMI).toBe(0);
    expect(r.maxLoan).toBe(0);
  });
});
