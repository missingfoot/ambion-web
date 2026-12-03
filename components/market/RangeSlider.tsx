"use client";

import { useEffect, useState } from "react";

// Two-thumb range slider over a list of stops, with exact min/max inputs.
// Empty string = unbounded at that end (thumb at the first/last stop).

const nearest = (stops: number[], v: number) => stops.reduce((best, s, i) => (Math.abs(s - v) < Math.abs(stops[best] - v) ? i : best), 0);

export default function RangeSlider({
  stops,
  lo,
  hi,
  onChange,
  format,
  prefix,
  suffix,
  label,
}: {
  stops: number[];
  lo: string;
  hi: string;
  onChange: (lo: string, hi: string) => void;
  format: (n: number) => string;
  prefix?: string;
  suffix?: string;
  label: string;
}) {
  const last = stops.length - 1;
  const loIdx = lo === "" ? 0 : nearest(stops, parseFloat(lo));
  const hiIdx = hi === "" ? last : nearest(stops, parseFloat(hi));
  const [dLo, setDLo] = useState(lo && String(Math.round(parseFloat(lo))));
  const [dHi, setDHi] = useState(hi && String(Math.round(parseFloat(hi))));
  useEffect(() => setDLo(lo && String(Math.round(parseFloat(lo)))), [lo]);
  useEffect(() => setDHi(hi && String(Math.round(parseFloat(hi)))), [hi]);

  const setIdx = (a: number, b: number) => onChange(a <= 0 ? "" : String(stops[a]), b >= last ? "" : String(stops[b]));
  const pct = (i: number) => (i / last) * 100;
  const clean = (v: string) => v.split(".")[0].replace(/\D/g, "");

  return (
    <div className="mk-slider">
      <div className="mk-slider__readout" aria-hidden="true">
        <span>{lo === "" ? `${format(stops[0])}` : format(parseFloat(lo))}</span>
        <span>{hi === "" ? `${format(stops[last])}+` : format(parseFloat(hi))}</span>
      </div>
      <div className="mk-slider__track">
        <div className="mk-slider__fill" style={{ left: `${pct(loIdx)}%`, right: `${100 - pct(hiIdx)}%` }} />
        <input
          type="range"
          min={0}
          max={last}
          value={loIdx}
          aria-label={`Minimum ${label}`}
          aria-valuetext={lo === "" ? "No minimum" : format(stops[loIdx])}
          onChange={(e) => setIdx(Math.min(Number(e.target.value), hiIdx), hiIdx)}
        />
        <input
          type="range"
          min={0}
          max={last}
          value={hiIdx}
          aria-label={`Maximum ${label}`}
          aria-valuetext={hi === "" ? "No maximum" : format(stops[hiIdx])}
          onChange={(e) => setIdx(loIdx, Math.max(Number(e.target.value), loIdx))}
        />
      </div>
      <div className="mk-slider__inputs">
        <label className="mk-affix">
          {prefix && <span>{prefix}</span>}
          <input inputMode="numeric" placeholder="Min" value={dLo} onChange={(e) => setDLo(clean(e.target.value))} onBlur={() => onChange(dLo, hi)} onKeyDown={(e) => e.key === "Enter" && onChange(dLo, hi)} aria-label={`Minimum ${label}`} />
          {suffix && <span>{suffix}</span>}
        </label>
        <span className="mk-slider__dash" aria-hidden="true">–</span>
        <label className="mk-affix">
          {prefix && <span>{prefix}</span>}
          <input inputMode="numeric" placeholder="Max" value={dHi} onChange={(e) => setDHi(clean(e.target.value))} onBlur={() => onChange(lo, dHi)} onKeyDown={(e) => e.key === "Enter" && onChange(lo, dHi)} aria-label={`Maximum ${label}`} />
          {suffix && <span>{suffix}</span>}
        </label>
      </div>
    </div>
  );
}
