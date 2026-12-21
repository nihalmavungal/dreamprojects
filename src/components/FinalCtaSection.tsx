import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function FinalCtaSection() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section className="relative overflow-hidden bg-navy py-20 sm:py-24">
      <div
        className="bg-tech-grid-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_40%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[520px] -translate-x-1/2 rounded-full bg-electric/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F26C72]">
          Start Building
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Great Projects Start With a Conversation.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Whether you have a complete project idea or are just getting started,
          we&apos;re here to help you take the next step.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-electric/30 transition-all hover:bg-electric-hover active:scale-[0.98] sm:w-auto sm:text-base"
          >
            Discuss Your Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:border-white/35 hover:bg-white/10 sm:w-auto sm:text-base"
            >
              <MessageCircle className="h-4 w-4 text-[#F26C72]" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          ) : (
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:border-white/35 hover:bg-white/10 sm:w-auto sm:text-base"
            >
              <MessageCircle className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
              Chat on WhatsApp
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
