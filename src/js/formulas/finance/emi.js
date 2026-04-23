/**
 * EMI (Equated Monthly Instalment) formula.
 * EMI = P × r × (1+r)^n / ((1+r)^n − 1)
 */
export function calcEMI(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  const rn = Math.pow(1 + r, months);
  return principal * r * rn / (rn - 1);
}
