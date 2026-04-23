/**
 * Partnership Profit Split by capital ratio.
 */
export function calcPartnershipSplit(totalProfit, capitalShares) {
  const totalCapital = capitalShares.reduce((s, c) => s + c, 0);
  if (totalCapital === 0) return capitalShares.map(() => 0);
  return capitalShares.map(c => totalProfit * c / totalCapital);
}
