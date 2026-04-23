/**
 * Income Tax Optimizer — ranked, prescriptive suggestions to cut next year's tax.
 *
 * Pure functions, no DOM. Single public export: `optimize(input, fyConfig, common, opts?)`.
 *
 * Returns { ranked, deadline } where:
 *   ranked: Array<{ id, title, why, action, deltaTaxSaved, additionalOutflow, roi, tag, deadline }>
 *   deadline: { label, dateISO } — most pressing relevant deadline
 *
 * Sorting: deltaTaxSaved DESC, roi DESC, then deterministic id order.
 * Top N capped (default 5).
 */

import { compareRegimes, computeRegime } from "./income-tax.js";

const FY_END_DAY = 31;
const FY_END_MONTH = 3; // March
const FILING_DEFAULT_MONTH = 7; // July
const FILING_DEFAULT_DAY = 31;

function fyEndYear(fy) {
  // "2026-27" → 2027 (calendar year 31-Mar-2027)
  return Number(fy.split("-")[0]) + 1;
}

function isoDate(year, monthIndexZeroBased, day) {
  const m = String(monthIndexZeroBased + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

/**
 * Pick the most pressing relevant deadline given today's date.
 * Returns "31 Mar YYYY" if before that, else "31 Jul YYYY".
 */
export function getRelevantDeadline(today, fy) {
  const fyEnd = fyEndYear(fy);
  const fyEndDate = new Date(fyEnd, FY_END_MONTH - 1, FY_END_DAY);
  if (today <= fyEndDate) {
    return {
      label: `Investments must be made by 31 Mar ${fyEnd}`,
      dateISO: isoDate(fyEnd, FY_END_MONTH - 1, FY_END_DAY),
    };
  }
  return {
    label: `Return filing deadline 31 Jul ${fyEnd}`,
    dateISO: isoDate(fyEnd, FILING_DEFAULT_MONTH - 1, FILING_DEFAULT_DAY),
  };
}

function buildBaseInput(input) {
  return {
    gross: input.gross || 0,
    basicAnnual: input.basicAnnual || 0,
    hraReceived: input.hraReceived || 0,
    rentPaid: input.rentPaid || 0,
    isMetro: !!input.isMetro,
    sec80C: input.sec80C || 0,
    sec80D: input.sec80D || 0,
    nps: input.nps || 0,
    otherDed: input.otherDed || 0,
    homeLoanInterest: input.homeLoanInterest || 0,
    ltcg: input.ltcg || 0,
    stcg: input.stcg || 0,
    stdDedOverride: input.stdDedOverride,
  };
}

/**
 * Compute the better-of-the-two-regimes total tax for an input.
 */
function bestTax(input, fyConfig, common) {
  const r = compareRegimes(input, fyConfig, common);
  return Math.min(r.old.totalTax, r.new.totalTax);
}

function makeSuggestion({
  id, title, why, action, baseTax, newTax, additionalOutflow, tag, deadline,
}) {
  const delta = Math.max(0, baseTax - newTax);
  const roi = additionalOutflow > 0 ? delta / additionalOutflow : Infinity;
  return {
    id, title, why, action,
    deltaTaxSaved: delta,
    additionalOutflow,
    roi,
    tag,
    deadline,
  };
}

// ---------- Generators ----------

function suggestRegimeCrossover(base, fyConfig, common, deadline) {
  const r = compareRegimes(base, fyConfig, common);
  if (r.winner === "tie" || r.savings === 0) return null;
  // Only suggest if user appears to be on the *wrong* regime by inference:
  // we can't know what user has elected, so always show as informational but only
  // when savings > 0. UI may de-rank.
  const better = r.winner === "old" ? "Old Regime" : "New Regime";
  const baseTaxOnLoser = r.winner === "old" ? r.new.totalTax : r.old.totalTax;
  const newTaxOnWinner = r.winner === "old" ? r.old.totalTax : r.new.totalTax;
  return makeSuggestion({
    id: "regime",
    title: `Switch to the ${better}`,
    why: `Your inputs put the <strong>${better}</strong> ahead by ${formatINR(r.savings)}/yr.`,
    action: r.winner === "old"
      ? "File Form 10-IEA before your return to opt out of the new regime."
      : "Stay on the new regime (default). No filing required.",
    baseTax: baseTaxOnLoser,
    newTax: newTaxOnWinner,
    additionalOutflow: 0,
    tag: "regime",
    deadline,
  });
}

function suggest80CGap(base, fyConfig, common, deadline) {
  const cap = common.section80C_cap || 150000;
  const gap = Math.max(0, cap - (base.sec80C || 0));
  if (gap < 1000) return null;
  // Use OLD regime to measure (80C is irrelevant in NEW)
  const oldNow = computeRegime({ ...base, regime: "old" }, fyConfig, common);
  const oldThen = computeRegime({ ...base, regime: "old", sec80C: cap }, fyConfig, common);
  const baseTax = oldNow.totalTax;
  const newTax = oldThen.totalTax;
  if (newTax >= baseTax) return null;
  return makeSuggestion({
    id: "80c",
    title: `Top up Section 80C by ${formatINR(gap)}`,
    why: `You're ${formatINR(gap)} short of the ₹${(cap / 100000).toFixed(1)} L 80C cap.`,
    action: "ELSS, PPF, EPF VPF, or 5-year bank FD all qualify. ELSS has the shortest 3-year lock-in.",
    baseTax, newTax, additionalOutflow: gap,
    tag: "80C", deadline,
  });
}

function suggest80DGap(base, fyConfig, common, deadline) {
  const SELF_CAP = 25000;
  const gap = Math.max(0, SELF_CAP - (base.sec80D || 0));
  if (gap < 1000) return null;
  const oldNow = computeRegime({ ...base, regime: "old" }, fyConfig, common);
  const oldThen = computeRegime({ ...base, regime: "old", sec80D: SELF_CAP }, fyConfig, common);
  const baseTax = oldNow.totalTax;
  const newTax = oldThen.totalTax;
  if (newTax >= baseTax) return null;
  return makeSuggestion({
    id: "80d",
    title: `Add ${formatINR(gap)} of health-insurance premium (80D)`,
    why: "Below the ₹25,000 self+family 80D ceiling. Health cover is a non-negotiable anyway.",
    action: "Buy or top up a family floater health policy. Pay by cheque/online (cash not allowed).",
    baseTax, newTax, additionalOutflow: gap,
    tag: "80D", deadline,
  });
}

function suggestNPSTopup(base, fyConfig, common, deadline) {
  const cap = common.section80CCD1B_cap || 50000;
  const gap = Math.max(0, cap - (base.nps || 0));
  if (gap < 1000) return null;
  const oldNow = computeRegime({ ...base, regime: "old" }, fyConfig, common);
  const oldThen = computeRegime({ ...base, regime: "old", nps: cap }, fyConfig, common);
  const baseTax = oldNow.totalTax;
  const newTax = oldThen.totalTax;
  if (newTax >= baseTax) return null;
  return makeSuggestion({
    id: "nps",
    title: `Add ${formatINR(gap)} to NPS — Section 80CCD(1B)`,
    why: "Standalone ₹50,000 deduction <strong>over and above</strong> the ₹1.5 L 80C limit.",
    action: "Open or top up a Tier-1 NPS account. Allowed only in old regime; locks until age 60.",
    baseTax, newTax, additionalOutflow: gap,
    tag: "NPS", deadline,
  });
}

function suggestHomeLoan(base, fyConfig, common, deadline) {
  const cap = common.section24b_cap || 200000;
  const current = base.homeLoanInterest || 0;
  if (current === 0 || current >= cap) return null;
  const gap = cap - current;
  const oldNow = computeRegime({ ...base, regime: "old" }, fyConfig, common);
  const oldThen = computeRegime({ ...base, regime: "old", homeLoanInterest: cap }, fyConfig, common);
  const baseTax = oldNow.totalTax;
  const newTax = oldThen.totalTax;
  if (newTax >= baseTax) return null;
  return makeSuggestion({
    id: "homeloan",
    title: `Claim ${formatINR(gap)} more home-loan interest — Section 24(b)`,
    why: "Self-occupied home loan interest deduction is capped at ₹2 L; you're under-claiming.",
    action: "Verify your interest certificate from the bank and claim the full eligible amount in old regime.",
    baseTax, newTax,
    additionalOutflow: 0, // interest is already paid; this is just claiming
    tag: "24(b)", deadline,
  });
}

function suggestHRA(base, fyConfig, common, deadline) {
  // Only relevant if HRA received but rent is ≤ 10% basic (yields zero exemption)
  if (!base.hraReceived || !base.basicAnnual) return null;
  const minRentForExemption = base.basicAnnual * 0.10;
  if ((base.rentPaid || 0) >= minRentForExemption) return null;
  const targetRent = Math.max(minRentForExemption, base.hraReceived);
  const oldNow = computeRegime({ ...base, regime: "old" }, fyConfig, common);
  const oldThen = computeRegime({ ...base, regime: "old", rentPaid: targetRent }, fyConfig, common);
  const baseTax = oldNow.totalTax;
  const newTax = oldThen.totalTax;
  if (newTax >= baseTax) return null;
  return makeSuggestion({
    id: "hra",
    title: "Document your actual rent paid for HRA exemption",
    why: "Your declared rent is below 10% of basic — you're getting <strong>zero</strong> HRA exemption.",
    action: "Collect rent receipts and PAN of landlord (if rent > ₹1L/yr) and re-declare to your employer.",
    baseTax, newTax, additionalOutflow: 0,
    tag: "HRA", deadline,
  });
}

function formatINR(n) {
  if (!isFinite(n) || n == null) return "₹0";
  const rounded = Math.round(n);
  // Indian comma grouping
  const s = String(Math.abs(rounded));
  let last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  const withCommas = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3 : last3;
  return (rounded < 0 ? "-" : "") + "₹" + withCommas;
}

/**
 * Main entrypoint.
 * @param {object} input - same shape as computeRegime input (no `regime` key)
 * @param {object} fyConfig - taxConfig[fy]
 * @param {object} common - taxConfig.common
 * @param {object} [opts] - { today: Date, fy: string, topN: number }
 */
export function optimize(input, fyConfig, common, opts) {
  const o = opts || {};
  const today = o.today instanceof Date ? o.today : new Date();
  const fy = o.fy || "2026-27";
  const topN = typeof o.topN === "number" ? o.topN : 5;
  const deadline = getRelevantDeadline(today, fy);

  const base = buildBaseInput(input);
  const generators = [
    suggestRegimeCrossover,
    suggest80CGap,
    suggest80DGap,
    suggestNPSTopup,
    suggestHomeLoan,
    suggestHRA,
  ];
  const ranked = [];
  for (const gen of generators) {
    const s = gen(base, fyConfig, common, deadline);
    if (s && s.deltaTaxSaved > 0) ranked.push(s);
  }
  ranked.sort((a, b) => {
    if (b.deltaTaxSaved !== a.deltaTaxSaved) return b.deltaTaxSaved - a.deltaTaxSaved;
    if (b.roi !== a.roi) return b.roi - a.roi;
    return a.id.localeCompare(b.id);
  });
  return {
    deadline,
    ranked: ranked.slice(0, topN),
    bestCurrentTax: bestTax(base, fyConfig, common),
  };
}
