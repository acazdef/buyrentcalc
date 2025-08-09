"use client";

import { fmt } from "@/lib/calc";

export default function ResultCard({
  ownerEndWealth,
  renterEndWealth,
  netAdvantageBuy,
  breakevenRent,
}: {
  ownerEndWealth: number;
  renterEndWealth: number;
  netAdvantageBuy: number;
  breakevenRent: number;
}) {
  const buyWins = netAdvantageBuy >= 0;

  // Simple bar compare (no chart lib)
  const total = Math.max(ownerEndWealth, renterEndWealth);
  const ownerPct = total > 0 ? (ownerEndWealth / total) * 100 : 50;
  const renterPct = total > 0 ? (renterEndWealth / total) * 100 : 50;

  return (
    <div className="card p-5 sm:p-6 grid gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">Result</h3>
        <span className={`text-sm font-medium ${buyWins ? "text-emerald-700" : "text-indigo-700"}`}>
          {buyWins ? "Buying leads" : "Renting leads"}
        </span>
      </div>

      <div className="grid gap-2">
        <div className="text-sm text-slate-600">End wealth after horizon</div>
        <div className="grid gap-3">
          <div className="rounded-xl bg-slate-100 p-3">
            <div className="flex justify-between text-xs mb-1">
              <span>Buying</span><span>${fmt(ownerEndWealth)}</span>
            </div>
            <div className="h-2 w-full rounded bg-white">
              <div className="h-2 rounded bg-slate-800" style={{ width: `${ownerPct}%` }} />
            </div>
          </div>
          <div className="rounded-xl bg-slate-100 p-3">
            <div className="flex justify-between text-xs mb-1">
              <span>Renting</span><span>${fmt(renterEndWealth)}</span>
            </div>
            <div className="h-2 w-full rounded bg-white">
              <div className="h-2 rounded bg-slate-400" style={{ width: `${renterPct}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-1">
        <div className="text-sm text-slate-600">Net advantage (Buying − Renting)</div>
        <div className={`text-xl font-semibold ${buyWins ? "text-emerald-700" : "text-indigo-700"}`}>
          ${fmt(netAdvantageBuy)}
        </div>
      </div>

      <div className="grid gap-1">
        <div className="text-sm text-slate-600">Breakeven rent (approx)</div>
        <div className="text-lg font-medium">${fmt(breakevenRent)}/mo</div>
      </div>

      <p className="help">
        Simplified model (pre-tax). Adjust “Advanced” to fit your market (e.g., stamp duties, HOA, agent fees).
      </p>
    </div>
  );
}