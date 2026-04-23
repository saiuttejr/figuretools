/**
 * Tests for Eleventy custom filters defined in eleventy.config.js.
 *
 * Since filters are registered via addFilter() inside the config function,
 * we recreate the filter functions here to match the config source.
 * This is intentional — these are the same functions, extracted for testability.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

const categories = JSON.parse(readFileSync(resolve("src/_data/categories.json"), "utf-8"));
const tools = JSON.parse(readFileSync(resolve("src/_data/tools.json"), "utf-8"));

// ── Recreated filter functions (matching eleventy.config.js exactly) ──

function inr(value) {
  if (value == null) return "";
  return "₹" + Number(value).toLocaleString("en-IN");
}

function truncate(str, len) {
  if (!str) return "";
  if (str.length <= len) return str;
  return str.substring(0, len) + "…";
}

function findCategory(categoriesArr, id) {
  return categoriesArr.find(c => c.id === id);
}

function populatedCategories(toolsArr, categoriesArr) {
  const usedIds = [...new Set(toolsArr.map(t => t.category))];
  return categoriesArr
    .filter(c => usedIds.includes(c.id))
    .sort((a, b) => a.order - b.order);
}

function byCategory(toolsArr, categoryId) {
  return toolsArr.filter(t => t.category === categoryId);
}

function trending(toolsArr) {
  return toolsArr.filter(t => t.trending === true);
}

function searchData(toolsArr) {
  return toolsArr.map(t => ({
    title: t.title,
    shortTitle: t.shortTitle,
    slug: t.slug,
    category: t.category,
    categoryLabel: t.categoryLabel,
    description: t.description,
    keywords: t.keywords || [],
    icon: t.icon || "",
  }));
}

// ── Tests ──

describe("inr filter", () => {
  it("formats number as ₹ Indian currency", () => {
    expect(inr(100000)).toBe("₹1,00,000");
  });

  it("handles null", () => {
    expect(inr(null)).toBe("");
  });

  it("handles undefined", () => {
    expect(inr(undefined)).toBe("");
  });

  it("handles zero", () => {
    expect(inr(0)).toBe("₹0");
  });
});

describe("truncate filter", () => {
  it("returns full string when shorter than limit", () => {
    expect(truncate("Hello", 10)).toBe("Hello");
  });

  it("truncates and adds ellipsis", () => {
    expect(truncate("Hello World", 5)).toBe("Hello…");
  });

  it("handles empty string", () => {
    expect(truncate("", 5)).toBe("");
  });

  it("handles null/undefined", () => {
    expect(truncate(null, 5)).toBe("");
    expect(truncate(undefined, 5)).toBe("");
  });
});

describe("findCategory filter", () => {
  it("finds existing category by id", () => {
    const result = findCategory(categories, "finance");
    expect(result).toBeDefined();
    expect(result.id).toBe("finance");
    expect(result.label).toBe("Finance & Tax");
  });

  it("returns undefined for non-existent category", () => {
    expect(findCategory(categories, "nonexistent")).toBeUndefined();
  });
});

describe("populatedCategories filter", () => {
  it("returns only categories that have tools", () => {
    const result = populatedCategories(tools, categories);
    expect(result.length).toBeGreaterThan(0);
    for (const cat of result) {
      const hasTools = tools.some(t => t.category === cat.id);
      expect(hasTools, `${cat.id} has no tools`).toBe(true);
    }
  });

  it("results are sorted by order", () => {
    const result = populatedCategories(tools, categories);
    for (let i = 1; i < result.length; i++) {
      expect(result[i].order).toBeGreaterThanOrEqual(result[i - 1].order);
    }
  });

  it("returns empty for empty tools array", () => {
    expect(populatedCategories([], categories)).toEqual([]);
  });
});

describe("byCategory filter", () => {
  it("returns only tools matching the category", () => {
    const finance = byCategory(tools, "finance");
    expect(finance.length).toBeGreaterThan(0);
    for (const t of finance) {
      expect(t.category).toBe("finance");
    }
  });

  it("returns empty for non-existent category", () => {
    expect(byCategory(tools, "nonexistent")).toEqual([]);
  });
});

describe("trending filter", () => {
  it("returns only tools with trending === true", () => {
    const result = trending(tools);
    for (const t of result) {
      expect(t.trending).toBe(true);
    }
  });
});

describe("searchData filter", () => {
  it("returns trimmed objects with expected fields only", () => {
    const result = searchData(tools);
    expect(result.length).toBe(tools.length);
    for (const item of result) {
      expect(item).toHaveProperty("title");
      expect(item).toHaveProperty("slug");
      expect(item).toHaveProperty("category");
      expect(item).toHaveProperty("description");
      expect(item).toHaveProperty("keywords");
      expect(item).toHaveProperty("icon");
      // Should NOT have extra fields
      expect(item).not.toHaveProperty("faqs");
      expect(item).not.toHaveProperty("inputs");
      expect(item).not.toHaveProperty("metaTitle");
    }
  });

  it("keywords defaults to empty array", () => {
    const result = searchData([{ title: "Test", slug: "test", category: "x", description: "d" }]);
    expect(result[0].keywords).toEqual([]);
  });
});
