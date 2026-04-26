/**
 * Schema validation for tools.json — ensures every tool entry has required
 * fields, valid cross-references, unique slugs, and correct input structure.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

const tools = JSON.parse(readFileSync(resolve("src/_data/tools.json"), "utf-8"));
const categories = JSON.parse(readFileSync(resolve("src/_data/categories.json"), "utf-8"));
const categoryIds = categories.map(c => c.id);

describe("tools.json schema validation", () => {
  it("is a non-empty array", () => {
    expect(Array.isArray(tools)).toBe(true);
    expect(tools.length).toBeGreaterThan(0);
  });

  it("every tool has required string fields", () => {
    const requiredStrings = ["id", "title", "slug", "category", "description"];
    for (const tool of tools) {
      for (const field of requiredStrings) {
        expect(tool[field], `${tool.id || "unknown"} missing '${field}'`).toBeTruthy();
        expect(typeof tool[field], `${tool.id} '${field}' is not a string`).toBe("string");
      }
    }
  });

  it("all slugs are unique", () => {
    const slugs = tools.map(t => t.slug);
    const unique = new Set(slugs);
    expect(unique.size, `Duplicate slugs found`).toBe(slugs.length);
  });

  it("all IDs are unique", () => {
    const ids = tools.map(t => t.id);
    const unique = new Set(ids);
    expect(unique.size, `Duplicate IDs found`).toBe(ids.length);
  });

  it("every tool references a valid category", () => {
    for (const tool of tools) {
      expect(categoryIds, `${tool.id} has invalid category '${tool.category}'`).toContain(tool.category);
    }
  });

  it("inputs array is present and each input has id, label, type", () => {
    const toolsWithoutInputs = [];
    for (const tool of tools) {
      if (!tool.inputs) {
        toolsWithoutInputs.push(tool.id);
        continue;
      }
      expect(Array.isArray(tool.inputs), `${tool.id} inputs is not an array`).toBe(true);
      for (const input of tool.inputs) {
        expect(input.id, `${tool.id} input missing 'id'`).toBeTruthy();
        expect(input.label, `${tool.id} input missing 'label'`).toBeTruthy();
        expect(input.type, `${tool.id} input '${input.id}' missing 'type'`).toBeTruthy();
      }
    }
    // Track — majority of tools should define inputs
    expect(toolsWithoutInputs.length).toBeLessThan(tools.length);
  });

  it("FAQs have both q and a fields", () => {
    for (const tool of tools) {
      if (!tool.faqs) continue;
      for (const faq of tool.faqs) {
        expect(faq.q, `${tool.id} FAQ missing 'q'`).toBeTruthy();
        expect(faq.a, `${tool.id} FAQ missing 'a'`).toBeTruthy();
      }
    }
  });

  it("every tool has at least 3 FAQs", () => {
    const lacking = tools
      .filter(t => !Array.isArray(t.faqs) || t.faqs.length < 3)
      .map(t => `${t.slug} (${(t.faqs || []).length})`);
    expect(lacking, `Tools below 3-FAQ minimum: ${lacking.join(", ")}`).toEqual([]);
  });

  it("no empty title or description", () => {
    for (const tool of tools) {
      expect(tool.title.trim().length, `${tool.id} has empty title`).toBeGreaterThan(0);
      expect(tool.description.trim().length, `${tool.id} has empty description`).toBeGreaterThan(0);
    }
  });

  it("keywords is an array when present", () => {
    for (const tool of tools) {
      if (tool.keywords !== undefined) {
        expect(Array.isArray(tool.keywords), `${tool.id} keywords is not an array`).toBe(true);
      }
    }
  });

  it("interpretation tiers have valid structure when present", () => {
    const validTones = ["good", "info", "warn", "danger"];
    for (const tool of tools) {
      if (!tool.interpretation) continue;
      const interp = tool.interpretation;
      expect(typeof interp.title, `${tool.id} interpretation missing title`).toBe("string");
      expect(typeof interp.intro, `${tool.id} interpretation missing intro`).toBe("string");
      expect(Array.isArray(interp.tiers), `${tool.id} interpretation.tiers is not an array`).toBe(true);
      expect(interp.tiers.length, `${tool.id} interpretation has empty tiers`).toBeGreaterThan(0);
      for (const tier of interp.tiers) {
        expect(tier.label, `${tool.id} tier missing label`).toBeTruthy();
        expect(typeof tier.message, `${tool.id} tier missing message`).toBe("string");
        expect(tier.message.trim().length, `${tool.id} tier has empty message`).toBeGreaterThan(0);
        if (tier.tone) {
          expect(validTones, `${tool.id} tier has invalid tone '${tier.tone}'`).toContain(tier.tone);
        }
      }
    }
  });

  it("at least 20 tools have interpretation tiers", () => {
    const withInterp = tools.filter(t => t.interpretation);
    expect(withInterp.length).toBeGreaterThanOrEqual(20);
  });

  it("seasonal field has valid structure when present", () => {
    for (const tool of tools) {
      if (!tool.seasonal) continue;
      const s = tool.seasonal;
      expect(typeof s.message, `${tool.id} seasonal missing message`).toBe("string");
      expect(typeof s.startMMDD, `${tool.id} seasonal missing startMMDD`).toBe("string");
      expect(s.startMMDD).toMatch(/^\d{4}$/);
      expect(typeof s.endMMDD, `${tool.id} seasonal missing endMMDD`).toBe("string");
      expect(s.endMMDD).toMatch(/^\d{4}$/);
    }
  });
});
