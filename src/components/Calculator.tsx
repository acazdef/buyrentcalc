"use client";

import { useMemo, useState } from "react";
import NumberField from "./NumberField";
import AdvancedPanel from "./AdvancedPanel";
import ResultCard from "./ResultCard";
import { runModel, fmt2 } from "@/lib/calc";

export default function Calculator() {
  // Core inputs (7)
  const [purchasePrice, setPurchasePrice] = useState(1_000_000);
  const [downPct, setDownPct] = useState(20);
  const [mortgageRate, setMortgageRate] = useState(4.5);
  const [monthlyRent, setMonthlyRent] = useState(3000);
  const [investReturn, setInvestReturn] = useState(6);
  const [homeAppreciation, setHomeAppreciation] = useState(3);
  const [inflation, setInflation] = useState(2);

  // Advanced
  const [advOpen, setAdvOpen] = useState(false);
  const [adv, setAdv] = useState({
    horizonYears: 10,
    termYears: 30,
    propTaxPct: 0.01,
    maintenancePct: 0.01,
    insurancePct: 0.004,
    closeCostBuyPct: 0.02,
    sellCostPct: 0.05,
  });

  const result = useMemo(() => {
    return runModel({
      purchasePrice,
      downPct: downPct / 100,
      mortgageRate: mortgageRate / 100,
      monthlyRent,
      investReturn: investReturn / 100,
      homeAppreciation: homeAppreciation / 100,
      inflation: inflation / 100,
      ...adv,
    });
  }, [purchasePrice, downPct, mortgageRate, monthlyRent, investReturn, homeAppreciation, inflation, adv]);

  const loan = purchasePrice * (1 - downPct / 100);
  const down = purchasePrice * (downPct / 100);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="grid gap-6">
        <div className="card p-5 sm:p-6 grid gap-4">
          <h3 className="text-base font-semibold">Inputs</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Purchase Price" value={purchasePrice}
              onChange={setPurchasePrice} min={50000} step={10000} prefix="$" />
            <NumberField label="Down Payment (%)" value={downPct}
              onChange={setDownPct} min={0} max={100} step={1} suffix="%" />
            <NumberField label="Mortgage Rate (%)" value={mortgageRate}
              onChange={setMortgageRate} min={0} max={15} step={0.1} suffix="%" />
            <NumberField label="Monthly Rent" value={monthlyRent}
              onChange={setMonthlyRent} min={500} step={50} prefix="$" />
            <NumberField label="Investment Return (%)" value={investReturn}
              onChange={setInvestReturn} min={0} max={20} step={0.1} suffix="%" />
            <NumberField label="Home Appreciation (%)" value={homeAppreciation}
              onChange={setHomeAppreciation} min={-10} max={20} step={0.1} suffix="%" />
            <NumberField label="Annual Inflation (%)" value={inflation}
              onChange={setInflation} min={0} max={15} step={0.1} suffix="%" />
          </div>

          <div className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
            <div className="flex flex-wrap items-center gap-4">
              <span><strong>Loan:</strong> ${loan.toLocaleString()}</span>
              <span>•</span>
              <span><strong>Down:</strong> ${down.toLocaleString()}</span>
            </div>
            <p className="help mt-1">
              Rates are annual; model compounds monthly. Adjust fees under Advanced.
            </p>
          </div>
        </div>

        <AdvancedPanel
          open={advOpen}
          onToggle={() => setAdvOpen((v) => !v)}
          state={adv}
          setState={(patch) => setAdv({ ...adv, ...patch })}
        />
      </div>

      <ResultCard
        ownerEndWealth={result.ownerEndWealth}
        renterEndWealth={result.renterEndWealth}
        netAdvantageBuy={result.netAdvantageBuy}
        breakevenRent={result.breakevenRent}
      />
    </div>
  );
}