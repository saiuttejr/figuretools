/**
 * Lumpsum investment future value.
 * FV = P × (1 + r/100)^t
 */
export function calcLumpsum(investment, annualReturn, years) {
  const futureValue = investment * Math.pow(1 + annualReturn / 100, years);
  const estimatedReturns = futureValue - investment;
  const wealthMultiple = futureValue / investment;
  return { futureValue, estimatedReturns, wealthMultiple };
}
