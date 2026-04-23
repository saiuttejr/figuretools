/**
 * Home Loan Eligibility based on FOIR (Fixed Obligation to Income Ratio).
 * Max EMI = Salary × 0.5 − existingEMIs
 * Max Principal reverse-derived from EMI formula.
 */
export function calcHomeLoanEligibility(monthlySalary, existingEMIs, annualRate, tenureYears) {
  const maxEMI = monthlySalary * 0.5 - existingEMIs;
  if (maxEMI <= 0) return { maxEMI: 0, maxLoan: 0, propertyBudget: 0 };

  const r = annualRate / 12 / 100;
  const n = tenureYears * 12;
  const maxLoan = maxEMI * (Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n));
  const propertyBudget = maxLoan / 0.8;
  return { maxEMI, maxLoan, propertyBudget };
}
