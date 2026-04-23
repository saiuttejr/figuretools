/**
 * SWP (Systematic Withdrawal Plan) calculator.
 * Simulates monthly withdrawals from a corpus with growth.
 */
export function calcSWP(corpus, monthlyWithdrawal, annualReturn, years) {
  const monthlyRate = annualReturn / 12 / 100;
  const totalMonths = years * 12;

  let balance = corpus;
  let totalWithdrawn = 0;
  let depleted = false;
  let depletionMonth = null;

  for (let m = 1; m <= totalMonths; m++) {
    balance = balance * (1 + monthlyRate);
    if (balance <= monthlyWithdrawal) {
      totalWithdrawn += balance;
      balance = 0;
      depleted = true;
      depletionMonth = m;
      break;
    }
    balance -= monthlyWithdrawal;
    totalWithdrawn += monthlyWithdrawal;
  }

  return { balance, totalWithdrawn, depleted, depletionMonth };
}
