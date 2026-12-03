"use client";

import { useState } from "react";

// Quantity input in kg with −/+ buttons that step to the next/previous 100 kg,
// clamped to the minimum order and available stock.

export const STEP = 100;

export function stepUp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, (Math.floor(v / STEP) + 1) * STEP));
}
export function stepDown(v: number, min: number) {
  return Math.max(min, (Math.ceil(v / STEP) - 1) * STEP);
}

export default function QtyStepper({
  value,
  min,
  max,
  onChange,
  label,
  size = "md",
}: {
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  label: string;
  size?: "md" | "sm";
}) {
  // While typing, show the draft; otherwise always show the committed value.
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft == null) return;
    const n = parseInt(draft, 10);
    const v = isNaN(n) ? min : Math.min(max, Math.max(min, n));
    setDraft(null);
    if (v !== value) onChange(v);
  };
  return (
    <div className={`mk-stepper mk-stepper--${size}`}>
      <button type="button" onClick={() => onChange(stepDown(value, min))} disabled={value <= min} aria-label={`Decrease ${label} by ${STEP} kg`}>
        −
      </button>
      <label className="mk-stepper__field">
        <span className="sr-only">{label} (kg)</span>
        <input
          inputMode="numeric"
          value={draft ?? String(value)}
          style={{ width: `${Math.max(2, (draft ?? String(value)).length) + 0.6}ch` }}
          onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))}
          onBlur={commit}
          onKeyDown={(e) => e.key === "Enter" && commit()}
        />
        <span aria-hidden="true">kg</span>
      </label>
      <button type="button" onClick={() => onChange(stepUp(value, min, max))} disabled={value >= max} aria-label={`Increase ${label} by ${STEP} kg`}>
        +
      </button>
    </div>
  );
}
