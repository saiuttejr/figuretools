/**
 * Indian Income Tax computation — pure functions, no DOM.
 *
 * Public API:
 *   calcSlabTax(taxableIncome, slabs)
 *   calcHRA(basicAnnual, hraReceived, rentPaid, isMetro)
 *   calcSurcharge(tax, taxableIncome, regime, config)
 *   calcCess(tax, surcharge, config)
 *   apply87ARebate(baseTax, taxableIncome, regime, config) -> rebate amount
 *   computeRegime(input, fyConfig, common) -> full breakdown
 *   compareRegimes(input, fyConfig, common) -> { old, new, winner, savings }
 */

export function calcSlabTax(taxableIncome, slabs) {
  let tax = 0;
  let prev = 0;
  for (const slab of slabs) {
    if (taxableIncome <= prev) break;
    const taxable = Math.min(taxableIncome, slab.limit) - prev;
    tax += (taxable * slab.rate) / 100;
    prev = slab.limit;
  }
  return tax;
}

export function calcHRA(basicAnnual, hraReceived, rentPaid, isMetro) {
  if (!hraReceived || !rentPaid) return 0;
  const a = hraReceived;
  const b = (isMetro ? 0.5 : 0.4) * basicAnnual;
  const c = Math.max(0, rentPaid - 0.1 * basicAnnual);
  return Math.min(a, b, c);
}

/**
 * Pick surcharge rate (%) by income band for a given regime.
 * Bands defined in common.surchargeBandsOld / surchargeBandsNew (thresholdLakh).
 * Returns 0 if income is at/below the lowest threshold.
 */
function pickSurchargeRate(taxableIncome, regime, common) {
  const bands =
    regime === "new" ? common.surchargeBandsNew : common.surchargeBandsOld;
  let rate = 0;
  for (const band of bands) {
    if (taxableIncome > band.thresholdLakh * 100000) rate = band.rate;
  }
  return rate;
}

/**
 * Surcharge with marginal-relief cap: surcharge cannot push total above
 * the surcharge-free tax + (income - threshold).
 */
export function calcSurcharge(tax, taxableIncome, regime, common) {
  const rate = pickSurchargeRate(taxableIncome, regime, common);
  if (rate === 0) return 0;
  let surcharge = (tax * rate) / 100;

  if (common && common.marginalReliefEnabled) {
    // Find threshold (lakhs) just crossed
    const bands =
      regime === "new" ? common.surchargeBandsNew : common.surchargeBandsOld;
    let crossed = 0;
    for (const band of bands) {
      if (taxableIncome > band.thresholdLakh * 100000) {
        crossed = band.thresholdLakh * 100000;
      }
    }
    if (crossed > 0) {
      const excess = taxableIncome - crossed;
      // Tax at exactly the threshold would have surcharge of previous band
      const prevBands = bands.filter((b) => b.thresholdLakh * 100000 < crossed);
      const prevRate = prevBands.length
        ? prevBands[prevBands.length - 1].rate
        : 0;
      const surchargeAtThreshold = (tax * prevRate) / 100;
      const maxAllowed = surchargeAtThreshold + excess;
      if (surcharge > maxAllowed) surcharge = Math.max(0, maxAllowed);
    }
  }
  return surcharge;
}

export function calcCess(tax, surcharge, common) {
  const rate = (common && common.cessRate) || 4;
  return ((tax + surcharge) * rate) / 100;
}

/**
 * 87A rebate amount (does NOT subtract — caller does).
 * Special-rate income (LTCG/STCG) is excluded from the rebate calc.
 */
export function apply87ARebate(baseTax, taxableIncome, regime, fyConfig) {
  const limit =
    regime === "new" ? fyConfig.newRebateLimit : fyConfig.oldRebateLimit;
  const max =
    regime === "new" ? fyConfig.newRebateMax : fyConfig.oldRebateMax;
  if (taxableIncome <= limit) return Math.min(baseTax, max);
  return 0;
}

/**
 * Capital-gains tax (post-23-Jul-2024 rules, listed equity STT-paid).
 * LTCG: flat ltcgRate above ltcgExemption.
 * STCG: flat stcgRate.
 */
function calcCapGainsTax(ltcg, stcg, common) {
  const cg = (common && common.capGains) || {};
  const ltcgRate = cg.ltcgRate || 0;
  const ltcgExemption = cg.ltcgExemption || 0;
  const stcgRate = cg.stcgRate || 0;
  const ltcgTaxable = Math.max(0, (ltcg || 0) - ltcgExemption);
  const ltcgTax = (ltcgTaxable * ltcgRate) / 100;
  const stcgTax = ((stcg || 0) * stcgRate) / 100;
  return { ltcgTax, stcgTax, total: ltcgTax + stcgTax };
}

