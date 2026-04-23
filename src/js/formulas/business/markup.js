/**
 * Markup Calculator.
 * Markup % = ((Selling - Cost) / Cost) × 100
 * Margin % = ((Selling - Cost) / Selling) × 100
 */
export function calcMarkup(cost, sellingPrice) {
  const profit = sellingPrice - cost;
  const markupPct = (profit / cost) * 100;
  const marginPct = (profit / sellingPrice) * 100;
  return { profit, markupPct, marginPct };
}

export function sellingPriceFromMarkup(cost, markupPct) {
  return cost * (1 + markupPct / 100);
}
