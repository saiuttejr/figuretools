/**
 * Break-Even Analysis.
 * Break-even units = Fixed Costs / (Selling Price - Variable Cost per Unit)
 */
export function calcBreakEven(fixedCosts, sellingPrice, variableCost) {
  const contributionMargin = sellingPrice - variableCost;
  if (contributionMargin <= 0) return { units: Infinity, revenue: Infinity, contributionMargin: 0 };
  const units = fixedCosts / contributionMargin;
  const revenue = units * sellingPrice;
  return { units, revenue, contributionMargin };
}
