"use client";

import {
  Box,
  Brain,
  Code2,
  Cpu,
  GraduationCap,
  Wifi,
} from "lucide-react";
import { services, type ServiceItem } from "@/data/content";
import { Reveal } from "@/components/Reveal";

const iconMap: Record<ServiceItem["icon"], typeof Cpu> = {
  cpu: Cpu,
  code: Code2,
  brain: Brain,
  wifi: Wifi,
  box: Box,
  graduation: GraduationCap,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
            Our Services
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Everything You Need to Bring Your Project to Life
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-ink">
            End-to-end engineering support across embedded hardware, software
            systems, AI, prototyping, and hands-on technical mentorship.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.id} delay={idx * 0.05} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-border-subtle bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-electric/35 hover:shadow-[0_14px_30px_-14px_rgba(234,63,71,0.18)] sm:p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-electric/15 bg-electric-soft text-electric transition-colors duration-300 group-hover:bg-electric group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-ink">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border-subtle/80 pt-4">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-surface px-2 py-1 font-mono text-[11px] font-medium text-slate-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
