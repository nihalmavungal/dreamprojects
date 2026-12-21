import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const showDetails = siteConfig.features.showProjectDetails;

  const thumbnailContent = (
    <>
      <Image
        src={project.coverImage}
        alt={project.coverAlt}
        fill
        loading="lazy"
        decoding="async"
        quality={72}
        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3">
        <span className="rounded-md bg-navy/85 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
          {project.primaryCategory}
        </span>
      </div>
    </>
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-electric/35 hover:shadow-[0_18px_36px_-18px_rgba(11,18,33,0.18)]">
      {/* Thumbnail */}
      {showDetails ? (
        <Link
          href={`/projects/${project.slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100"
          tabIndex={-1}
          aria-hidden="true"
        >
          {thumbnailContent}
        </Link>
      ) : (
        <div className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100">
          {thumbnailContent}
        </div>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold tracking-tight text-navy sm:text-xl">
          {showDetails ? (
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors group-hover:text-electric"
            >
              {project.name}
            </Link>
          ) : (
            project.name
          )}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-ink">
          {project.shortDescription}
        </p>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-slate-ink"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer button (temporarily hidden when showProjectDetails is false) */}
        {showDetails && (
          <div className="mt-5 border-t border-border-subtle pt-4">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex w-full items-center justify-between text-sm font-semibold text-navy transition-colors hover:text-electric"
            >
              <span>View Project</span>
              <ArrowUpRight
                className="h-4 w-4 text-electric transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
