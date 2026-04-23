/**
 * Payback Period Calculator.
 * Equal cash flows: Payback = Investment / Annual Cash Flow
 */
export function calcPaybackPeriodEqual(investment, annualCashFlow) {
  if (annualCashFlow <= 0) return Infinity;
  return investment / annualCashFlow;
}

export function calcPaybackPeriodUnequal(investment, cashFlows) {
  let cumulative = 0;
  for (let i = 0; i < cashFlows.length; i++) {
    cumulative += cashFlows[i];
    if (cumulative >= investment) {
      const excessInPrior = cumulative - investment;
      return i + 1 - excessInPrior / cashFlows[i];
    }
  }
  return null; // Not recovered
}
