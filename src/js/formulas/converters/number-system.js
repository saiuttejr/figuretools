/**
 * Number system conversions.
 */
export function convertBase(value, fromBase, toBase) {
  const decimal = parseInt(value, fromBase);
  if (isNaN(decimal)) return null;
  return decimal.toString(toBase).toUpperCase();
}