/**
 * Compute tax for one regime end-to-end.
 *
 * input: {
 *   regime: "old" | "new",
 *   gross, basicAnnual, hraReceived, rentPaid, isMetro,
 *   sec80C, sec80D, nps, otherDed,
 *   homeLoanInterest,    // 24(b), old regime only, capped
 *   stdDedOverride,      // optional
 *   ltcg, stcg           // capital gains (taxed at special rates)
 * }
 */
export function computeRegime(input, fyConfig, common) {
  const regime = input.regime;
  const gross = Math.max(0, input.gross || 0);
  const basicAnnual = input.basicAnnual || 0;
  const hraReceived = input.hraReceived || 0;
  const rentPaid = input.rentPaid || 0;
  const isMetro = !!input.isMetro;
  const sec80C = Math.min(input.sec80C || 0, common.section80C_cap);
  const sec80D = Math.min(input.sec80D || 0, common.section80D_cap);
  const nps = Math.min(input.nps || 0, common.section80CCD1B_cap);
  const otherDed = Math.max(0, input.otherDed || 0);
  const homeLoanInterest = Math.min(
    Math.max(0, input.homeLoanInterest || 0),
    common.section24b_cap
  );
  const ltcg = Math.max(0, input.ltcg || 0);
  const stcg = Math.max(0, input.stcg || 0);

  const stdDed =
    typeof input.stdDedOverride === "number"
      ? input.stdDedOverride
      : regime === "new"
        ? fyConfig.newStdDeduction
        : fyConfig.oldStdDeduction;

  let hraExemption = 0;
  let totalDeductions = stdDed;

  if (regime === "old") {
    hraExemption = calcHRA(basicAnnual, hraReceived, rentPaid, isMetro);
    totalDeductions =
      stdDed + hraExemption + sec80C + sec80D + nps + otherDed + homeLoanInterest;
  }

  const taxable = Math.max(0, gross - totalDeductions);
  const baseTax = calcSlabTax(taxable, regime === "new" ? fyConfig.newSlabs : fyConfig.oldSlabs);
  const rebate = apply87ARebate(baseTax, taxable, regime, fyConfig);
  const taxAfterRebate = Math.max(0, baseTax - rebate);

  // Capital gains taxed at special rates (no slab, no 87A)
  const cg = calcCapGainsTax(ltcg, stcg, common);

  // Surcharge applies to combined slab + special-rate tax, but capped for cap gains
  const slabSurcharge = calcSurcharge(taxAfterRebate, taxable, regime, common);
  // For capital gains portion, cap surcharge rate at common.capGains.surchargeCap
  const cgSurchargeRateRaw = pickSurchargeRate(taxable + ltcg + stcg, regime, common);
  const cgSurchargeRate = Math.min(
    cgSurchargeRateRaw,
    (common.capGains && common.capGains.surchargeCap) || cgSurchargeRateRaw
  );
  const cgSurcharge = (cg.total * cgSurchargeRate) / 100;
  const surcharge = slabSurcharge + cgSurcharge;

  const cess = calcCess(taxAfterRebate + cg.total, surcharge, common);
  const totalTax = Math.round(taxAfterRebate + cg.total + surcharge + cess);

  return {
    regime,
    gross,
    stdDed,
    hraExemption,
    sec80C: regime === "old" ? sec80C : 0,
    sec80D: regime === "old" ? sec80D : 0,
    nps: regime === "old" ? nps : 0,
    otherDed: regime === "old" ? otherDed : 0,
    homeLoanInterest: regime === "old" ? homeLoanInterest : 0,
    totalDeductions,
    taxable,
    baseTax,
    rebate,
    taxAfterRebate,
    ltcg,
    stcg,
    ltcgTax: cg.ltcgTax,
    stcgTax: cg.stcgTax,
    surcharge,
    cess,
    totalTax,
  };
}

export function compareRegimes(input, fyConfig, common) {
  const oldR = computeRegime({ ...input, regime: "old" }, fyConfig, common);
  const newR = computeRegime({ ...input, regime: "new" }, fyConfig, common);
  const savings = Math.abs(oldR.totalTax - newR.totalTax);
  let winner;
  if (oldR.totalTax < newR.totalTax) winner = "old";
  else if (newR.totalTax < oldR.totalTax) winner = "new";
  else winner = "tie";
  return { old: oldR, new: newR, winner, savings };
}