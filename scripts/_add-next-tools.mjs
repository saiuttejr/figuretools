import { readFileSync, writeFileSync } from 'fs';

const toolsPath = new URL('../src/_data/tools.json', import.meta.url);
const tools = JSON.parse(readFileSync(toolsPath, 'utf8'));

const newNextTools = {
  // Finance (8)
  "nps-calculator": [
    { slug: "epf-calculator", label: "Check your EPF retirement corpus" },
    { slug: "retirement-date-calculator", label: "Find your retirement date" },
    { slug: "sip-calculator", label: "Compare with equity SIP returns" }
  ],
  "gratuity-calculator": [
    { slug: "salary-calculator", label: "Calculate your in-hand salary" },
    { slug: "income-tax-calculator", label: "See your tax liability" },
    { slug: "retirement-date-calculator", label: "Find your retirement date" }
  ],
  "tds-calculator": [
    { slug: "income-tax-calculator", label: "Calculate full income tax" },
    { slug: "fd-calculator", label: "Check FD maturity & TDS impact" },
    { slug: "salary-calculator", label: "Calculate your in-hand salary" }
  ],
  "rd-calculator": [
    { slug: "fd-calculator", label: "Compare with a fixed deposit" },
    { slug: "sip-calculator", label: "Compare with SIP returns" },
    { slug: "ppf-calculator", label: "Compare with PPF (tax-free)" }
  ],
  "retirement-date-calculator": [
    { slug: "nps-calculator", label: "Estimate your NPS pension" },
    { slug: "epf-calculator", label: "Check your EPF corpus" },
    { slug: "sip-calculator", label: "Plan SIP for retirement" }
  ],
  "inflation-calculator": [
    { slug: "sip-calculator", label: "Beat inflation with equity SIPs" },
    { slug: "fd-calculator", label: "Check if FD beats inflation" },
    { slug: "cagr-calculator", label: "Calculate real growth rate" }
  ],
  "swp-calculator": [
    { slug: "sip-calculator", label: "Plan SIP to build the corpus" },
    { slug: "lumpsum-calculator", label: "Compare lumpsum growth" },
    { slug: "fd-calculator", label: "Compare with FD interest income" }
  ],
  "lumpsum-calculator": [
    { slug: "sip-calculator", label: "Compare with monthly SIP" },
    { slug: "cagr-calculator", label: "Calculate your actual growth rate" },
    { slug: "compound-interest-calculator", label: "See compounding effect" }
  ],

  // Health (8)
  "body-fat-calculator": [
    { slug: "bmi-calculator", label: "Check your BMI" },
    { slug: "ideal-weight-calculator", label: "Find your ideal weight" },
    { slug: "tdee-calculator", label: "Calculate daily calorie burn" }
  ],
  "ideal-weight-calculator": [
    { slug: "bmi-calculator", label: "Check your BMI" },
    { slug: "body-fat-calculator", label: "Estimate your body fat %" },
    { slug: "calorie-calculator", label: "Plan calories to reach target" }
  ],
  "protein-intake-calculator": [
    { slug: "macro-calculator", label: "Get full macro breakdown" },
    { slug: "calorie-calculator", label: "Calculate daily calorie needs" },
    { slug: "tdee-calculator", label: "Find your total energy expenditure" }
  ],
  "water-intake-calculator": [
    { slug: "calorie-calculator", label: "Calculate daily calorie needs" },
    { slug: "bmi-calculator", label: "Check your BMI" },
    { slug: "macro-calculator", label: "Get your macro breakdown" }
  ],
  "heart-rate-zone-calculator": [
    { slug: "pace-calculator", label: "Calculate your running pace" },
    { slug: "tdee-calculator", label: "Find your total energy expenditure" },
    { slug: "bmr-calculator", label: "Calculate basal metabolic rate" }
  ],
  "pregnancy-due-date-calculator": [
    { slug: "bmi-calculator", label: "Check your BMI" },
    { slug: "calorie-calculator", label: "Plan your calorie intake" }
  ],
  "macro-calculator": [
    { slug: "calorie-calculator", label: "Calculate daily calorie needs" },
    { slug: "protein-intake-calculator", label: "Fine-tune protein intake" },
    { slug: "tdee-calculator", label: "Find your total energy expenditure" }
  ],
  "pace-calculator": [
    { slug: "heart-rate-zone-calculator", label: "Find your heart rate zones" },
    { slug: "calorie-calculator", label: "Estimate calories burned" },
    { slug: "bmi-calculator", label: "Check your BMI" }
  ],

  // Math (6)
  "average-calculator": [
    { slug: "percentage-calculator", label: "Calculate percentages" },
    { slug: "fraction-calculator", label: "Simplify fractions" },
    { slug: "scientific-calculator", label: "Use the scientific calculator" }
  ],
  "fraction-calculator": [
    { slug: "percentage-calculator", label: "Convert to percentages" },
    { slug: "ratio-calculator", label: "Simplify ratios" },
    { slug: "average-calculator", label: "Calculate averages" }
  ],
  "square-root-calculator": [
    { slug: "scientific-calculator", label: "Use the scientific calculator" },
    { slug: "percentage-calculator", label: "Calculate percentages" },
    { slug: "number-to-words-converter", label: "Convert numbers to words" }
  ],
  "ratio-calculator": [
    { slug: "percentage-calculator", label: "Calculate percentages" },
    { slug: "fraction-calculator", label: "Simplify fractions" },
    { slug: "average-calculator", label: "Calculate averages" }
  ],
  "number-to-words-converter": [
    { slug: "scientific-calculator", label: "Use the scientific calculator" },
    { slug: "percentage-calculator", label: "Calculate percentages" }
  ],
  "scientific-calculator": [
    { slug: "number-to-words-converter", label: "Convert numbers to words" },
    { slug: "percentage-calculator", label: "Calculate percentages" },
    { slug: "fraction-calculator", label: "Simplify fractions" }
  ],

  // Business (7)
  "depreciation-calculator": [
    { slug: "roi-calculator", label: "Calculate return on investment" },
    { slug: "break-even-calculator", label: "Find your break-even point" },
    { slug: "profit-margin-calculator", label: "Calculate profit margins" }
  ],
  "payback-period-calculator": [
    { slug: "roi-calculator", label: "Calculate return on investment" },
    { slug: "break-even-calculator", label: "Find your break-even point" },
    { slug: "profit-margin-calculator", label: "Calculate profit margins" }
  ],
  "working-capital-calculator": [
    { slug: "break-even-calculator", label: "Find your break-even point" },
    { slug: "profit-margin-calculator", label: "Calculate profit margins" },
    { slug: "roi-calculator", label: "Calculate return on investment" }
  ],
  "cost-per-unit-calculator": [
    { slug: "profit-margin-calculator", label: "Calculate profit margins" },
    { slug: "break-even-calculator", label: "Find your break-even point" },
    { slug: "markup-calculator", label: "Calculate markup %" }
  ],
  "partnership-profit-split-calculator": [
    { slug: "profit-margin-calculator", label: "Calculate profit margins" },
    { slug: "roi-calculator", label: "Calculate return on investment" },
    { slug: "bill-split-calculator", label: "Split bills easily" }
  ],
  "commission-calculator": [
    { slug: "salary-calculator", label: "Calculate in-hand salary" },
    { slug: "profit-margin-calculator", label: "Calculate profit margins" },
    { slug: "percentage-calculator", label: "Calculate percentages" }
  ],
  "operating-margin-calculator": [
    { slug: "profit-margin-calculator", label: "Calculate profit margins" },
    { slug: "break-even-calculator", label: "Find your break-even point" },
    { slug: "roi-calculator", label: "Calculate return on investment" }
  ],

  // DateTime (5)
  "time-zone-converter": [
    { slug: "date-difference-calculator", label: "Calculate days between dates" },
    { slug: "work-days-calculator", label: "Count working days" },
    { slug: "countdown-calculator", label: "Set a countdown timer" }
  ],
  "work-days-calculator": [
    { slug: "date-difference-calculator", label: "Calculate days between dates" },
    { slug: "time-zone-converter", label: "Convert time zones" },
    { slug: "countdown-calculator", label: "Set a countdown timer" }
  ],
  "time-duration-calculator": [
    { slug: "date-difference-calculator", label: "Calculate days between dates" },
    { slug: "work-days-calculator", label: "Count working days" },
    { slug: "age-calculator", label: "Calculate exact age" }
  ],
  "countdown-calculator": [
    { slug: "date-difference-calculator", label: "Calculate days between dates" },
    { slug: "work-days-calculator", label: "Count working days" },
    { slug: "time-zone-converter", label: "Convert time zones" }
  ],
  "age-in-days-calculator": [
    { slug: "age-calculator", label: "Calculate exact age" },
    { slug: "date-difference-calculator", label: "Calculate days between dates" },
    { slug: "countdown-calculator", label: "Set a countdown timer" }
  ],

  // Utility (3)
  "tip-calculator": [
    { slug: "bill-split-calculator", label: "Split the bill with friends" },
    { slug: "percentage-calculator", label: "Calculate percentages" },
    { slug: "discount-calculator", label: "Calculate discounts" }
  ],
  "gold-price-calculator": [
    { slug: "gst-calculator", label: "Calculate GST on purchase" },
    { slug: "inflation-calculator", label: "Check inflation impact on gold" },
    { slug: "sip-calculator", label: "Compare gold vs SIP returns" }
  ],
  "bill-split-calculator": [
    { slug: "tip-calculator", label: "Calculate tip amount" },
    { slug: "percentage-calculator", label: "Calculate percentages" },
    { slug: "discount-calculator", label: "Calculate discounts" }
  ]
};

let updated = 0;
for (const tool of tools) {
  if (newNextTools[tool.slug] && !tool.nextTools) {
    tool.nextTools = newNextTools[tool.slug];
    updated++;
  }
}

writeFileSync(toolsPath, JSON.stringify(tools, null, 2) + '\n', 'utf8');
console.log(`Updated ${updated} tools with nextTools.`);
