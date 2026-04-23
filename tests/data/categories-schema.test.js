/**
 * Schema validation for categories.json.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

const categories = JSON.parse(readFileSync(resolve("src/_data/categories.json"), "utf-8"));
const tools = JSON.parse(readFileSync(resolve("src/_data/tools.json"), "utf-8"));

describe("categories.json schema validation", () => {
  it("is a non-empty array", () => {
    expect(Array.isArray(categories)).toBe(true);
    expect(categories.length).toBeGreaterThan(0);
  });

  it("every category has required fields", () => {
    const required = ["id", "label", "icon", "tagline", "description"];
    for (const cat of categories) {
      for (const field of required) {
        expect(cat[field], `Category '${cat.id}' missing '${field}'`).toBeTruthy();
      }
    }
  });

  it("all category IDs are unique", () => {
    const ids = categories.map(c => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every category has a numeric order", () => {
    for (const cat of categories) {
      expect(typeof cat.order, `${cat.id} order is not a number`).toBe("number");
    }
  });

  it("every category referenced by tools exists", () => {
    const catIds = new Set(categories.map(c => c.id));
    const usedIds = [...new Set(tools.map(t => t.category))];
    for (const id of usedIds) {
      expect(catIds.has(id), `Category '${id}' used by tools but not defined`).toBe(true);
    }
  });

  it("subcategories is an array when present", () => {
    for (const cat of categories) {
      if (cat.subcategories !== undefined) {
        expect(Array.isArray(cat.subcategories), `${cat.id} subcategories is not an array`).toBe(true);
      }
    }
  });
});
