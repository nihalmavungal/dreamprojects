"use client";

import { siteConfig } from "@/config/site";
import { Camera, Cpu, Users } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const mediaSlots = [
  {
    id: "workshop",
    icon: Cpu,
    title: "Workshop & Electronics Bench",
    hint: "Replace with real workshop & prototyping photo",
    aspect: "aspect-[16/10] sm:col-span-2",
    pathNote: "public/images/about/workshop.jpg",
  },
  {
    id: "team",
    icon: Users,
    title: "The Makers",
    hint: "Space for real team photo",
    aspect: "aspect-[4/3]",
    pathNote: "public/images/about/team.jpg",
  },
  {
    id: "bts",
    icon: Camera,
    title: "Behind the Scenes",
    hint: "Space for build & testing photo",
    aspect: "aspect-[4/3]",
    pathNote: "public/images/about/behind-the-scenes.jpg",
  },
];

export function AboutSection() {
  const showPhotoSlots = siteConfig.features.showAboutPhotoSlots;

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border-subtle bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={
            showPhotoSlots
              ? "grid items-center gap-12 lg:grid-cols-12"
              : "mx-auto max-w-3xl text-center"
          }
        >
          {/* Copy column */}
          <Reveal className={showPhotoSlots ? "lg:col-span-5" : ""}>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
              About Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Built by Makers, for Future Engineers
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-ink">
              <p>
                Dream Projects is a team of passionate makers and technology
                enthusiasts dedicated to helping students transform their ideas
                into practical engineering solutions.
              </p>
              <p>
                We combine hands-on development experience with personalized
                technical mentorship to make engineering projects more
                accessible, understandable and achievable.
              </p>
              <p>
                Whether you are exploring your first mini project or developing
                a complex final-year innovation, we help you navigate the
                journey from concept to working prototype.
              </p>
            </div>
          </Reveal>

          {/* Clean upload-ready slots for real team/workshop/BTS photography */}
          {showPhotoSlots && (
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {mediaSlots.map((slot, idx) => {
                const Icon = slot.icon;
                return (
                  <Reveal
                    key={slot.id}
                    delay={idx * 0.06}
                    className={slot.aspect}
                  >
                    <div className="bg-tech-grid relative flex h-full w-full flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong bg-white p-6 text-center transition-colors hover:border-electric/45">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric-soft text-electric">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="mt-3 font-display text-sm font-semibold text-navy sm:text-base">
                        {slot.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-muted">
                        {slot.hint}
                      </p>
                      <code className="mt-3 rounded bg-surface px-2 py-0.5 font-mono text-[10px] text-slate-muted">
                        {slot.pathNote}
                      </code>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
