import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-surface px-4 py-20">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric">
          404 · Route Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-navy">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-ink sm:text-base">
          The page or project entry you are looking for does not exist or may
          have been moved.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-electric-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-xl border border-border-strong bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface"
          >
            Explore Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
