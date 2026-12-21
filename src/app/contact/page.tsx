import { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactFormWrapper } from "@/components/ContactFormWrapper";
import { WhatsAppDirectCard } from "@/components/WhatsAppDirectCard";

export const metadata: Metadata = {
  title: "Contact & Project Enquiry",
  description:
    "Share your mini project, final-year project, or prototype requirements with Dream Projects for guidance, planning, and technical mentorship.",
};

export default function ContactPage() {
  const showForm = siteConfig.features.showEnquiryForm;

  return (
    <section className="relative overflow-hidden bg-surface py-14 sm:py-18 lg:py-22">
      <div
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_50%,transparent_100%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
              Contact &amp; Enquiry
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Let&apos;s Build Something Together
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-ink">
              Have a project idea or need help finding one? Tell us your
              requirements, and our team will get in touch.
            </p>

            {showForm && (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-border-subtle bg-white/80 p-4 text-xs leading-relaxed text-slate-ink">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-electric"
                  aria-hidden="true"
                />
                <span>
                  Submitted details are transmitted securely and used only to
                  respond to your project enquiry. We never display a success
                  confirmation unless your submission has been recorded.
                </span>
              </div>
            )}
          </div>

          {/* Right column: Enquiry form (when enabled) or direct WhatsApp buttons */}
          <div className="lg:col-span-8">
            {showForm ? (
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-border-subtle bg-white p-8 text-sm text-slate-muted">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactFormWrapper />
              </Suspense>
            ) : (
              <WhatsAppDirectCard />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
