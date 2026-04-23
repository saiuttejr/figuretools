/**
 * GST formula tests.
 */
import { describe, it, expect } from "vitest";
import { calcGST } from "../../../src/js/formulas/finance/gst.js";

describe("GST Calculator", () => {
  it("exclusive: adds 18% GST to ₹1000", () => {
    const r = calcGST(1000, 18, "exclusive");
    expect(r.basePrice).toBe(1000);
    expect(r.gstAmount).toBe(180);
    expect(r.totalPrice).toBe(1180);
    expect(r.cgst).toBe(90);
    expect(r.sgst).toBe(90);
  });

  it("inclusive: removes 18% GST from ₹1180", () => {
    const r = calcGST(1180, 18, "inclusive");
    expect(r.basePrice).toBeCloseTo(1000, 1);
    expect(r.gstAmount).toBeCloseTo(180, 1);
    expect(r.totalPrice).toBe(1180);
  });

  it("5% GST rate", () => {
    const r = calcGST(10000, 5, "exclusive");
    expect(r.gstAmount).toBe(500);
    expect(r.totalPrice).toBe(10500);
  });

  it("28% GST rate (luxury goods)", () => {
    const r = calcGST(50000, 28, "exclusive");
    expect(r.gstAmount).toBe(14000);
    expect(r.totalPrice).toBe(64000);
  });

  it("CGST equals SGST (intra-state)", () => {
    const r = calcGST(10000, 12, "exclusive");
    expect(r.cgst).toBe(r.sgst);
    expect(r.cgst + r.sgst).toBe(r.gstAmount);
  });
});
