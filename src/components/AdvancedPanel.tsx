"use client";

import NumberField from "./NumberField";

type Props = {
  open: boolean;
  onToggle: () => void;
  state: {
    horizonYears: number;
    termYears: number;
    propTaxPct: number;
    maintenancePct: number;
    insurancePct: number;
    closeCostBuyPct: number;
    sellCostPct: number;
  };
  setState: (patch: Partial<Props["state"]>) => void;
};

export default function AdvancedPanel({ open, onToggle, state, setState }: Props) {
  return (
    <div className="card">
      <button onClick={onToggle} className="w-full text-left px-5 py-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Advanced assumptions</h3>
          <span className="text-sm text-slate-500">{open ? "Hide" : "Show"}</span>
        </div>
      </button>
      {open && (
        <div className="border-t border-slate-100 p-5 grid gap-4 md:grid-cols-2">
          <NumberField label="Analysis Horizon (years)" value={state.horizonYears}
            onChange={(n) => setState({ horizonYears: n })} min={1} max={40} step={1} />
          <NumberField label="Mortgage Term (years)" value={state.termYears}
            onChange={(n) => setState({ termYears: n })} min={5} max={40} step={1} />
          <NumberField label="Property Tax (%/yr)" value={state.propTaxPct * 100}
            onChange={(n) => setState({ propTaxPct: n / 100 })} min={0} max={5} step={0.1} suffix="%" />
          <NumberField label="Maintenance (%/yr)" value={state.maintenancePct * 100}
            onChange={(n) => setState({ maintenancePct: n / 100 })} min={0} max={5} step={0.1} suffix="%" />
          <NumberField label="Insurance/HOA (%/yr)" value={state.insurancePct * 100}
            onChange={(n) => setState({ insurancePct: n / 100 })} min={0} max={3} step={0.1} suffix="%" />
          <NumberField label="Closing Costs (buy) (% of price)" value={state.closeCostBuyPct * 100}
            onChange={(n) => setState({ closeCostBuyPct: n / 100 })} min={0} max={10} step={0.1} suffix="%" />
          <NumberField label="Selling Costs (% of sale)" value={state.sellCostPct * 100}
            onChange={(n) => setState({ sellCostPct: n / 100 })} min={0} max={10} step={0.1} suffix="%" />
        </div>
      )}
    </div>
  );
}