/**
 * SIP formula tests — verified against mutual fund SIP calculators.
 */
import { describe, it, expect } from "vitest";
import { calcSIP } from "../../../src/js/formulas/finance/sip.js";

describe("SIP Returns Calculator", () => {
  it("calculates basic SIP (₹10K/month at 12% for 10 years, no step-up)", () => {
    const r = calcSIP(10000, 12, 10, 0);
    expect(Math.round(r.totalInvested)).toBe(1200000);
    expect(Math.round(r.totalValue)).toBeGreaterThan(2300000);
    expect(Math.round(r.totalValue)).toBeLessThan(2400000);
  });

  it("calculates SIP with 10% annual step-up", () => {
    const r = calcSIP(10000, 12, 10, 10);
    expect(Math.round(r.totalInvested)).toBeGreaterThan(1200000);
    expect(Math.round(r.totalValue)).toBeGreaterThan(2300000);
  });

  it("handles zero return — invested amount equals value", () => {
    const r = calcSIP(5000, 0, 5, 0);
    expect(Math.round(r.totalInvested)).toBe(300000);
    expect(Math.round(r.totalValue)).toBe(300000);
    expect(Math.round(r.totalReturns)).toBe(0);
  });

  it("wealth multiple ≈ 1.94 for ₹10K/month at 12% for 10 years", () => {
    const r = calcSIP(10000, 12, 10, 0);
    // totalValue ≈ ₹23.23L on ₹12L invested → multiple ≈ 1.94
    expect(r.wealthMultiple).toBeGreaterThan(1.9);
    expect(r.wealthMultiple).toBeLessThan(2.0);
  });

  it("single month SIP", () => {
    const r = calcSIP(10000, 12, 1, 0);
    // 12 months of ₹10K at 1% monthly
    expect(Math.round(r.totalInvested)).toBe(120000);
    expect(r.totalValue).toBeGreaterThan(r.totalInvested);
  });
});
