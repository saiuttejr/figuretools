/**
 * Profit Margin Calculator.
 * Gross Margin = (Revenue - COGS) / Revenue × 100
 * Net Margin = (Revenue - COGS - Expenses) / Revenue × 100
 */
export function calcProfitMargin(revenue, cogs, expenses = 0) {
  const grossProfit = revenue - cogs;
  const netProfit = grossProfit - expenses;
  const grossMargin = revenue > 0 ? (grossProfit / revenue) * 100 : 0;
  const netMargin = revenue > 0 ? (netProfit / revenue) * 100 : 0;
  return { grossProfit, netProfit, grossMargin, netMargin };
}
