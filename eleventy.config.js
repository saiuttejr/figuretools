const htmlmin = require("html-minifier-terser");

module.exports = function (eleventyConfig) {
  // Pass through static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });

  // Minify HTML output (includes inline JS and CSS)
  eleventyConfig.addTransform("htmlmin", async function (content) {
    if ((this.page.outputPath || "").endsWith(".html")) {
      return await htmlmin.minify(content, {
        collapseWhitespace: true,
        removeComments: true,
        minifyJS: true,
        minifyCSS: true,
      });
    }
    return content;
  });

  // Collection: all tools from JSON data files
  eleventyConfig.addCollection("tools", function (collectionApi) {
    return collectionApi.getFilteredByGlob("src/tools/*.njk");
  });

  // Filter: format Indian currency
  eleventyConfig.addFilter("inr", function (value) {
    if (value == null) return "";
    return "₹" + Number(value).toLocaleString("en-IN");
  });

  // Filter: JSON stringify for inline data
  eleventyConfig.addFilter("jsonify", function (value) {
    return JSON.stringify(value);
  });

  // Filter: date formatting
  eleventyConfig.addFilter("date", function (value, format) {
    const d = value === "now" ? new Date() : new Date(value);
    if (isNaN(d.getTime())) return "";
    if (format === "Y") return d.getFullYear().toString();
    if (format === "monyear") {
      // e.g. "Apr 2026" — short month + full year, locale-independent
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      return months[d.getMonth()] + " " + d.getFullYear();
    }
    return d.toLocaleDateString("en-IN");
  });

  // Filter: resolve a tool's effective scope ("india" | "global")
  // Tool-level `scope` overrides; otherwise falls back to category `defaultScope`; else "global".
  eleventyConfig.addFilter("toolScope", function (tool, categoriesArr) {
    if (!tool) return "global";
    if (tool.scope === "india" || tool.scope === "global") return tool.scope;
    const cat = (categoriesArr || []).find(c => c.id === tool.category);
    if (cat && (cat.defaultScope === "india" || cat.defaultScope === "global")) return cat.defaultScope;
    return "global";
  });

  // Filter: truncate text
  eleventyConfig.addFilter("truncate", function (str, len) {
    if (!str) return "";
    if (str.length <= len) return str;
    return str.substring(0, len) + "…";
  });

  // Filter: find category by id from categories array
  eleventyConfig.addFilter("findCategory", function (categoriesArr, id) {
    return categoriesArr.find(c => c.id === id);
  });

  // Filter: get unique populated categories from tools array
  eleventyConfig.addFilter("populatedCategories", function (toolsArr, categoriesArr) {
    const usedIds = [...new Set(toolsArr.map(t => t.category))];
    return categoriesArr
      .filter(c => usedIds.includes(c.id))
      .sort((a, b) => a.order - b.order);
  });

  // Filter: filter tools by category
  eleventyConfig.addFilter("byCategory", function (toolsArr, categoryId) {
    return toolsArr.filter(t => t.category === categoryId);
  });

  // Filter: drop tools flagged deemphasize:true (used for sitemap, search, counts)
  eleventyConfig.addFilter("activeTools", function (toolsArr) {
    return toolsArr.filter(t => !t.deemphasize);
  });

  // Filter: tools by category, excluding deemphasized
  eleventyConfig.addFilter("activeByCategory", function (toolsArr, categoryId) {
    return toolsArr.filter(t => t.category === categoryId && !t.deemphasize);
  });

  // Filter: filter tools by trending flag (excludes deemphasized defensively)
  eleventyConfig.addFilter("trending", function (toolsArr) {
    return toolsArr.filter(t => t.trending === true && !t.deemphasize);
  });

  // Filter: trim tools array to search-relevant fields only (excludes deemphasized)
  eleventyConfig.addFilter("searchData", function (toolsArr) {
    return toolsArr.filter(t => !t.deemphasize).map(t => ({
      title: t.title,
      shortTitle: t.shortTitle,
      slug: t.slug,
      category: t.category,
      categoryLabel: t.categoryLabel,
      description: t.description,
      keywords: t.keywords || [],
      icon: t.icon || "",
    }));
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "templates",
      data: "_data",
    },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
