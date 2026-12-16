"use client";

import { useState } from "react";

const bands = [
  { max: 18.5, label: "Underweight", tip: "Our strength + nutrition plan helps you build lean mass.", color: "#60a5fa" },
  { max: 25, label: "Healthy", tip: "Great base! Level up with strength and conditioning.", color: "#4ade80" },
  { max: 30, label: "Overweight", tip: "HIIT + a custom diet plan will get you moving fast.", color: "#facc15" },
  { max: Infinity, label: "Obese", tip: "Start with guided personal training. We've got you.", color: "#ff1f3d" },
];

export default function Bmi() {
  const [h, setH] = useState(170);
  const [w, setW] = useState(70);
  const bmi = w / (h / 100) ** 2;
  const band = bands.find((b) => bmi < b.max)!;
  const pct = Math.min(Math.max((bmi - 12) / (40 - 12), 0), 1) * 100;

  return (
    <section id="bmi" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid items-center gap-12 rounded-3xl border border-line bg-panel p-6 md:p-12 lg:grid-cols-2">
        <div>
          <p className="reveal text-sm font-semibold uppercase tracking-[0.25em] text-neon">Free tool</p>
          <h2 className="reveal mt-3 font-display text-5xl uppercase leading-none md:text-6xl">Check your BMI</h2>
          <p className="reveal mt-4 text-white/60">Move the sliders. We&apos;ll suggest where to start.</p>

          <div className="reveal mt-8 space-y-8">
            <Slider label="Height" unit="cm" value={h} min={120} max={220} onChange={setH} />
            <Slider label="Weight" unit="kg" value={w} min={30} max={180} onChange={setW} />
          </div>
        </div>

        <div className="reveal text-center">
          <p className="text-sm uppercase tracking-widest text-white/50">Your BMI</p>
          <p className="font-display text-8xl tabular-nums md:text-9xl" style={{ color: band.color, textShadow: `0 0 40px ${band.color}55` }}>
            {bmi.toFixed(1)}
          </p>
          <p className="mt-1 font-display text-2xl uppercase tracking-wide">{band.label}</p>
          <div className="relative mx-auto mt-6 h-2 max-w-md rounded-full bg-[linear-gradient(90deg,#60a5fa,#4ade80_35%,#facc15_60%,#ff1f3d)]">
            <span
              className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-ink bg-white transition-[left] duration-300 ease-out"
              style={{ left: `${pct}%` }}
            />
          </div>
          <p className="mx-auto mt-6 max-w-sm text-white/70">{band.tip}</p>
          <a href="#contact" className="mt-6 inline-block rounded-full bg-neon px-6 py-3 font-semibold transition-transform hover:scale-[1.04] active:scale-[0.97]">
            Get my free plan
          </a>
        </div>
      </div>
    </section>
  );
}

function Slider({ label, unit, value, min, max, onChange }: { label: string; unit: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between">
        <span className="text-sm uppercase tracking-widest text-white/60">{label}</span>
        <span className="font-display text-3xl tabular-nums">
          {value} <span className="text-base text-white/50">{unit}</span>
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-line accent-[#ff1f3d]"
      />
    </label>
  );
}
