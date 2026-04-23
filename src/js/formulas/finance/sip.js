/**
 * SIP (Systematic Investment Plan) returns with optional annual step-up.
 */
export function calcSIP(monthly, annualReturn, years, stepUpPercent = 0) {
  const monthlyRate = annualReturn / 12 / 100;
  let totalInvested = 0;
  let totalValue = 0;
  let currentMonthly = monthly;

  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      totalValue = (totalValue + currentMonthly) * (1 + monthlyRate);
      totalInvested += currentMonthly;
    }
    currentMonthly = currentMonthly * (1 + stepUpPercent / 100);
  }

  return {
    totalInvested,
    totalValue,
    totalReturns: totalValue - totalInvested,
    wealthMultiple: totalInvested > 0 ? totalValue / totalInvested : 0,
  };
}
