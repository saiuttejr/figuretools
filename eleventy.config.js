module.exports = function (eleventyConfig) {
  // Pass through static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });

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
    if (format === "Y") return d.getFullYear().toString();
    return d.toLocaleDateString("en-IN");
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

  // Filter: filter tools by trending flag
  eleventyConfig.addFilter("trending", function (toolsArr) {
    return toolsArr.filter(t => t.trending === true);
  });

  // Filter: trim tools array to search-relevant fields only
  eleventyConfig.addFilter("searchData", function (toolsArr) {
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
