/**
 * Inflation impact calculator.
 * futureCost = amount × (1 + rate/100)^years
 * presentValue = amount / (1 + rate/100)^years
 */
export function calcInflation(currentAmount, inflationRate, years) {
  const factor = Math.pow(1 + inflationRate / 100, years);
  const futureCost = currentAmount * factor;
  const presentValue = currentAmount / factor;
  const purchasingPowerLost = (1 - 1 / factor) * 100;
  return { futureCost, presentValue, purchasingPowerLost };
}
