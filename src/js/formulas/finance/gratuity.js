/**
 * Gratuity = (Basic × 15 × Years) / 26
 * Max exempt: ₹20,00,000
 */
export function calcGratuity(lastBasic, yearsOfService) {
  const gratuity = (lastBasic * 15 * yearsOfService) / 26;
  const maxExempt = 2000000;
  const exempt = Math.min(gratuity, maxExempt);
  const taxable = Math.max(0, gratuity - exempt);
  return { gratuity, exempt, taxable };
}
