"use client";

import { processSteps } from "@/data/content";
import { Reveal } from "@/components/Reveal";

export function HowWeWorkSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-border-subtle bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div
        className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
            How We Work
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            From Your Idea to a Working Project
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-ink">
            A clear, collaborative five-step workflow built around transparency,
            learning, and dependable delivery.
          </p>
        </Reveal>

        {/* Horizontal timeline on desktop, vertical timeline on mobile/tablet */}
        <div className="relative mt-14">
          {/* Desktop horizontal connector line */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-[26px] hidden h-[2px] bg-gradient-to-r from-electric/20 via-electric/60 to-electric/20 lg:block"
            aria-hidden="true"
          />

          {/* Mobile vertical connector line */}
          <div
            className="pointer-events-none absolute bottom-4 left-[25px] top-4 w-[2px] bg-gradient-to-b from-electric/25 via-electric/60 to-electric/25 lg:hidden"
            aria-hidden="true"
          />

          <ol className="grid gap-8 lg:grid-cols-5 lg:gap-5">
            {processSteps.map((step, idx) => (
              <Reveal
                key={step.number}
                delay={idx * 0.07}
                className="relative flex gap-5 lg:flex-col lg:gap-5"
              >
                {/* Step node */}
                <div className="relative z-10 flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl border-2 border-electric bg-white font-mono text-sm font-bold text-electric shadow-sm">
                  {step.number}
                </div>

                {/* Step card */}
                <div className="flex-1 rounded-2xl border border-border-subtle bg-white p-5 shadow-2xs transition-colors hover:border-electric/35 lg:flex-1">
                  <h3 className="font-display text-base font-semibold leading-snug text-navy sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-ink">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
