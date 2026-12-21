import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms governing project development support and technical mentorship from ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <section className="bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
          Legal
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Terms and Conditions
        </h1>
        <p className="mt-3 text-sm text-slate-muted">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 rounded-2xl border border-border-subtle bg-white p-6 text-sm leading-relaxed text-slate-ink sm:p-10 sm:text-[15px]">
          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              1. Scope of Services
            </h2>
            <p className="mt-2">
              {siteConfig.name} provides engineering project development
              assistance, prototyping support, hardware/software integration,
              and personalized technical mentorship for students and makers.
              Specific deliverables, timelines, component responsibilities, and
              pricing are confirmed individually after consultation.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              2. Enquiries &amp; Estimates
            </h2>
            <p className="mt-2">
              Submitting an enquiry form on this website does not constitute a
              binding agreement or guarantee of availability. Budget ranges and
              timelines discussed prior to final confirmation are estimates and
              may vary based on component availability or changes in technical
              scope.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              3. Student Participation &amp; Mentorship
            </h2>
            <p className="mt-2">
              Our mentorship services are designed to help students learn and
              understand the code, circuits, working principles, and engineering
              concepts involved in their projects. Students remain responsible
              for complying with their institution&apos;s academic policies and
              submission guidelines.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              4. Portfolio Visuals
            </h2>
            <p className="mt-2">
              Portfolio entries marked as concept or illustrative visuals serve
              as representative previews of project architectures until final
              prototype photographs are uploaded. Actual hardware enclosures,
              board layouts, and components may differ depending on build
              requirements.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              5. Updates to These Terms
            </h2>
            <p className="mt-2">
              We may revise these terms periodically to reflect updates to our
              services or website. Questions about these terms can be raised via
              our{" "}
              <Link
                href="/contact"
                className="font-medium text-electric underline-offset-2 hover:underline"
              >
                contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
