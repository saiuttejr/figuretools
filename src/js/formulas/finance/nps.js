/**
 * NPS (National Pension System) calculator.
 * FV of annuity due for monthly contributions.
 */
export function calcNPS(monthlyContribution, currentAge, retirementAge, annualReturn, annuityPercent) {
  const months = (retirementAge - currentAge) * 12;
  const monthlyRate = annualReturn / 1200;

  const corpus = monthlyRate > 0
    ? monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate)
    : monthlyContribution * months;

  const lumpSum = corpus * (1 - annuityPercent / 100);
  const annuityCorpus = corpus * (annuityPercent / 100);
  const monthlyPension = (annuityCorpus * 0.06) / 12;

  return { corpus, lumpSum, annuityCorpus, monthlyPension };
}
