/**
 * Recurring Deposit calculation (quarterly compounding per Indian bank rules).
 */
export function calcRD(monthlyDeposit, annualRate, months) {
  const quarterlyRate = annualRate / 400;
  let balance = 0;

  for (let m = 1; m <= months; m++) {
    balance += monthlyDeposit;
    if (m % 3 === 0 || m === months) {
      const interest = balance * quarterlyRate;
      balance += interest;
    }
  }

  const totalDeposited = monthlyDeposit * months;
  return { maturity: balance, totalDeposited, interest: balance - totalDeposited };
}
