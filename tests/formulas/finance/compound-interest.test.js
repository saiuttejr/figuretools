/**
 * Compound Interest formula tests.
 */
import { describe, it, expect } from "vitest";
import { calcCompoundInterest } from "../../../src/js/formulas/finance/compound-interest.js";

describe("Compound Interest Calculator", () => {
  it("calculates annual compounding (₹1L at 10% for 5 years)", () => {
    const r = calcCompoundInterest(100000, 10, 5, 1);
    expect(Math.round(r.amount)).toBe(161051);
    expect(Math.round(r.ci)).toBe(61051);
  });

  it("calculates quarterly compounding", () => {
    const r = calcCompoundInterest(100000, 10, 5, 4);
    expect(r.amount).toBeGreaterThan(161051); // quarterly > annual
    expect(Math.round(r.amount)).toBe(163862);
  });

  it("calculates monthly compounding", () => {
    const r = calcCompoundInterest(100000, 10, 5, 12);
    expect(r.amount).toBeGreaterThan(163862); // monthly > quarterly
  });

  it("CI > SI for multi-year periods", () => {
    const r = calcCompoundInterest(100000, 10, 5, 1);
    expect(r.ci).toBeGreaterThan(r.si);
  });

  it("CI equals SI for 1 year annual compounding", () => {
    const r = calcCompoundInterest(100000, 10, 1, 1);
    expect(Math.round(r.ci)).toBe(Math.round(r.si));
  });

  it("handles zero rate", () => {
    const r = calcCompoundInterest(100000, 0, 5, 1);
    expect(r.amount).toBe(100000);
    expect(r.ci).toBe(0);
  });
});
