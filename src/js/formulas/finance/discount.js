/**
 * Discount calculator with optional stacked second discount.
 */
export function calcDiscount(originalPrice, discountPercent, secondDiscount = 0) {
  const afterFirst = originalPrice * (1 - discountPercent / 100);
  const finalPrice = afterFirst * (1 - secondDiscount / 100);
  const totalSavings = originalPrice - finalPrice;
  const effectiveDiscount = originalPrice > 0 ? (totalSavings / originalPrice) * 100 : 0;
  return { afterFirst, finalPrice, totalSavings, effectiveDiscount };
}
