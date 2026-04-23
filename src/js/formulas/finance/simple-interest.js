/**
 * Simple Interest: SI = (P × R × T) / 100
 */
export function calcSimpleInterest(principal, rate, time) {
  const si = (principal * rate * time) / 100;
  return { si, total: principal + si };
}
