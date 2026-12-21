import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  MessageCircle,
  PlayCircle,
} from "lucide-react";
import {
  getProjectBySlug,
  getRelatedProjects,
  projects,
} from "@/data/projects";
import {
  getProjectWhatsAppMessage,
  getWhatsAppUrl,
} from "@/lib/whatsapp";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectCard } from "@/components/ProjectCard";
import { FinalCtaSection } from "@/components/FinalCtaSection";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.name,
    description: project.shortDescription,
    openGraph: {
      title: `${project.name} | Dream Projects`,
      description: project.shortDescription,
      images: [{ url: project.coverImage, alt: project.coverAlt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(project.slug, 3);
  const whatsappUrl = getWhatsAppUrl(getProjectWhatsAppMessage(project.name));

  return (
    <>
      <article className="bg-surface">
        {/* Top breadcrumb & hero */}
        <section className="relative border-b border-border-subtle bg-white pb-12 pt-8 sm:pb-16 sm:pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-muted transition-colors hover:text-electric"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Projects
            </Link>

            <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-md bg-electric-soft px-2.5 py-1 font-mono text-xs font-semibold text-electric"
                    >
                      {cat}
                    </span>
                  ))}
                </div>

                <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
                  {project.name}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-ink sm:text-lg">
                  {project.shortDescription}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:justify-end">
                <Link
                  href={`/contact?project=${encodeURIComponent(project.slug)}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-electric-hover"
                >
                  Need a Similar Project?
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Cover image */}
            <div className="mt-10 overflow-hidden rounded-2xl border border-border-subtle bg-slate-100 shadow-[0_20px_50px_-24px_rgba(11,18,33,0.18)]">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={project.coverImage}
                  alt={project.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1216px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Main project details */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Primary narrative */}
            <div className="space-y-12 lg:col-span-8">
              {/* Overview */}
              <div>
                <h2 className="font-display text-2xl font-bold text-navy">
                  Project Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-ink">
                  {project.overview}
                </p>
              </div>

              {/* Problem & Solution cards */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-border-subtle bg-white p-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-muted">
                    Problem Statement
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-ink sm:text-[15px]">
                    {project.problemStatement}
                  </p>
                </div>
                <div className="rounded-2xl border border-electric/20 bg-electric-soft/50 p-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-electric">
                    Proposed Solution
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-navy sm:text-[15px]">
                    {project.proposedSolution}
                  </p>
                </div>
              </div>

              {/* Key features */}
              <div>
                <h2 className="font-display text-2xl font-bold text-navy">
                  Key Features
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 rounded-xl border border-border-subtle bg-white p-4 text-sm leading-relaxed text-slate-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-electric"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Working principle */}
              <div>
                <h2 className="font-display text-2xl font-bold text-navy">
                  Working Principle
                </h2>
                <ol className="mt-5 space-y-3">
                  {project.workingPrinciple.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-4 rounded-xl border border-border-subtle bg-white p-4 sm:p-5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy font-mono text-xs font-bold text-white">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm leading-relaxed text-slate-ink sm:text-[15px]">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Image gallery */}
              <div>
                <h2 className="font-display text-2xl font-bold text-navy">
                  Project Gallery
                </h2>
                <div className="mt-4">
                  <ProjectGallery items={project.gallery} />
                </div>
              </div>

              {/* Optional demonstration video */}
              {project.demoVideoUrl && (
                <div>
                  <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-navy">
                    <PlayCircle
                      className="h-6 w-6 text-electric"
                      aria-hidden="true"
                    />
                    Demonstration Video
                  </h2>
                  <div className="mt-4 overflow-hidden rounded-2xl border border-border-subtle bg-navy">
                    <div className="relative aspect-video w-full">
                      {project.demoVideoUrl.endsWith(".mp4") ? (
                        <video
                          controls
                          src={project.demoVideoUrl}
                          className="h-full w-full"
                        />
                      ) : (
                        <iframe
                          src={project.demoVideoUrl}
                          title={`${project.name} demonstration video`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="h-full w-full"
                        />
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky sidebar */}
            <aside className="space-y-6 lg:col-span-4 lg:sticky lg:top-24">
              {/* Tech stack card */}
              <div className="rounded-2xl border border-border-subtle bg-white p-6">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-electric" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-navy">
                    Technologies Used
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border-subtle bg-surface px-3 py-1.5 font-mono text-xs font-medium text-navy"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Need a Similar Project CTA card */}
              <div className="rounded-2xl border border-navy/10 bg-navy p-6 text-white shadow-lg shadow-navy/15">
                <h3 className="font-display text-xl font-bold">
                  Need a Similar Project?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  We can adapt this architecture to your department, sensor
                  requirements, software stack, and submission timeline—with
                  1:1 walkthrough sessions.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href={`/contact?project=${encodeURIComponent(project.slug)}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-hover"
                  >
                    Discuss This Build
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#F26C72]"
                        aria-hidden="true"
                      />
                      Ask on WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Related projects */}
        {related.length > 0 && (
          <section className="border-t border-border-subtle bg-white py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
                    Explore More
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                    Related Projects
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="text-sm font-semibold text-electric hover:text-electric-hover"
                >
                  View All Projects →
                </Link>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <ProjectCard key={item.slug} project={item} />
                ))}
              </div>
            </div>
          </section>
        )}
      </article>

      <FinalCtaSection />
    </>
  );
}
