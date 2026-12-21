import type { Metadata } from "next";
import { ProjectPortfolio } from "@/components/ProjectPortfolio";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Projects Portfolio",
  description:
    "Explore hardware, software, IoT, AI & ML, and robotics engineering prototypes developed with Dream Projects.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle bg-surface py-14 sm:py-18 lg:py-20">
        <div
          className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_50%,transparent_100%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
            Project Portfolio
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            Ideas We&apos;ve Brought to Life
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-ink sm:text-lg">
            Browse our engineering prototypes across embedded hardware, IoT
            systems, AI &amp; computer vision, robotics, and custom software.
          </p>
        </div>
      </section>

      <ProjectPortfolio showHeading={false} id="all-projects" />
      <FinalCtaSection />
    </>
  );
}
