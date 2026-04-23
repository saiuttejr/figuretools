/**
 * Commission Calculator — flat rate and tiered.
 */
export function calcFlatCommission(salesAmount, commissionRate) {
  const commission = salesAmount * commissionRate / 100;
  return { commission, net: salesAmount - commission };
}

export function calcTieredCommission(salesAmount, tiers) {
  let total = 0;
  let prev = 0;
  for (const tier of tiers) {
    const slabAmount = Math.min(salesAmount, tier.limit) - prev;
    if (slabAmount <= 0) break;
    total += slabAmount * tier.rate / 100;
    prev = tier.limit;
  }
  return total;
}
