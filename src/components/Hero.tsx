"use client";

import dynamic from "next/dynamic";
import { site } from "@/lib/site";

const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false });

export default function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,31,61,0.18),transparent_60%)]" />
      <div className="absolute inset-0">
        <HeroScene />
      </div>

      {/* giant outline word behind */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[26vw] leading-none opacity-[0.07] outline-text">
        FORGE
      </div>

      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-14 md:px-8 md:pb-16">
        <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-neon-soft">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" /> Now open in Chennai
        </p>
        <h1 className="font-display text-[15vw] uppercase leading-[0.88] tracking-tight md:text-[8.5rem]">
          Forge your <br />
          <span className="text-neon text-glow">strongest</span> self
        </h1>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-base text-white/70 md:text-lg">
            Premium strength, boxing &amp; HIIT training with certified coaches. Your first session is on us.
          </p>
          <div className="pointer-events-auto flex gap-3">
            <a
              href="#pricing"
              className="rounded-full bg-neon px-7 py-3.5 font-semibold text-white shadow-[0_0_30px_rgba(255,31,61,0.6)] transition-transform hover:scale-[1.04] active:scale-[0.97]"
            >
              Join Now
            </a>
            <a href="#explore" className="rounded-full border border-white/25 px-7 py-3.5 font-semibold backdrop-blur transition-colors hover:bg-white/10">
              Explore 3D
            </a>
          </div>
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
          {site.stats.map(([n, l]) => (
            <div key={l}>
              <dt className="font-display text-3xl md:text-4xl">{n}</dt>
              <dd className="text-xs uppercase tracking-widest text-white/50">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
