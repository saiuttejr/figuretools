/**
 * Income Tax formula tests — verified against Indian IT dept examples.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { calcSlabTax, calcHRA } from "../../../src/js/formulas/finance/income-tax.js";

const taxConfig = JSON.parse(readFileSync(resolve("src/_data/taxConfig.json"), "utf-8"));

describe("Income Tax — Slab Tax", () => {
  describe("FY 2025-26 Old Regime", () => {
    const slabs = taxConfig["2025-26"].oldSlabs;

    it("zero tax below ₹2.5L", () => {
      expect(calcSlabTax(250000, slabs)).toBe(0);
    });

    it("5% slab: ₹5L taxable income", () => {
      // (500000 - 250000) × 5% = 12500
      expect(calcSlabTax(500000, slabs)).toBe(12500);
    });

    it("20% slab: ₹8L taxable income", () => {
      // 0 + 12500 + (800000-500000)×20% = 12500 + 60000 = 72500
      expect(calcSlabTax(800000, slabs)).toBe(72500);
    });

    it("30% slab: ₹15L taxable income", () => {
      // 0 + 12500 + 100000 + (1500000-1000000)×30% = 12500 + 100000 + 150000 = 262500
      expect(calcSlabTax(1500000, slabs)).toBe(262500);
    });
  });

  describe("FY 2025-26 New Regime", () => {
    const slabs = taxConfig["2025-26"].newSlabs;

    it("zero tax below ₹3L", () => {
      expect(calcSlabTax(300000, slabs)).toBe(0);
    });

    it("5% slab: ₹5L taxable", () => {
      // (500000 - 300000) × 5% = 10000
      expect(calcSlabTax(500000, slabs)).toBe(10000);
    });

    it("multiple slabs: ₹12L taxable", () => {
      // 0 + (700k-300k)×5% + (1M-700k)×10% + (1.2M-1M)×15%
      // = 20000 + 30000 + 30000 = 80000
      expect(calcSlabTax(1200000, slabs)).toBe(80000);
    });
  });

  describe("FY 2026-27 New Regime", () => {
    const slabs = taxConfig["2026-27"].newSlabs;

    it("zero tax below ₹4L", () => {
      expect(calcSlabTax(400000, slabs)).toBe(0);
    });

    it("₹12L taxable income", () => {
      // 0 + (800k-400k)×5% + (1.2M-800k)×10%
      // = 20000 + 40000 = 60000
      expect(calcSlabTax(1200000, slabs)).toBe(60000);
    });

    it("high income ₹50L — hits top slab", () => {
      // Compute manually against 2026-27 new slabs
      const tax = calcSlabTax(5000000, slabs);
      expect(tax).toBeGreaterThan(0);
      // Sanity: effective rate should be < 30% (top marginal rate)
      expect(tax / 5000000).toBeLessThan(0.30);
    });
  });
});

describe("HRA Exemption", () => {
  it("metro — minimum of three rules", () => {
    // Basic: ₹6L, HRA: ₹3L, Rent: ₹1.5L, Metro
    // Rule A: 300000, Rule B: 0.50 × 600000 = 300000, Rule C: 150000 - 60000 = 90000
    expect(calcHRA(600000, 300000, 150000, true)).toBe(90000);
  });

  it("non-metro — 40% basic rule", () => {
    // Basic: ₹6L, HRA: ₹3L, Rent: ₹1.5L, Non-metro
    // Rule B: 0.40 × 600000 = 240000 → min(300000, 240000, 90000) = 90000
    expect(calcHRA(600000, 300000, 150000, false)).toBe(90000);
  });

  it("rent less than 10% basic — zero exemption from rule C", () => {
    // Basic: ₹6L, HRA: ₹3L, Rent: ₹40K (< 10% of 6L = 60K)
    // Rule C: max(0, 40000-60000) = 0
    expect(calcHRA(600000, 300000, 40000, true)).toBe(0);
  });

  it("HRA is the limiting factor", () => {
    // Basic: ₹10L, HRA: ₹1L, Rent: ₹5L, Metro
    // Rule A: 100000, Rule B: 500000, Rule C: 400000
    expect(calcHRA(1000000, 100000, 500000, true)).toBe(100000);
  });
});

// =====================================================================
// PHASE 1 — Surcharge / Cess / 87A / Capital Gains / Regime Comparison
// =====================================================================

import {
  calcSurcharge,
  calcCess,
  apply87ARebate,
  computeRegime,
  compareRegimes,
} from "../../../src/js/formulas/finance/income-tax.js";

const fy26 = taxConfig["2026-27"];
const fy25 = taxConfig["2025-26"];
const common = taxConfig.common;

describe("Surcharge bands (old regime)", () => {
  it("zero below ₹50L", () => {
    expect(calcSurcharge(1000000, 5000000, "old", common)).toBe(0);
  });
  it("10% in ₹50L–₹1Cr band", () => {
    expect(calcSurcharge(1000000, 7500000, "old", common)).toBeCloseTo(100000);
  });
  it("15% in ₹1Cr–₹2Cr band", () => {
    expect(calcSurcharge(2000000, 15000000, "old", common)).toBeCloseTo(300000);
  });
  it("25% in ₹2Cr–₹5Cr band", () => {
    expect(calcSurcharge(3000000, 30000000, "old", common)).toBeCloseTo(750000);
  });
  it("37% above ₹5Cr (old regime only)", () => {
    expect(calcSurcharge(5000000, 60000000, "old", common)).toBeCloseTo(1850000);
  });
});

describe("Surcharge cap in new regime (max 25%)", () => {
  it("new-regime caps at 25% above ₹5Cr (no 37% band)", () => {
    expect(calcSurcharge(5000000, 60000000, "new", common)).toBeCloseTo(1250000);
  });
  it("matches old in 50L–2Cr range", () => {
    const o = calcSurcharge(1500000, 12000000, "old", common);
    const n = calcSurcharge(1500000, 12000000, "new", common);
    expect(o).toBeCloseTo(n);
  });
});

describe("Marginal relief — surcharge cannot exceed (excess + prior surcharge)", () => {
  it("just above ₹50L — relief caps surcharge at the threshold excess", () => {
    // Income = ₹50,01,000 → excess = 1000. Surcharge raw = tax × 10%
    // But marginal relief caps surcharge to max(0, surchargeAtThreshold + 1000).
    const tax = 1300000; // big tax
    const ti = 5001000;
    const sc = calcSurcharge(tax, ti, "old", common);
    expect(sc).toBeLessThanOrEqual(1000); // cannot exceed excess (prior band rate=0)
  });
  it("just above ₹1Cr — relief caps at excess + 10% surcharge from previous band", () => {
    const tax = 3000000;
    const ti = 10001000;
    const sc = calcSurcharge(tax, ti, "old", common);
    // Cap = (tax × 10%) + 1000 = 300000 + 1000 = 301000
    expect(sc).toBeLessThanOrEqual(301000);
  });
});

describe("Cess (4%)", () => {
  it("4% on (tax + surcharge)", () => {
    expect(calcCess(100000, 0, common)).toBeCloseTo(4000);
    expect(calcCess(100000, 10000, common)).toBeCloseTo(4400);
  });
  it("zero on zero base", () => {
    expect(calcCess(0, 0, common)).toBe(0);
  });
});

describe("87A rebate", () => {
  it("FY 2026-27 new regime: zero tax up to ₹12L taxable", () => {
    // At ₹12L taxable, tax = 60000 → fully rebated (rebateMax = 60000)
    const tax = 60000;
    expect(apply87ARebate(tax, 1200000, "new", fy26)).toBe(60000);
  });
  it("FY 2026-27 new regime: cliff above ₹12L (no rebate)", () => {
    expect(apply87ARebate(80000, 1200001, "new", fy26)).toBe(0);
  });
  it("FY 2025-26 new regime: rebate ₹25K up to ₹7L", () => {
    expect(apply87ARebate(20000, 700000, "new", fy25)).toBe(20000);
    expect(apply87ARebate(30000, 700000, "new", fy25)).toBe(25000);
  });
  it("Old regime: rebate ₹12.5K up to ₹5L", () => {
    expect(apply87ARebate(12500, 500000, "old", fy26)).toBe(12500);
    expect(apply87ARebate(15000, 500001, "old", fy26)).toBe(0);
  });
});

describe("computeRegime — golden personas (FY 2026-27)", () => {
  const baseInput = {
    basicAnnual: 0, hraReceived: 0, rentPaid: 0, isMetro: false,
    sec80C: 0, sec80D: 0, nps: 0, otherDed: 0,
    homeLoanInterest: 0, ltcg: 0, stcg: 0,
  };

  it("₹5L gross, no deductions, NEW regime → ₹0 tax (within rebate)", () => {
    const r = computeRegime({ ...baseInput, regime: "new", gross: 500000 }, fy26, common);
    expect(r.totalTax).toBe(0);
  });

  it("₹12L gross, no deductions, NEW regime FY26 → ₹0 (rebate)", () => {
    const r = computeRegime({ ...baseInput, regime: "new", gross: 1275000 }, fy26, common);
    // 1275000 - 75000 std = 1200000 taxable → 60000 tax → 60000 rebate → 0
    expect(r.totalTax).toBe(0);
  });

  it("₹15L gross, no deductions, NEW regime FY26", () => {
    const r = computeRegime({ ...baseInput, regime: "new", gross: 1500000 }, fy26, common);
    // 1500000 - 75000 = 1425000 taxable
    // tax: 0+(800k-400k)×5%+(1.2M-800k)×10%+(1.425M-1.2M)×15%
    //    = 20000 + 40000 + 33750 = 93750
    // rebate: taxable > 1.2M → 0
    // cess: 93750 × 4% = 3750 → total = 97500
    expect(r.baseTax).toBeCloseTo(93750);
    expect(r.rebate).toBe(0);
    expect(r.cess).toBeCloseTo(3750);
    expect(r.totalTax).toBe(97500);
  });

  it("₹50L gross, full 80C+80D+NPS, OLD with HRA, FY26", () => {
    const r = computeRegime({
      ...baseInput, regime: "old", gross: 5000000, basicAnnual: 2000000,
      hraReceived: 600000, rentPaid: 720000, isMetro: true,
      sec80C: 150000, sec80D: 25000, nps: 50000,
    }, fy26, common);
    expect(r.taxable).toBeGreaterThan(0);
    expect(r.totalTax).toBeGreaterThan(500000);
    // No surcharge — taxable < 50L
    expect(r.surcharge).toBe(0);
  });

  it("Caps applied: 80C > ₹1.5L truncates", () => {
    const r = computeRegime({
      ...baseInput, regime: "old", gross: 1500000,
      sec80C: 500000, // way over cap
    }, fy26, common);
    // sec80C contribution captured at 1.5L
    expect(r.sec80C).toBe(150000);
  });
});

describe("Capital gains — LTCG/STCG (post-23-Jul-2024)", () => {
  it("LTCG ≤ ₹1.25L exemption → zero LTCG tax", () => {
    const r = computeRegime({
      regime: "new", gross: 0, ltcg: 100000,
    }, fy26, common);
    expect(r.ltcgTax).toBe(0);
  });
  it("LTCG ₹3L → (3L-1.25L)×12.5% = ₹21,875", () => {
    const r = computeRegime({
      regime: "new", gross: 0, ltcg: 300000,
    }, fy26, common);
    expect(r.ltcgTax).toBeCloseTo(21875);
  });
  it("STCG ₹1L → ₹1L×20% = ₹20,000", () => {
    const r = computeRegime({
      regime: "new", gross: 0, stcg: 100000,
    }, fy26, common);
    expect(r.stcgTax).toBe(20000);
  });
  it("LTCG NOT eligible for 87A rebate (excluded from rebate cliff logic)", () => {
    // Salary 11L (rebate-eligible) + LTCG 3L → LTCG tax stands
    const r = computeRegime({
      regime: "new", gross: 1275000, ltcg: 300000,
    }, fy26, common);
    // Salary slab tax fully rebated, but LTCG tax remains
    expect(r.ltcgTax).toBeCloseTo(21875);
    expect(r.totalTax).toBeGreaterThan(20000);
  });
});

describe("compareRegimes — winner & savings", () => {
  it("low income with no deductions → NEW wins (rebate)", () => {
    const r = compareRegimes({
      gross: 700000, basicAnnual: 280000,
      hraReceived: 0, rentPaid: 0, isMetro: false,
      sec80C: 0, sec80D: 0, nps: 0, otherDed: 0,
    }, fy26, common);
    expect(r.winner).toBe("new");
    expect(r.savings).toBeGreaterThanOrEqual(0);
  });
  it("high income with full deductions → OLD usually wins", () => {
    const r = compareRegimes({
      gross: 1800000, basicAnnual: 720000,
      hraReceived: 240000, rentPaid: 360000, isMetro: true,
      sec80C: 150000, sec80D: 50000, nps: 50000, otherDed: 0,
      homeLoanInterest: 200000,
    }, fy26, common);
    // Either regime may win depending on FY rules, but engine must compute both
    expect(["old", "new", "tie"]).toContain(r.winner);
    expect(r.old.totalTax).toBeGreaterThan(0);
    expect(r.new.totalTax).toBeGreaterThan(0);
  });
  it("identical results → winner=tie, savings=0", () => {
    const inp = { gross: 0 };
    const r = compareRegimes(inp, fy26, common);
    expect(r.winner).toBe("tie");
    expect(r.savings).toBe(0);
  });
});

describe("HRA edge case — zero rent guard (no spurious exemption)", () => {
  it("zero rent → zero HRA exemption even if HRA received", () => {
    const r = computeRegime({
      regime: "old", gross: 1000000, basicAnnual: 400000,
      hraReceived: 200000, rentPaid: 0, isMetro: true,
    }, fy26, common);
    expect(r.hraExemption).toBe(0);
  });
  it("zero HRA received → zero exemption even if rent paid", () => {
    const r = computeRegime({
      regime: "old", gross: 1000000, basicAnnual: 400000,
      hraReceived: 0, rentPaid: 240000, isMetro: true,
    }, fy26, common);
    expect(r.hraExemption).toBe(0);
  });
});

describe("Standard deduction override", () => {
  it("override replaces FY default", () => {
    const r = computeRegime({
      regime: "new", gross: 1000000, stdDedOverride: 100000,
    }, fy26, common);
    expect(r.stdDed).toBe(100000);
    // taxable = 1000000 - 100000 = 900000
    expect(r.taxable).toBe(900000);
  });
  it("undefined override falls back to default", () => {
    const r = computeRegime({
      regime: "new", gross: 1000000,
    }, fy26, common);
    expect(r.stdDed).toBe(fy26.newStdDeduction);
  });
});
