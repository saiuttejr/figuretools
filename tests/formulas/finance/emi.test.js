/**
 * EMI formula tests — verified against standard financial calculator values.
 */
import { describe, it, expect } from "vitest";
import { calcEMI } from "../../../src/js/formulas/finance/emi.js";

describe("EMI Calculator", () => {
  it("calculates standard home loan EMI (₹50L at 8.5% for 20 years)", () => {
    expect(Math.round(calcEMI(5000000, 8.5, 240))).toBe(43391);
  });

  it("calculates car loan EMI (₹10L at 9% for 5 years)", () => {
    expect(Math.round(calcEMI(1000000, 9, 60))).toBe(20758);
  });

  it("calculates personal loan EMI (₹3L at 14% for 3 years)", () => {
    expect(Math.round(calcEMI(300000, 14, 36))).toBe(10253);
  });

  it("handles zero interest rate", () => {
    expect(calcEMI(120000, 0, 12)).toBe(10000);
  });

  it("calculates total payment and interest correctly", () => {
    const emi = calcEMI(5000000, 8.5, 240);
    expect(Math.round(emi * 240)).toBe(10413879);
    expect(Math.round(emi * 240 - 5000000)).toBe(5413879);
  });

  it("handles very small loan (₹1000 at 10% for 1 year)", () => {
    expect(Math.round(calcEMI(1000, 10, 12))).toBe(88);
  });

  it("handles high interest rate (36%)", () => {
    expect(Math.round(calcEMI(100000, 36, 12))).toBe(10046);
  });

  it("EMI is always positive for positive inputs", () => {
    expect(calcEMI(500000, 12, 60)).toBeGreaterThan(0);
  });
});
