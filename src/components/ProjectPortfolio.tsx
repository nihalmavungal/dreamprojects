"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";

interface ProjectPortfolioProps {
  showHeading?: boolean;
  showViewAllLink?: boolean;
  id?: string;
}

export function ProjectPortfolio({
  showHeading = true,
  showViewAllLink = false,
  id = "projects",
}: ProjectPortfolioProps) {
  return (
    <section
      id={id}
      className="scroll-mt-20 border-t border-border-subtle bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          {showHeading && (
            <Reveal className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
                Project Portfolio
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Ideas We&apos;ve Brought to Life
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-ink">
                Explore some of the engineering solutions and innovative
                prototypes we have developed.
              </p>
            </Reveal>
          )}

          {showViewAllLink && (
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-electric transition-colors hover:text-electric-hover lg:self-auto"
            >
              Browse Full Portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Portfolio grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.04} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
