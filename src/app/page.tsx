"use client";

import Calculator from "@/components/Calculator";

export default function Page() {
  return (
    <div className="grid gap-6">
      <div className="card p-5 sm:p-6">
        <p className="text-sm text-slate-600">
          Adjust the inputs below. Advanced assumptions (tax, maintenance, etc.)
          live under “Advanced”. We compare <strong>end wealth after the horizon</strong>:
          buying vs renting & investing the difference.
        </p>
      </div>
      <Calculator />
    </div>
  );
}