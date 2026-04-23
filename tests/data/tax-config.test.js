/**
 * Validation for taxConfig.json — ensures proper structure and data integrity.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

const taxConfig = JSON.parse(readFileSync(resolve("src/_data/taxConfig.json"), "utf-8"));

describe("taxConfig.json data integrity", () => {
  it("has required fiscal years", () => {
    expect(taxConfig).toHaveProperty("2025-26");
    expect(taxConfig).toHaveProperty("2026-27");
  });

  for (const fy of ["2025-26", "2026-27"]) {
    describe(`FY ${fy}`, () => {
      const config = taxConfig[fy];

      it("has both old and new regime slabs", () => {
        expect(config.oldSlabs).toBeDefined();
        expect(config.newSlabs).toBeDefined();
        expect(Array.isArray(config.oldSlabs)).toBe(true);
        expect(Array.isArray(config.newSlabs)).toBe(true);
      });

      it("has standard deduction values", () => {
        expect(typeof config.oldStdDeduction).toBe("number");
        expect(typeof config.newStdDeduction).toBe("number");
        expect(config.oldStdDeduction).toBeGreaterThan(0);
        expect(config.newStdDeduction).toBeGreaterThan(0);
      });

      it("has rebate configuration", () => {
        expect(typeof config.oldRebateLimit).toBe("number");
        expect(typeof config.oldRebateMax).toBe("number");
        expect(typeof config.newRebateLimit).toBe("number");
        expect(typeof config.newRebateMax).toBe("number");
      });

      it("slab limits are in ascending order", () => {
        for (const slabs of [config.oldSlabs, config.newSlabs]) {
          for (let i = 1; i < slabs.length; i++) {
            expect(slabs[i].limit, `Slab ${i} limit not ascending`).toBeGreaterThan(slabs[i - 1].limit);
          }
        }
      });

      it("slab rates are between 0 and 100", () => {
        for (const slabs of [config.oldSlabs, config.newSlabs]) {
          for (const slab of slabs) {
            expect(slab.rate).toBeGreaterThanOrEqual(0);
            expect(slab.rate).toBeLessThanOrEqual(100);
          }
        }
      });

      it("first slab starts at 0% rate", () => {
        expect(config.oldSlabs[0].rate).toBe(0);
        expect(config.newSlabs[0].rate).toBe(0);
      });
    });
  }
});
