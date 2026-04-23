/**
 * Depreciation — Straight Line Method and Written Down Value.
 * SLM: (Cost - Salvage) / Life
 * WDV: Cost × (1 - rate/100)^year
 */
export function calcDepreciationSLM(cost, salvageValue, lifeYears) {
  const annual = (cost - salvageValue) / lifeYears;
  const rate = ((cost - salvageValue) / cost / lifeYears) * 100;
  return { annual, rate };
}

export function calcDepreciationWDV(cost, rate, years) {
  let bookValue = cost;
  const schedule = [];
  for (let y = 1; y <= years; y++) {
    const depreciation = bookValue * rate / 100;
    bookValue -= depreciation;
    schedule.push({ year: y, depreciation, bookValue });
  }
  return schedule;
}
