"use client";

type Props = {
  label: string;
  value: number | string;
  onChange: (n: number) => void;
  step?: number;
  min?: number;
  max?: number;
  suffix?: string;
  prefix?: string;
  help?: string;
};

export default function NumberField({
  label, value, onChange, step = 1, min, max, suffix, prefix, help
}: Props) {
  return (
    <div className="grid gap-1.5">
      <label className="label">{label}</label>
      <div className="relative">
        {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">{prefix}</span>}
        <input
          className="input pr-10"
          type="number"
          value={value}
          step={step}
          min={min}
          max={max}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ paddingLeft: prefix ? "2rem" : undefined }}
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">{suffix}</span>}
      </div>
      {help && <p className="help">{help}</p>}
    </div>
  );
}