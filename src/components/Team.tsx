"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { trainers } from "@/lib/site";

export default function Team() {
  const [active, setActive] = useState(2);
  const stage = useRef<HTMLDivElement>(null);
  const t = trainers[active];

  // 3D tilt of the whole team photo toward the pointer
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    stage.current.style.transform = `perspective(1200px) rotateY(${x * 10}deg) rotateX(${-y * 6}deg)`;
    // pick the trainer nearest the pointer
    const px = (x + 0.5) * 100;
    let best = 0;
    trainers.forEach((tr, i) => {
      if (Math.abs(tr.x - px) < Math.abs(trainers[best].x - px)) best = i;
    });
    setActive(best);
  };
  const leave = () => {
    if (stage.current) stage.current.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
  };

  return (
    <section id="trainers" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="reveal text-sm font-semibold uppercase tracking-[0.25em] text-neon">Coaches</p>
            <h2 className="reveal mt-3 font-display text-5xl uppercase leading-none md:text-7xl">
              Meet the <span className="outline-text">team</span>
            </h2>
          </div>
          <p className="reveal max-w-sm text-white/60">Five certified coaches, one goal: getting you stronger. Hover or tap a coach to meet them.</p>
        </div>

        <div className="reveal relative mt-12" onPointerMove={move} onPointerLeave={leave}>
          {/* glow + floor */}
          <div className="pointer-events-none absolute inset-x-[5%] bottom-0 top-[15%] rounded-full bg-neon/25 blur-[90px]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neon to-transparent shadow-[0_0_30px_#ff1f3d]" />

          <div ref={stage} className="relative mx-auto max-w-5xl transition-transform duration-300 ease-out [transform-style:preserve-3d]">
            <Image
              src="/images/team.png"
              alt="The IRON FORGE coaching team"
              width={1467}
              height={881}
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="relative h-auto w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
              priority={false}
            />
            {/* spotlight on active coach */}
            <div
              className="pointer-events-none absolute bottom-0 top-0 w-[22%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,31,61,0.35),transparent_65%)] transition-[left] duration-300 ease-out"
              style={{ left: `${t.x}%` }}
            />
            {trainers.map((tr, i) => (
              <button
                key={tr.name}
                aria-label={`${tr.name}, ${tr.role}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className="absolute bottom-0 top-0 w-[17%] -translate-x-1/2"
                style={{ left: `${tr.x}%` }}
              />
            ))}
          </div>
        </div>

        {/* name chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {trainers.map((tr, i) => (
            <button
              key={tr.name}
              onClick={() => setActive(i)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all active:scale-[0.97] ${
                i === active ? "border-neon bg-neon text-white shadow-[0_0_20px_rgba(255,31,61,0.5)]" : "border-line text-white/70 hover:text-white"
              }`}
            >
              {tr.name.split(" ")[0]}
            </button>
          ))}
        </div>

        <div key={t.name} className="mx-auto mt-6 max-w-xl animate-[fadeUp_0.35s_ease-out] rounded-3xl border border-line bg-panel p-6 text-center">
          <p className="text-xs uppercase tracking-widest text-neon-soft">{t.role}</p>
          <h3 className="mt-1 font-display text-4xl uppercase tracking-wide">{t.name}</h3>
          <p className="mt-2 text-white/60">
            {t.exp} experience · {t.cert}
          </p>
        </div>
      </div>
    </section>
  );
}
