/**
 * PPF (Public Provident Fund) calculator.
 * Annual compounding with deposit at start of year.
 */
export function calcPPF(yearlyDeposit, annualRate, years) {
  const rate = annualRate / 100;
  let balance = 0;
  let totalDeposited = 0;
  let totalInterest = 0;

  for (let y = 1; y <= years; y++) {
    balance += yearlyDeposit;
    totalDeposited += yearlyDeposit;
    const interest = balance * rate;
    balance += interest;
    totalInterest += interest;
  }

  return { maturity: balance, totalDeposited, totalInterest };
}
