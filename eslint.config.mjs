import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    files: ["src/js/**/*.js"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "script",
      globals: {
        window: "readonly",
        document: "readonly",
        console: "readonly",
        navigator: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        requestAnimationFrame: "readonly",
        cancelAnimationFrame: "readonly",
        URLSearchParams: "readonly",
        Event: "readonly",
        MutationObserver: "readonly",
        ResizeObserver: "readonly",
        IntersectionObserver: "readonly",
        HTMLElement: "readonly",
        // Project globals
        FT: "readonly",
        formatINR: "readonly",
        formatCurrency: "readonly",
        formatNumber: "readonly",
        getNum: "readonly",
        getVal: "readonly",
        setResult: "readonly",
        show: "readonly",
        hide: "readonly",
        validateNum: "readonly",
        clearErrors: "readonly",
        buildShareURL: "readonly",
        restoreFromURL: "readonly",
        initShareButtons: "readonly",
        initResetButton: "readonly",
        initSliderSync: "readonly",
        initAutoCalc: "readonly",
        applyDefaults: "readonly",
        animateValue: "readonly",
        showResults: "readonly",
        scrollToResults: "readonly",
        initInfoTabs: "readonly",
        createCalculator: "readonly",
        escapeHtml: "readonly",
        toolDefaults: "readonly",
      },
    },
    rules: {
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "no-undef": "error",
      "no-redeclare": "error",
      eqeqeq: "off", // too many == null checks in IIFE pattern
    },
  },
  {
    files: ["src/js/formulas/**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
    },
    rules: {
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    },
  },
  {
    files: ["src/_data/**/*.js", "eleventy.config.js"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "commonjs",
      globals: {
        module: "readonly",
        require: "readonly",
        __dirname: "readonly",
      },
    },
  },
  {
    files: ["src/static/sw.js", "src/static/**/sw.js"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "script",
      globals: {
        self: "readonly",
        caches: "readonly",
        fetch: "readonly",
        Request: "readonly",
        Response: "readonly",
        URL: "readonly",
        console: "readonly",
      },
    },
  },
  {
    ignores: ["_site/**", "node_modules/**", "deprecated/**", "tests/**", "scripts/**"],
  },
];
