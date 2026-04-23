/**
 * Fixed Deposit maturity calculation.
 * Maturity = P × (1 + r/n)^(n×t)
 */
export function calcFD(principal, annualRate, tenureMonths, compoundingFrequency) {
  const r = annualRate / 100;
  const t = tenureMonths / 12;
  const maturity = principal * Math.pow(1 + r / compoundingFrequency, compoundingFrequency * t);
  const interest = maturity - principal;
  const effectiveRate = (Math.pow(1 + r / compoundingFrequency, compoundingFrequency) - 1) * 100;
  return { maturity, interest, effectiveRate };
}
