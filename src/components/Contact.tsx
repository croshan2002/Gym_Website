"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/** Trial-booking form. Sends the enquiry to the gym's WhatsApp (no backend needed). */
export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", goal: "Weight loss" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi ${site.name}! I'd like to book a free trial.\nName: ${form.name}\nPhone: ${form.phone}\nGoal: ${form.goal}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="reveal text-sm font-semibold uppercase tracking-[0.25em] text-neon">Visit us</p>
          <h2 className="reveal mt-3 font-display text-5xl uppercase leading-none md:text-7xl">
            Your first <br /> session is <span className="text-neon text-glow">free</span>
          </h2>
          <dl className="reveal mt-10 space-y-6 text-white/70">
            <div>
              <dt className="text-xs uppercase tracking-widest text-white/40">Address</dt>
              <dd className="mt-1 text-lg text-white">{site.address}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-white/40">Call / WhatsApp</dt>
              <dd className="mt-1 text-lg text-white">
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-neon">{site.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-white/40">Hours</dt>
              {site.hours.map(([d, t]) => (
                <dd key={d} className="mt-1 flex max-w-xs justify-between text-white">
                  <span>{d}</span>
                  <span className="text-white/70">{t}</span>
                </dd>
              ))}
            </div>
          </dl>
        </div>

        <form onSubmit={submit} className="reveal space-y-5 rounded-3xl border border-line bg-panel p-6 md:p-10">
          <p className="font-display text-3xl uppercase">Book a free trial</p>
          <Field label="Your name">
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" placeholder="Enter your name" />
          </Field>
          <Field label="Phone number">
            <input required type="tel" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" placeholder="98765 43210" />
          </Field>
          <Field label="Your goal">
            <select value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} className="input">
              {["Weight loss", "Muscle gain", "Strength", "Boxing / MMA", "General fitness"].map((g) => (
                <option key={g} className="bg-panel">{g}</option>
              ))}
            </select>
          </Field>
          <button className="w-full rounded-full bg-neon py-4 font-semibold shadow-[0_0_30px_rgba(255,31,61,0.5)] transition-transform hover:scale-[1.02] active:scale-[0.98]">
            Book via WhatsApp →
          </button>
          <p className="text-center text-xs text-white/40">We&apos;ll confirm your slot within 1 hour.</p>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-widest text-white/50">{label}</span>
      {children}
    </label>
  );
}
