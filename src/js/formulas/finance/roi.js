/**
 * ROI = (Gain / Initial Investment) × 100
 * Annualised ROI = (FV/IV)^(1/years) - 1
 */
export function calcROI(initialInvestment, finalValue, years) {
  const gainLoss = finalValue - initialInvestment;
  const roi = (gainLoss / initialInvestment) * 100;
  let annualisedRoi = null;
  if (years && years > 0) {
    annualisedRoi = (Math.pow(finalValue / initialInvestment, 1 / years) - 1) * 100;
  }
  return { gainLoss, roi, annualisedRoi };
}
