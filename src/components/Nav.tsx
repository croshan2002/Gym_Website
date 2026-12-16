"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const links = [
  ["Programs", "#programs"],
  ["3D Zone", "#explore"],
  ["Trainers", "#trainers"],
  ["Pricing", "#pricing"],
  ["BMI", "#bmi"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-ink/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center gap-2 font-display text-2xl tracking-wider">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-neon text-base text-white shadow-[0_0_20px_#ff1f3d]">IF</span>
          {site.name}
        </a>
        <ul className="hidden items-center gap-7 text-sm text-white/70 lg:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="transition-colors hover:text-white">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-neon px-5 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,31,61,0.55)] transition-transform hover:scale-[1.04] active:scale-[0.97] sm:inline-block"
          >
            Free Trial
          </a>
          <button
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
            </span>
          </button>
        </div>
      </nav>
      {open && (
        <ul className="flex flex-col gap-1 px-5 pb-5 lg:hidden">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-display text-2xl tracking-wide hover:bg-white/5">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
