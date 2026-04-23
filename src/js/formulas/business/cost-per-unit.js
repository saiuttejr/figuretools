/**
 * Cost Per Unit = Total Cost / Number of Units
 */
export function calcCostPerUnit(fixedCosts, variableCosts, units) {
  const totalCost = fixedCosts + variableCosts;
  const costPerUnit = units > 0 ? totalCost / units : 0;
  const variablePerUnit = units > 0 ? variableCosts / units : 0;
  const fixedPerUnit = units > 0 ? fixedCosts / units : 0;
  return { totalCost, costPerUnit, variablePerUnit, fixedPerUnit };
}
