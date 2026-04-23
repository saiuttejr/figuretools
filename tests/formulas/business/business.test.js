/**
 * Business formula tests — Break-Even, Commission, Cost-Per-Unit, Depreciation,
 * Markup, Profit Margin, Operating Margin, Partnership, Payback Period, Working Capital.
 */
import { describe, it, expect } from "vitest";
import { calcBreakEven } from "../../../src/js/formulas/business/break-even.js";
import { calcFlatCommission, calcTieredCommission } from "../../../src/js/formulas/business/commission.js";
import { calcCostPerUnit } from "../../../src/js/formulas/business/cost-per-unit.js";
import { calcDepreciationSLM, calcDepreciationWDV } from "../../../src/js/formulas/business/depreciation.js";
import { calcMarkup, sellingPriceFromMarkup } from "../../../src/js/formulas/business/markup.js";
import { calcProfitMargin } from "../../../src/js/formulas/business/profit-margin.js";
import { calcOperatingMargin } from "../../../src/js/formulas/business/operating-margin.js";
import { calcPartnershipSplit } from "../../../src/js/formulas/business/partnership.js";
import { calcPaybackPeriodEqual, calcPaybackPeriodUnequal } from "../../../src/js/formulas/business/payback-period.js";
import { calcWorkingCapital } from "../../../src/js/formulas/business/working-capital.js";

describe("Break-Even Calculator", () => {
  it("fixed costs ₹1L, price ₹500, variable ₹300", () => {
    const r = calcBreakEven(100000, 500, 300);
    expect(r.units).toBe(500);
    expect(r.revenue).toBe(250000);
    expect(r.contributionMargin).toBe(200);
  });

  it("zero contribution margin → Infinity", () => {
    const r = calcBreakEven(100000, 100, 100);
    expect(r.units).toBe(Infinity);
  });
});

describe("Commission Calculator", () => {
  it("flat 5% on ₹1L sales", () => {
    const r = calcFlatCommission(100000, 5);
    expect(r.commission).toBe(5000);
    expect(r.net).toBe(95000);
  });

  it("tiered commission", () => {
    const tiers = [
      { limit: 50000, rate: 5 },
      { limit: 100000, rate: 8 },
      { limit: Infinity, rate: 10 },
    ];
    // First 50K at 5% = 2500, next 50K at 8% = 4000, remaining 50K at 10% = 5000
    expect(calcTieredCommission(150000, tiers)).toBe(11500);
  });
});

describe("Cost Per Unit Calculator", () => {
  it("fixed ₹50K + variable ₹30K for 1000 units", () => {
    const r = calcCostPerUnit(50000, 30000, 1000);
    expect(r.totalCost).toBe(80000);
    expect(r.costPerUnit).toBe(80);
    expect(r.fixedPerUnit).toBe(50);
    expect(r.variablePerUnit).toBe(30);
  });

  it("zero units returns zero cost per unit", () => {
    expect(calcCostPerUnit(50000, 30000, 0).costPerUnit).toBe(0);
  });
});

describe("Depreciation Calculator", () => {
  it("SLM: ₹10L asset, ₹1L salvage, 10-year life", () => {
    const r = calcDepreciationSLM(1000000, 100000, 10);
    expect(r.annual).toBe(90000);
    expect(r.rate).toBe(9);
  });

  it("WDV: ₹10L at 20% for 5 years", () => {
    const schedule = calcDepreciationWDV(1000000, 20, 5);
    expect(schedule).toHaveLength(5);
    expect(schedule[0].depreciation).toBe(200000);
    expect(schedule[0].bookValue).toBe(800000);
    // Each year's book value decreases
    for (let i = 1; i < schedule.length; i++) {
      expect(schedule[i].bookValue).toBeLessThan(schedule[i - 1].bookValue);
    }
  });
});

describe("Markup Calculator", () => {
  it("cost ₹800, selling ₹1000", () => {
    const r = calcMarkup(800, 1000);
    expect(r.profit).toBe(200);
    expect(r.markupPct).toBe(25);
    expect(r.marginPct).toBe(20);
  });

  it("selling price from 50% markup on ₹1000 cost", () => {
    expect(sellingPriceFromMarkup(1000, 50)).toBe(1500);
  });
});

describe("Profit Margin Calculator", () => {
  it("revenue ₹5L, COGS ₹3L, expenses ₹50K", () => {
    const r = calcProfitMargin(500000, 300000, 50000);
    expect(r.grossProfit).toBe(200000);
    expect(r.netProfit).toBe(150000);
    expect(r.grossMargin).toBe(40);
    expect(r.netMargin).toBe(30);
  });

  it("zero revenue → zero margins", () => {
    const r = calcProfitMargin(0, 0, 0);
    expect(r.grossMargin).toBe(0);
    expect(r.netMargin).toBe(0);
  });
});

describe("Operating Margin Calculator", () => {
  it("revenue ₹10L, COGS ₹4L, opex ₹2L", () => {
    const r = calcOperatingMargin(1000000, 400000, 200000);
    expect(r.ebit).toBe(400000);
    expect(r.operatingMargin).toBe(40);
    expect(r.grossMargin).toBe(60);
  });
});

describe("Partnership Profit Split", () => {
  it("₹1L profit, 60:40 split", () => {
    const splits = calcPartnershipSplit(100000, [60000, 40000]);
    expect(splits[0]).toBe(60000);
    expect(splits[1]).toBe(40000);
  });

  it("three-way equal split", () => {
    const splits = calcPartnershipSplit(90000, [100, 100, 100]);
    expect(splits[0]).toBe(30000);
    expect(splits[1]).toBe(30000);
    expect(splits[2]).toBe(30000);
  });

  it("zero total capital returns zeros", () => {
    const splits = calcPartnershipSplit(100000, [0, 0]);
    expect(splits).toEqual([0, 0]);
  });
});

describe("Payback Period Calculator", () => {
  it("equal cash flows: ₹5L investment, ₹1L/year → 5 years", () => {
    expect(calcPaybackPeriodEqual(500000, 100000)).toBe(5);
  });

  it("zero cash flow → Infinity", () => {
    expect(calcPaybackPeriodEqual(500000, 0)).toBe(Infinity);
  });

  it("unequal cash flows", () => {
    // ₹5L investment, cash flows: [1L, 1.5L, 2L, 2L]
    // Cumulative: 1L, 2.5L, 4.5L, 6.5L → recovered in year 4
    const period = calcPaybackPeriodUnequal(500000, [100000, 150000, 200000, 200000]);
    expect(period).toBeGreaterThan(3);
    expect(period).toBeLessThanOrEqual(4);
  });

  it("investment never recovered → null", () => {
    expect(calcPaybackPeriodUnequal(500000, [10000, 10000])).toBeNull();
  });
});

describe("Working Capital Calculator", () => {
  it("assets ₹10L, liabilities ₹6L", () => {
    const r = calcWorkingCapital(1000000, 600000);
    expect(r.workingCapital).toBe(400000);
    expect(r.currentRatio).toBeCloseTo(1.667, 2);
  });

  it("zero liabilities", () => {
    const r = calcWorkingCapital(500000, 0);
    expect(r.currentRatio).toBe(0);
  });
});
