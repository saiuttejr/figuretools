/**
 * FD, RD, PPF, NPS, SWP formula tests.
 */
import { describe, it, expect } from "vitest";
import { calcFD } from "../../../src/js/formulas/finance/fd.js";
import { calcRD } from "../../../src/js/formulas/finance/rd.js";
import { calcPPF } from "../../../src/js/formulas/finance/ppf.js";
import { calcNPS } from "../../../src/js/formulas/finance/nps.js";
import { calcSWP } from "../../../src/js/formulas/finance/swp.js";

describe("FD Calculator", () => {
  it("₹1L at 7% quarterly for 12 months", () => {
    const r = calcFD(100000, 7, 12, 4);
    // quarterly rate = 1.75%, 4 periods → 100000 × (1.0175)^4 ≈ 107186
    expect(Math.round(r.maturity)).toBeCloseTo(107186, -2);
    expect(Math.round(r.interest)).toBeCloseTo(7186, -2);
    expect(r.effectiveRate).toBeGreaterThan(7);
  });

  it("annual compounding equals basic compound interest", () => {
    const r = calcFD(100000, 10, 24, 1);
    expect(Math.round(r.maturity)).toBe(Math.round(100000 * Math.pow(1.1, 2)));
  });
});

describe("RD Calculator", () => {
  it("₹5000/month at 7% for 12 months", () => {
    const r = calcRD(5000, 7, 12);
    expect(r.totalDeposited).toBe(60000);
    expect(r.maturity).toBeGreaterThan(60000);
    expect(r.interest).toBeGreaterThan(0);
  });

  it("total deposited = monthly × months", () => {
    const r = calcRD(10000, 8, 24);
    expect(r.totalDeposited).toBe(240000);
  });
});

describe("PPF Calculator", () => {
  it("₹1.5L/year at 7.1% for 15 years", () => {
    const r = calcPPF(150000, 7.1, 15);
    expect(r.totalDeposited).toBe(2250000);
    expect(r.maturity).toBeGreaterThan(r.totalDeposited);
    expect(r.totalInterest).toBeGreaterThan(0);
  });

  it("single year: interest = deposit × rate", () => {
    const r = calcPPF(100000, 7, 1);
    expect(Math.round(r.totalInterest)).toBe(7000);
    expect(Math.round(r.maturity)).toBe(107000);
  });
});

describe("NPS Calculator", () => {
  it("₹5000/month, age 30→60, 10% return, 40% annuity", () => {
    const r = calcNPS(5000, 30, 60, 10, 40);
    expect(r.corpus).toBeGreaterThan(0);
    expect(r.lumpSum).toBeCloseTo(r.corpus * 0.6, 0);
    expect(r.annuityCorpus).toBeCloseTo(r.corpus * 0.4, 0);
    expect(r.monthlyPension).toBeGreaterThan(0);
  });

  it("zero return: corpus = contribution × months", () => {
    const r = calcNPS(5000, 30, 60, 0, 40);
    expect(Math.round(r.corpus)).toBe(5000 * 360);
  });
});

describe("SWP Calculator", () => {
  it("₹50L corpus, ₹20K/month withdrawal, 8% return, 20 years", () => {
    const r = calcSWP(5000000, 20000, 8, 20);
    expect(r.depleted).toBe(false);
    expect(r.balance).toBeGreaterThan(0);
    expect(r.totalWithdrawn).toBe(20000 * 240);
  });

  it("corpus depletes when withdrawal is too high", () => {
    const r = calcSWP(100000, 10000, 0, 5);
    expect(r.depleted).toBe(true);
    expect(r.balance).toBe(0);
    expect(r.depletionMonth).toBeLessThanOrEqual(10);
  });

  it("zero withdrawal preserves corpus", () => {
    const r = calcSWP(100000, 0, 10, 5);
    // balance grows
    expect(r.balance).toBeGreaterThan(100000);
    expect(r.totalWithdrawn).toBe(0);
  });
});
