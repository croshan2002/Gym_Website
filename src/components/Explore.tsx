"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { EquipmentKind } from "./three/Equipment";

const ViewerScene = dynamic(() => import("./three/ViewerScene"), { ssr: false });

const items: { kind: EquipmentKind; label: string; info: string }[] = [
  { kind: "dumbbell", label: "Hex Dumbbells", info: "2.5 kg to 50 kg rubber hex dumbbells, in pairs, on three full racks." },
  { kind: "barbell", label: "Olympic Barbell", info: "20 kg competition bars with calibrated bumper plates on 6 lifting platforms." },
  { kind: "kettlebell", label: "Kettlebells", info: "Competition kettlebells from 8 kg to 40 kg for swings, snatches and HIIT." },
  { kind: "bag", label: "Heavy Bag", info: "Eight 40 kg leather heavy bags in our dedicated combat zone." },
  { kind: "glove", label: "Boxing Gloves", info: "Free loaner gloves & wraps for every boxing class. Bring your energy." },
];

export default function Explore() {
  const [active, setActive] = useState(0);
  const item = items[active];

  return (
    <section id="explore" className="relative border-y border-line bg-panel py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="reveal text-sm font-semibold uppercase tracking-[0.25em] text-neon">3D Zone</p>
          <h2 className="reveal mt-3 font-display text-5xl uppercase leading-none md:text-7xl">
            Explore the <span className="outline-text">equipment</span>
          </h2>
          <p className="reveal mt-5 max-w-md text-white/60">Drag to spin it around. Pick a piece of kit to see what&apos;s waiting on our floor.</p>

          <div className="reveal mt-8 flex flex-wrap gap-2" role="tablist">
            {items.map((it, i) => (
              <button
                key={it.kind}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all active:scale-[0.97] ${
                  i === active
                    ? "border-neon bg-neon text-white shadow-[0_0_20px_rgba(255,31,61,0.5)]"
                    : "border-line text-white/70 hover:border-white/40 hover:text-white"
                }`}
              >
                {it.label}
              </button>
            ))}
          </div>
          <div className="reveal mt-8 rounded-2xl border border-line bg-ink/60 p-6">
            <p className="font-display text-2xl uppercase tracking-wide">{item.label}</p>
            <p className="mt-2 text-white/60">{item.info}</p>
          </div>
        </div>

        <div className="reveal relative aspect-square w-full cursor-grab overflow-hidden rounded-3xl border border-line bg-[radial-gradient(circle_at_50%_40%,rgba(255,31,61,0.22),#050506_65%)] active:cursor-grabbing">
          <ViewerScene kind={item.kind} />
          <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-4 py-1.5 text-xs uppercase tracking-widest text-white/60 backdrop-blur">
            ⟲ Drag to rotate
          </span>
        </div>
      </div>
    </section>
  );
}
