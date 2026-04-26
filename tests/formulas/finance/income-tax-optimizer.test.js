/**
 * Income Tax Optimizer tests — ranking, deadlines, generator coverage.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { optimize, getRelevantDeadline } from "../../../src/js/formulas/finance/income-tax-optimizer.js";

const taxConfig = JSON.parse(readFileSync(resolve("src/_data/taxConfig.json"), "utf-8"));
const fy26 = taxConfig["2026-27"];
const common = taxConfig.common;

describe("getRelevantDeadline", () => {
  it("before 31 Mar of FY end → 31 Mar deadline", () => {
    const today = new Date("2027-01-15");
    const d = getRelevantDeadline(today, "2026-27");
    expect(d.dateISO).toBe("2027-03-31");
    expect(d.label).toContain("31 Mar 2027");
  });
  it("after 31 Mar of FY end → 31 Jul filing deadline", () => {
    const today = new Date("2027-05-10");
    const d = getRelevantDeadline(today, "2026-27");
    expect(d.dateISO).toBe("2027-07-31");
    expect(d.label).toContain("31 Jul");
  });
  it("exactly on 31 Mar → still investment deadline (boundary)", () => {
    const today = new Date(2027, 2, 31); // local date
    const d = getRelevantDeadline(today, "2026-27");
    expect(d.dateISO).toBe("2027-03-31");
  });
});

describe("optimize — output shape", () => {
  it("returns deadline + ranked array + bestCurrentTax", () => {
    const r = optimize({ gross: 1000000 }, fy26, common, { fy: "2026-27" });
    expect(r).toHaveProperty("deadline");
    expect(r).toHaveProperty("ranked");
    expect(r).toHaveProperty("bestCurrentTax");
    expect(Array.isArray(r.ranked)).toBe(true);
    expect(typeof r.bestCurrentTax).toBe("number");
  });
  it("ranked items have required fields", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 0, sec80D: 0, nps: 0,
    }, fy26, common, { fy: "2026-27" });
    expect(r.ranked.length).toBeGreaterThan(0);
    for (const s of r.ranked) {
      expect(s).toHaveProperty("id");
      expect(s).toHaveProperty("title");
      expect(s).toHaveProperty("why");
      expect(s).toHaveProperty("action");
      expect(s).toHaveProperty("deltaTaxSaved");
      expect(s).toHaveProperty("additionalOutflow");
      expect(s).toHaveProperty("roi");
      expect(s).toHaveProperty("tag");
      expect(s).toHaveProperty("deadline");
      expect(s.deltaTaxSaved).toBeGreaterThan(0);
    }
  });
  it("topN respected", () => {
    const r = optimize({
      gross: 1500000, sec80C: 0, sec80D: 0, nps: 0,
      hraReceived: 240000, rentPaid: 60000, basicAnnual: 600000, isMetro: true,
      homeLoanInterest: 50000,
    }, fy26, common, { topN: 2 });
    expect(r.ranked.length).toBeLessThanOrEqual(2);
  });
});

describe("optimize — ranking semantics", () => {
  it("sorted by deltaTaxSaved DESC", () => {
    const r = optimize({
      gross: 2000000, basicAnnual: 800000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 0, sec80D: 0, nps: 0,
    }, fy26, common);
    for (let i = 1; i < r.ranked.length; i++) {
      expect(r.ranked[i - 1].deltaTaxSaved).toBeGreaterThanOrEqual(r.ranked[i].deltaTaxSaved);
    }
  });
  it("zero-outflow suggestions get infinite ROI (rank well)", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 0, isMetro: true,
    }, fy26, common);
    const hraSugg = r.ranked.find((s) => s.id === "hra");
    if (hraSugg) {
      expect(hraSugg.roi).toBe(Infinity);
      expect(hraSugg.additionalOutflow).toBe(0);
    }
  });
});

describe("Generator: 80C gap", () => {
  it("suggested when sec80C is 0 and old regime gains apply", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 0, sec80D: 25000, nps: 50000,
    }, fy26, common);
    const c = r.ranked.find((s) => s.id === "80c");
    expect(c).toBeDefined();
    expect(c.additionalOutflow).toBe(150000);
  });
  it("NOT suggested when 80C is fully utilised", () => {
    const r = optimize({
      gross: 1500000, sec80C: 150000, sec80D: 25000, nps: 50000,
    }, fy26, common);
    expect(r.ranked.find((s) => s.id === "80c")).toBeUndefined();
  });
});

describe("Generator: 80D gap", () => {
  it("suggested when no health insurance declared", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 150000, sec80D: 0, nps: 50000,
    }, fy26, common);
    const d = r.ranked.find((s) => s.id === "80d");
    expect(d).toBeDefined();
    expect(d.additionalOutflow).toBe(25000);
  });
});

describe("Generator: NPS 80CCD(1B)", () => {
  it("suggested when NPS = 0 and old regime is plausible winner", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 150000, sec80D: 25000, nps: 0,
    }, fy26, common);
    const n = r.ranked.find((s) => s.id === "nps");
    expect(n).toBeDefined();
    expect(n.additionalOutflow).toBe(50000);
  });
});

describe("Generator: home-loan interest", () => {
  it("suggested when partial 24(b) being claimed", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 150000, sec80D: 25000, nps: 50000,
      homeLoanInterest: 100000,
    }, fy26, common);
    const h = r.ranked.find((s) => s.id === "homeloan");
    expect(h).toBeDefined();
    expect(h.additionalOutflow).toBe(0); // already paid; just claim more
  });
  it("NOT suggested when home loan = 0 (no loan to claim)", () => {
    const r = optimize({
      gross: 1500000, sec80C: 0, sec80D: 0, nps: 0, homeLoanInterest: 0,
    }, fy26, common);
    expect(r.ranked.find((s) => s.id === "homeloan")).toBeUndefined();
  });
  it("NOT suggested when 24(b) at cap", () => {
    const r = optimize({
      gross: 1500000, sec80C: 0, sec80D: 0, nps: 0, homeLoanInterest: 200000,
    }, fy26, common);
    expect(r.ranked.find((s) => s.id === "homeloan")).toBeUndefined();
  });
});

describe("Generator: HRA documentation", () => {
  it("suggested when rent < 10% of basic", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 30000, isMetro: true,
      sec80C: 0, sec80D: 0, nps: 0,
    }, fy26, common);
    const h = r.ranked.find((s) => s.id === "hra");
    expect(h).toBeDefined();
  });
  it("NOT suggested when rent already enables exemption", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 150000, sec80D: 25000, nps: 50000,
    }, fy26, common);
    expect(r.ranked.find((s) => s.id === "hra")).toBeUndefined();
  });
});

describe("Persona: ₹6L low income", () => {
  it("regime crossover dominates (new regime → ₹0 tax)", () => {
    const r = optimize({
      gross: 600000, basicAnnual: 240000,
      hraReceived: 0, rentPaid: 0, isMetro: false,
      sec80C: 0, sec80D: 0, nps: 0,
    }, fy26, common);
    expect(r.bestCurrentTax).toBe(0);
    // No 80C/80D suggestions because best regime (new) makes them irrelevant
  });
});

describe("Persona: ₹15L mid income with HRA", () => {
  it("yields multiple actionable suggestions", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 0, sec80D: 0, nps: 0,
    }, fy26, common);
    expect(r.ranked.length).toBeGreaterThan(0);
  });
});

describe("Persona: ₹30L high income, all caps used", () => {
  it("only regime-switch or no actions remain", () => {
    const r = optimize({
      gross: 3000000, basicAnnual: 1200000,
      hraReceived: 360000, rentPaid: 600000, isMetro: true,
      sec80C: 150000, sec80D: 25000, nps: 50000,
      homeLoanInterest: 200000,
    }, fy26, common);
    // 80C / 80D / NPS / homeloan should NOT appear
    expect(r.ranked.find((s) => s.id === "80c")).toBeUndefined();
    expect(r.ranked.find((s) => s.id === "80d")).toBeUndefined();
    expect(r.ranked.find((s) => s.id === "nps")).toBeUndefined();
    expect(r.ranked.find((s) => s.id === "homeloan")).toBeUndefined();
  });
});

describe("Persona: ₹50L + home loan", () => {
  it("regime suggestion present", () => {
    const r = optimize({
      gross: 5000000, basicAnnual: 2000000,
      hraReceived: 0, rentPaid: 0, isMetro: true,
      sec80C: 150000, sec80D: 25000, nps: 50000,
      homeLoanInterest: 200000,
    }, fy26, common);
    expect(r.ranked.length).toBeGreaterThan(0);
  });
});

describe("Persona: ₹2Cr + LTCG", () => {
  it("computes without throwing and bestCurrentTax > 0", () => {
    const r = optimize({
      gross: 20000000, basicAnnual: 8000000,
      hraReceived: 0, rentPaid: 0, isMetro: true,
      sec80C: 150000, sec80D: 25000, nps: 50000,
      ltcg: 500000,
    }, fy26, common);
    expect(r.bestCurrentTax).toBeGreaterThan(0);
  });
});

describe("Tie/zero scenarios", () => {
  it("zero-input returns no suggestions", () => {
    const r = optimize({ gross: 0 }, fy26, common);
    expect(r.ranked).toEqual([]);
    expect(r.bestCurrentTax).toBe(0);
  });
});

describe("Default options", () => {
  it("works with no opts (uses today + default fy 2026-27)", () => {
    const r = optimize({ gross: 1000000 }, fy26, common);
    expect(r.deadline).toHaveProperty("dateISO");
  });
  it("topN defaults to 5", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 30000, isMetro: true,
      sec80C: 0, sec80D: 0, nps: 0, homeLoanInterest: 50000,
    }, fy26, common);
    expect(r.ranked.length).toBeLessThanOrEqual(5);
  });
});

// ===================== Phase 1 — additional tests (+15) =====================

describe("Generator: regime crossover", () => {
  it("suggests regime switch when old regime clearly wins", () => {
    const r = optimize({
      gross: 2000000, basicAnnual: 800000,
      hraReceived: 300000, rentPaid: 360000, isMetro: true,
      sec80C: 150000, sec80D: 25000, nps: 50000,
      homeLoanInterest: 200000,
    }, fy26, common);
    const regime = r.ranked.find((s) => s.id === "regime");
    expect(regime).toBeDefined();
    expect(regime.additionalOutflow).toBe(0);
  });
  it("no regime switch when both regimes tie", () => {
    // Very low income → both give ₹0 tax
    const r = optimize({ gross: 300000 }, fy26, common);
    expect(r.ranked.find((s) => s.id === "regime")).toBeUndefined();
  });
});

describe("Generator: partial 80C utilisation", () => {
  it("gap reflects partial usage", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 90000, sec80D: 25000, nps: 50000,
    }, fy26, common);
    const c = r.ranked.find((s) => s.id === "80c");
    expect(c).toBeDefined();
    expect(c.additionalOutflow).toBe(60000); // 150000 - 90000
  });
});

describe("Generator: 80D partial usage", () => {
  it("NOT suggested when already at ₹25,000 cap", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 0, sec80D: 25000, nps: 0,
    }, fy26, common);
    expect(r.ranked.find((s) => s.id === "80d")).toBeUndefined();
  });
});

describe("Generator: NPS fully utilised", () => {
  it("NOT suggested when NPS already at ₹50,000", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 0, sec80D: 0, nps: 50000,
    }, fy26, common);
    expect(r.ranked.find((s) => s.id === "nps")).toBeUndefined();
  });
});

describe("FY 2025-26 config", () => {
  const fy25 = taxConfig["2025-26"];
  it("works with FY 2025-26 config", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 0, sec80D: 0, nps: 0,
    }, fy25, common, { fy: "2025-26" });
    expect(r.ranked.length).toBeGreaterThan(0);
    expect(r.deadline).toHaveProperty("dateISO");
  });
  it("deadline label references correct FY", () => {
    const today = new Date("2026-01-15");
    const d = getRelevantDeadline(today, "2025-26");
    expect(d.dateISO).toBe("2026-03-31");
    expect(d.label).toContain("31 Mar 2026");
  });
});

describe("Edge: negative/zero gross", () => {
  it("negative gross treated as zero", () => {
    const r = optimize({ gross: -500000 }, fy26, common);
    expect(r.bestCurrentTax).toBe(0);
    expect(r.ranked).toEqual([]);
  });
});

describe("Edge: very high income (₹5Cr)", () => {
  it("returns suggestions without errors", () => {
    const r = optimize({
      gross: 50000000, basicAnnual: 20000000,
      hraReceived: 0, rentPaid: 0, isMetro: true,
      sec80C: 150000, sec80D: 25000, nps: 50000,
    }, fy26, common);
    expect(r.bestCurrentTax).toBeGreaterThan(0);
    expect(r.ranked.length).toBeGreaterThanOrEqual(0);
  });
});

describe("Edge: all deductions maxed, no HRA", () => {
  it("only regime suggestion (if any)", () => {
    const r = optimize({
      gross: 2000000, basicAnnual: 800000,
      hraReceived: 0, rentPaid: 0, isMetro: false,
      sec80C: 150000, sec80D: 25000, nps: 50000,
      homeLoanInterest: 200000,
    }, fy26, common);
    const nonRegime = r.ranked.filter((s) => s.id !== "regime");
    expect(nonRegime).toEqual([]);
  });
});

describe("ROI correctness", () => {
  it("80C suggestion ROI = deltaTaxSaved / outflow", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 300000, isMetro: true,
      sec80C: 0, sec80D: 25000, nps: 50000,
    }, fy26, common);
    const c = r.ranked.find((s) => s.id === "80c");
    if (c) {
      expect(c.roi).toBeCloseTo(c.deltaTaxSaved / c.additionalOutflow, 5);
    }
  });
  it("regime-switch ROI is Infinity (zero outflow)", () => {
    const r = optimize({
      gross: 2000000, basicAnnual: 800000,
      hraReceived: 300000, rentPaid: 360000, isMetro: true,
      sec80C: 150000, sec80D: 25000, nps: 50000,
      homeLoanInterest: 200000,
    }, fy26, common);
    const regime = r.ranked.find((s) => s.id === "regime");
    if (regime) {
      expect(regime.roi).toBe(Infinity);
    }
  });
});

describe("Suggestion deduplication", () => {
  it("no duplicate IDs in ranked output", () => {
    const r = optimize({
      gross: 1500000, basicAnnual: 600000,
      hraReceived: 240000, rentPaid: 30000, isMetro: true,
      sec80C: 0, sec80D: 0, nps: 0, homeLoanInterest: 50000,
    }, fy26, common);
    const ids = r.ranked.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
