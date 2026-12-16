import Image from "next/image";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Explore from "@/components/Explore";
import Bmi from "@/components/Bmi";
import Contact from "@/components/Contact";
import Team from "@/components/Team";
import SmoothScroll from "@/components/SmoothScroll";
import TiltCard from "@/components/TiltCard";
import { plans, programs, site, testimonials } from "@/lib/site";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="reveal text-sm font-semibold uppercase tracking-[0.25em] text-neon">{children}</p>;
}

function Marquee() {
  const words = ["Strength", "Boxing", "HIIT", "Powerlifting", "Personal Training", "Nutrition", "MMA", "Cardio"];
  const row = [...words, ...words];
  return (
    <div className="relative -rotate-2 overflow-hidden border-y border-neon/40 bg-neon py-4">
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-3xl uppercase tracking-wide text-white md:text-4xl">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            {w} <span className="text-black/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="grain overflow-x-clip">
      <SmoothScroll />
      <Nav />
      <Hero />
      <Marquee />

      {/* Programs */}
      <section id="programs" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Programs</Eyebrow>
            <h2 className="reveal mt-3 font-display text-5xl uppercase leading-none md:text-7xl">
              Train like <span className="outline-text">you mean it</span>
            </h2>
          </div>
          <p className="reveal max-w-sm text-white/60">Three disciplines. One mission. Every program is coached, tracked and built around your goal.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {programs.map((p, i) => (
            <div key={p.title} className="reveal" data-delay={i * 0.12}>
              <TiltCard className="h-full overflow-hidden rounded-3xl border border-line bg-panel">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={p.img} alt={p.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/20 to-transparent" />
                  <span className="absolute left-5 top-5 font-display text-6xl text-white/15">0{i + 1}</span>
                </div>
                <div className="relative -mt-24 p-6 [transform:translateZ(40px)]">
                  <h3 className="font-display text-3xl uppercase tracking-wide">{p.title}</h3>
                  <p className="mt-2 text-white/60">{p.text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-white/60">{t}</span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </section>

      <Explore />

      {/* Wide banner */}
      <section className="relative h-[70vh] min-h-[420px] overflow-hidden">
        <div data-parallax="18" className="absolute inset-x-0 -top-[15%] h-[130%]">
          <Image src="/images/rack.png" alt="Dumbbell rack under red neon lights" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-5 md:px-8">
          <Eyebrow>The floor</Eyebrow>
          <h2 className="reveal mt-3 max-w-2xl font-display text-5xl uppercase leading-none md:text-8xl">
            8,000 sq.ft of <span className="text-neon text-glow">pure iron</span>
          </h2>
          <p className="reveal mt-5 max-w-md text-white/70">Air-conditioned, open 5 AM to 11 PM, with steam room, lockers and a protein bar.</p>
        </div>
      </section>

      <Team />

      {/* Pricing */}
      <section id="pricing" className="relative border-y border-line bg-panel py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center">
            <Eyebrow>Membership</Eyebrow>
            <h2 className="reveal mt-3 font-display text-5xl uppercase leading-none md:text-7xl">Simple pricing</h2>
            <p className="reveal mx-auto mt-4 max-w-md text-white/60">No joining fee this month. Cancel anytime on monthly plans.</p>
          </div>
          <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
            {plans.map((p, i) => (
              <div key={p.name} className="reveal" data-delay={i * 0.12}>
                <TiltCard
                  className={`flex h-full flex-col rounded-3xl border p-8 ${
                    p.featured ? "border-neon bg-gradient-to-b from-neon/20 to-ink shadow-[0_0_60px_rgba(255,31,61,0.25)]" : "border-line bg-ink"
                  }`}
                >
                  {p.featured && (
                    <span className="mb-4 w-fit rounded-full bg-neon px-3 py-1 text-xs font-bold uppercase tracking-widest">Most popular</span>
                  )}
                  <p className="font-display text-2xl uppercase tracking-wide">{p.name}</p>
                  <p className="mt-4 flex items-baseline gap-1">
                    <span className="font-display text-6xl">₹{p.price}</span>
                    <span className="text-white/50">{p.per}</span>
                  </p>
                  <ul className="mt-8 flex-1 space-y-3 text-white/75">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-neon/20 text-[10px] text-neon">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`mt-8 rounded-full py-3.5 text-center font-semibold transition-transform hover:scale-[1.03] active:scale-[0.97] ${
                      p.featured ? "bg-neon shadow-[0_0_24px_rgba(255,31,61,0.5)]" : "border border-white/20 hover:bg-white/5"
                    }`}
                  >
                    Choose {p.name}
                  </a>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Bmi />

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-5 pb-8 md:px-8">
        <Eyebrow>Results</Eyebrow>
        <h2 className="reveal mt-3 font-display text-5xl uppercase leading-none md:text-7xl">Real members. Real gains.</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={t.name} className="reveal rounded-3xl border border-line bg-panel p-8" data-delay={i * 0.1}>
              <span className="rounded-full bg-neon/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-neon-soft">{t.tag}</span>
              <blockquote className="mt-5 text-lg leading-relaxed text-white/85">“{t.text}”</blockquote>
              <figcaption className="mt-6 text-sm text-white/50">— {t.name} · ★★★★★</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Contact />

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-white/40 md:flex-row md:px-8">
          <p className="font-display text-2xl tracking-wider text-white">{site.name}</p>
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a href={site.instagram} className="hover:text-white">Instagram ↗</a>
        </div>
      </footer>
    </main>
  );
}
