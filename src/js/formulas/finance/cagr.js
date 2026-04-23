/**
 * CAGR = (EndValue/BeginValue)^(1/years) - 1
 */
export function calcCAGR(beginValue, endValue, years) {
  const cagr = (Math.pow(endValue / beginValue, 1 / years) - 1) * 100;
  const absoluteReturn = ((endValue - beginValue) / beginValue) * 100;
  return { cagr, absoluteReturn, totalGrowth: endValue - beginValue };
}
