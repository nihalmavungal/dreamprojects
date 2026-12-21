"use client";

import { achievements } from "@/data/content";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Reveal } from "@/components/Reveal";

export function AchievementsSection() {
  return (
    <section
      aria-label="Dream Projects achievements"
      className="border-b border-border-subtle bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-8 divide-y divide-border-subtle md:grid-cols-3 md:gap-0 md:divide-x md:divide-y-0">
          {achievements.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.08}
              className="flex flex-col items-start pt-6 first:pt-0 md:px-8 md:pt-0 lg:px-10"
            >
              <p className="font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
                {typeof item.value === "number" ? (
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                ) : (
                  <span className="text-electric">{item.staticDisplay}</span>
                )}
              </p>
              <p className="mt-2 text-base font-semibold text-navy">
                {item.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-muted">
                {item.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
