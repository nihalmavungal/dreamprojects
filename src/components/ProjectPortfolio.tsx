"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  PROJECT_FILTERS,
  projects,
  type ProjectFilter,
} from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";

interface ProjectPortfolioProps {
  showHeading?: boolean;
  showViewAllLink?: boolean;
  initialFilter?: ProjectFilter;
  id?: string;
}

export function ProjectPortfolio({
  showHeading = true,
  showViewAllLink = false,
  initialFilter = "All Projects",
  id = "projects",
}: ProjectPortfolioProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>(initialFilter);

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) =>
          project.categories.includes(activeFilter)
        );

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

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isSelected
                    ? "text-white"
                    : "border border-border-subtle bg-surface text-slate-ink hover:border-border-strong hover:text-navy"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId={`portfolio-filter-${id}`}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-navy shadow-xs"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* Portfolio grid */}
        <motion.div
          layout
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-border-strong bg-surface px-6 py-12 text-center">
            <p className="text-base font-medium text-navy">
              No projects listed under &ldquo;{activeFilter}&rdquo; yet.
            </p>
            <p className="mt-1.5 text-sm text-slate-muted">
              We build custom {activeFilter} projects on request. Reach out with
              your idea!
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-electric px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-electric-hover"
            >
              Discuss a {activeFilter} Project
            </Link>
          </div>
        )}

        <p className="mt-8 text-xs text-slate-muted">
          Note: Entries marked <span className="font-medium text-slate-ink">Concept Visual</span>{" "}
          use illustrative prototype photographs while final workshop photos are
          being added.
        </p>
      </div>
    </section>
  );
}
