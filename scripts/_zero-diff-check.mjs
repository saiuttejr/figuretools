// Temporary zero-rupee diff validation: engine vs inline math
import { readFileSync } from "fs";
import { compareRegimes } from "../src/js/formulas/finance/income-tax.js";

const cfg = JSON.parse(readFileSync("./src/_data/taxConfig.json", "utf8"));
const fyc = cfg["2026-27"];
const common = cfg.common;

function inlineSurchargeOld(tax, ti) {
  if (ti <= 5000000) return 0;
  if (ti <= 10000000) return tax * 0.10;
  if (ti <= 20000000) return tax * 0.15;
  if (ti <= 50000000) return tax * 0.25;
  return tax * 0.37;
}
function inlineSurchargeNew(tax, ti) {
  if (ti <= 5000000) return 0;
  if (ti <= 10000000) return tax * 0.10;
  if (ti <= 20000000) return tax * 0.15;
  return tax * 0.25;
}
function calcSlabTax(ti, slabs) {
  let t = 0, p = 0;
  for (const s of slabs) {
    if (ti <= p) break;
    t += (Math.min(ti, s.limit) - p) * s.rate / 100;
    p = s.limit;
  }
  return t;
}
function calcHRA(ba, h, r, m) {
  if (!h || !r) return 0;
  return Math.min(h, (m ? 0.5 : 0.4) * ba, Math.max(0, r - 0.1 * ba));
}
function inline(input) {
  const c = fyc;
  const gross = input.gross;
  const basicAnnual = input.basicAnnual;
  const hraReceived = input.hraReceived;
  const rentPaid = input.rentPaid;
  const isMetro = input.isMetro;
  const sec80C = Math.min(input.sec80C || 0, 150000);
  const sec80D = Math.min(input.sec80D || 0, 100000);
  const nps = Math.min(input.nps || 0, 50000);
  const otherDed = input.otherDed || 0;
  const hra = calcHRA(basicAnnual, hraReceived, rentPaid, isMetro);
  const oldDed = c.oldStdDeduction + hra + sec80C + sec80D + nps + otherDed;
  const oldTaxable = Math.max(0, gross - oldDed);
  let oldTax = calcSlabTax(oldTaxable, c.oldSlabs);
  const oldRebate = oldTaxable <= c.oldRebateLimit ? Math.min(oldTax, c.oldRebateMax) : 0;
  oldTax = Math.max(0, oldTax - oldRebate);
  const oldSc = inlineSurchargeOld(oldTax, oldTaxable);
  const oldCess = (oldTax + oldSc) * 0.04;
  const oldTotal = Math.round(oldTax + oldSc + oldCess);

  const newDed = c.newStdDeduction;
  const newTaxable = Math.max(0, gross - newDed);
  let newTax = calcSlabTax(newTaxable, c.newSlabs);
  const newRebate = newTaxable <= c.newRebateLimit ? Math.min(newTax, c.newRebateMax) : 0;
  newTax = Math.max(0, newTax - newRebate);
  const newSc = inlineSurchargeNew(newTax, newTaxable);
  const newCess = (newTax + newSc) * 0.04;
  const newTotal = Math.round(newTax + newSc + newCess);
  return { oldTotal, newTotal };
}

const scenarios = [
  { name: "5L", gross: 500000, basicAnnual: 200000, hraReceived: 0, rentPaid: 0, isMetro: false, sec80C: 0, sec80D: 0, nps: 0, otherDed: 0 },
  { name: "10L+HRA+80C", gross: 1000000, basicAnnual: 400000, hraReceived: 200000, rentPaid: 240000, isMetro: true, sec80C: 150000, sec80D: 25000, nps: 50000, otherDed: 0 },
  { name: "15L", gross: 1500000, basicAnnual: 600000, hraReceived: 240000, rentPaid: 300000, isMetro: true, sec80C: 150000, sec80D: 25000, nps: 50000, otherDed: 10000 },
  { name: "30L", gross: 3000000, basicAnnual: 1200000, hraReceived: 360000, rentPaid: 360000, isMetro: true, sec80C: 150000, sec80D: 50000, nps: 50000, otherDed: 0 },
  { name: "60L (>50L surcharge)", gross: 6000000, basicAnnual: 2400000, hraReceived: 600000, rentPaid: 720000, isMetro: true, sec80C: 150000, sec80D: 50000, nps: 50000, otherDed: 0 },
  { name: "1.2Cr (>1Cr)", gross: 12000000, basicAnnual: 4800000, hraReceived: 1200000, rentPaid: 1200000, isMetro: true, sec80C: 150000, sec80D: 50000, nps: 50000, otherDed: 0 },
];

let mismatch = 0;
for (const s of scenarios) {
  const ref = inline(s);
  const r = compareRegimes(s, fyc, common);
  const m = r.old.totalTax !== ref.oldTotal || r.new.totalTax !== ref.newTotal;
  console.log(
    s.name.padEnd(22),
    "old", String(r.old.totalTax).padStart(10), "vs", String(ref.oldTotal).padStart(10), "|",
    "new", String(r.new.totalTax).padStart(10), "vs", String(ref.newTotal).padStart(10),
    m ? "MISMATCH" : "ok"
  );
  if (m) mismatch++;
}
console.log(mismatch === 0 ? "ALL MATCH (zero-rupee diff PASS)" : "FAILED: " + mismatch + " mismatches");
process.exit(mismatch === 0 ? 0 : 1);
