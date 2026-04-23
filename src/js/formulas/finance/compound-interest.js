/**
 * Compound Interest calculation.
 * A = P × (1 + r/n)^(n×t)
 */
export function calcCompoundInterest(principal, annualRate, years, compoundingFrequency) {
  const r = annualRate / 100;
  const amount = principal * Math.pow(1 + r / compoundingFrequency, compoundingFrequency * years);
  const ci = amount - principal;
  const si = (principal * annualRate * years) / 100;
  return { amount, ci, si };
}
