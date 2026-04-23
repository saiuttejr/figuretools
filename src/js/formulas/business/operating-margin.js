/**
 * Operating Margin = EBIT / Revenue × 100
 */
export function calcOperatingMargin(revenue, cogs, operatingExpenses) {
  const grossProfit = revenue - cogs;
  const ebit = grossProfit - operatingExpenses;
  const operatingMargin = revenue > 0 ? (ebit / revenue) * 100 : 0;
  const grossMargin = revenue > 0 ? (grossProfit / revenue) * 100 : 0;
  return { grossProfit, ebit, operatingMargin, grossMargin };
}
