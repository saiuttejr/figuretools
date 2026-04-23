/**
 * Working Capital = Current Assets - Current Liabilities
 * Current Ratio = Current Assets / Current Liabilities
 */
export function calcWorkingCapital(currentAssets, currentLiabilities) {
  const workingCapital = currentAssets - currentLiabilities;
  const currentRatio = currentLiabilities > 0 ? currentAssets / currentLiabilities : 0;
  return { workingCapital, currentRatio };
}
