import { ShieldCheck, Clock3, MessageSquareCode } from "lucide-react";
import { siteConfig } from "@/config/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppDirectCard } from "@/components/WhatsAppDirectCard";
import { Reveal } from "@/components/Reveal";

export function EnquirySection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 border-t border-border-subtle bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent_90%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left intro */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
              Project Enquiry
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Let&apos;s Build Something Together
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-ink">
              Have a project idea or need help finding one? Tell us your
              requirements, and our team will get in touch.
            </p>

            <ul className="mt-8 space-y-4 text-sm text-slate-ink">
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-electric ring-1 ring-border-subtle">
                  <MessageSquareCode className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <strong className="block font-semibold text-navy">
                    Feasibility Review
                  </strong>
                  We assess scope, components, and realistic technical paths.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-electric ring-1 ring-border-subtle">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <strong className="block font-semibold text-navy">
                    Milestone Planning
                  </strong>
                  Estimates and mentorship sessions aligned to your deadline.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-electric ring-1 ring-border-subtle">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <strong className="block font-semibold text-navy">
                    Private &amp; Secure
                  </strong>
                  Your contact details are used solely to respond to your enquiry.
                </span>
              </li>
            </ul>
          </Reveal>

          {/* Right form or direct WhatsApp buttons */}
          <div className="lg:col-span-8">
            {siteConfig.features.showEnquiryForm ? (
              <EnquiryForm compact />
            ) : (
              <WhatsAppDirectCard />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
