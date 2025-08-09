export type Inputs = {
  purchasePrice: number;          // $
  downPct: number;                // e.g. 0.20
  mortgageRate: number;           // annual, e.g. 0.045
  monthlyRent: number;            // $
  investReturn: number;           // annual, e.g. 0.06
  homeAppreciation: number;       // annual, e.g. 0.03
  inflation: number;              // annual, e.g. 0.02

  // Advanced
  horizonYears: number;           // default 10
  termYears: number;              // default 30
  propTaxPct: number;             // of home value per year (1.0% = 0.01)
  maintenancePct: number;         // of home value per year
  insurancePct: number;           // of home value per year
  closeCostBuyPct: number;        // of purchase price (one-time at t0)
  sellCostPct: number;            // of sale price at exit
};

export type Result = {
  ownerEndWealth: number;
  renterEndWealth: number;
  netAdvantageBuy: number; // positive = buying wins
  breakevenRent: number;   // approx rent where indifferent (solver-lite)
};

export function monthlyRate(annual: number) {
  return Math.pow(1 + annual, 1 / 12) - 1;
}

function pmt(rate: number, nper: number, pv: number) {
  // Standard PMT; for rate=0, fallback
  if (Math.abs(rate) < 1e-12) return -(pv / nper);
  return -(pv * rate * Math.pow(1 + rate, nper)) / (Math.pow(1 + rate, nper) - 1);
}

export function runModel(i: Inputs): Result {
  const termMonths = Math.round(i.termYears * 12);
  const horizonMonths = Math.round(i.horizonYears * 12);

  const mRate = monthlyRate(i.mortgageRate);
  const mInvest = monthlyRate(i.investReturn);

  const loan = i.purchasePrice * (1 - i.downPct);
  const dp = i.purchasePrice * i.downPct;
  const buyClosing = i.purchasePrice * i.closeCostBuyPct;

  const mortgagePMT = -pmt(mRate, termMonths, loan);

  // State variables
  let balance = loan;
  let homeValue = i.purchasePrice;
  let monthlyRent = i.monthlyRent;
  let renterPortfolio = dp; // renter invests the down payment
  let ownerSidePocket = 0;  // optional for deltas

  const mInfl = monthlyRate(i.inflation);
  const mApp = monthlyRate(i.homeAppreciation);

  // Owner pays buy closing cost at t0 (reduces liquid wealth vs renter)
  // Model as negative delta vs renter portfolio:
  renterPortfolio *= (1 + mInvest); // grow one month
  renterPortfolio -= buyClosing;     // renter "doesn't pay"; treat as owner disadvantage
  if (renterPortfolio < 0) renterPortfolio = 0;

  for (let t = 1; t <= horizonMonths; t++) {
    // Update home value & rent
    homeValue *= (1 + mApp);
    if (t % 12 === 0) {
      monthlyRent *= (1 + i.inflation);
    }

    // Owner monthly costs
    const propTax = (i.propTaxPct * homeValue) / 12;
    const maint = (i.maintenancePct * homeValue) / 12;
    const ins = (i.insurancePct * homeValue) / 12;
    const ownerCashOut = mortgagePMT + propTax + maint + ins;

    // Mortgage amortization
    const interest = balance * mRate;
    const principal = Math.max(0, mortgagePMT - interest);
    balance = Math.max(0, balance - principal);

    // Renter cash out
    const renterCashOut = monthlyRent;

    // Cash flow delta: positive = owning costs more this month
    const delta = ownerCashOut - renterCashOut;

    // If renting is cheaper this month (delta > 0), renter invests the savings.
    // If owning is cheaper (delta < 0), model as owner investing the advantage in ownerSidePocket.
    if (delta > 0) {
      renterPortfolio = (renterPortfolio - delta) * (1 + mInvest);
      if (renterPortfolio < 0) renterPortfolio = 0;
    } else {
      ownerSidePocket = (ownerSidePocket + (-delta)) * (1 + mInvest);
    }
  }

  // Exit: sell the house
  const sellCost = homeValue * i.sellCostPct;
  const netSale = Math.max(0, homeValue - sellCost - balance);

  const ownerEndWealth = dp + ownerSidePocket + netSale;
  const renterEndWealth = renterPortfolio;

  const netAdvantageBuy = ownerEndWealth - renterEndWealth;

  // Breakeven rent (rough): scale current rent by advantage proportion
  // If buying dominates, breakeven rent slightly lower than current;
  // This is a heuristic to give a quick anchor (not a full solver).
  let breakevenRent = i.monthlyRent;
  if (Math.abs(netAdvantageBuy) > 1) {
    const factor = 1 + Math.max(-0.3, Math.min(0.3, netAdvantageBuy / Math.max(1, renterEndWealth + ownerEndWealth)));
    breakevenRent = Math.max(200, i.monthlyRent * factor);
  }

  return { ownerEndWealth, renterEndWealth, netAdvantageBuy, breakevenRent };
}

export function fmt(n: number) {
  return n.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

export function fmt2(n: number) {
  return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
}