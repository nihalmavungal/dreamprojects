"use client";

import {
  BookOpen,
  CalendarCheck,
  Layers,
  LifeBuoy,
  Receipt,
  Sliders,
  UserCheck,
  Wrench,
} from "lucide-react";
import { benefits, type BenefitItem } from "@/data/content";
import { Reveal } from "@/components/Reveal";

const iconMap: Record<BenefitItem["icon"], typeof UserCheck> = {
  "user-check": UserCheck,
  wrench: Wrench,
  sliders: Sliders,
  receipt: Receipt,
  layers: Layers,
  "book-open": BookOpen,
  "calendar-check": CalendarCheck,
  "life-buoy": LifeBuoy,
};

export function WhyChooseSection() {
  return (
    <section className="border-t border-border-subtle bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Narrative column */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              More Than Just Project Development
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-ink">
              We believe engineering projects should build your capability, not
              just satisfy a submission checklist. You actively participate,
              explore real circuits and code, and understand how every piece
              works before presentation day.
            </p>

            <div className="mt-6 rounded-xl border border-electric/20 bg-electric-soft/70 p-4">
              <p className="text-sm font-medium leading-relaxed text-navy">
                Our goal: you finish with both a working prototype{" "}
                <span className="font-semibold text-electric">and</span> the
                technical confidence to explain every decision behind it.
              </p>
            </div>
          </Reveal>

          {/* Benefits grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {benefits.map((benefit, idx) => {
              const Icon = iconMap[benefit.icon];
              return (
                <Reveal key={benefit.id} delay={idx * 0.04}>
                  <div className="flex h-full gap-4 rounded-xl border border-border-subtle bg-surface/60 p-5 transition-all hover:border-electric/30 hover:bg-white hover:shadow-xs">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-electric shadow-2xs ring-1 ring-border-subtle">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-navy sm:text-base">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-ink">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
