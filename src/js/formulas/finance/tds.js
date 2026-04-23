/**
 * TDS (Tax Deducted at Source) rates by section.
 */
const TDS_RATES = {
  "194A": 10,
  "194I": 10,
  "194J": 10,
  "194H": 5,
  "194C": 1,
};

export function calcTDS(amount, incomeType, hasPAN) {
  const rate = hasPAN ? (TDS_RATES[incomeType] || 10) : 20;
  const tds = amount * rate / 100;
  return { tds, net: amount - tds, rate };
}
