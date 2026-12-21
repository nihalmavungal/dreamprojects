import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Learn how ${siteConfig.name} collects, uses, and protects enquiry information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
          Legal
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-muted">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 rounded-2xl border border-border-subtle bg-white p-6 text-sm leading-relaxed text-slate-ink sm:p-10 sm:text-[15px]">
          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a project enquiry through our website, we collect
              the details you voluntarily provide—such as your name, WhatsApp
              number, optional email address, college name, department, project
              preferences, expected completion date, project description, and
              any optional requirement document you choose to upload.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use the information you submit solely to evaluate your project
              enquiry, prepare feasibility guidance or estimates, schedule
              consultation or mentorship sessions, and communicate with you
              regarding your requested project support.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              3. Data Storage &amp; Handling
            </h2>
            <p className="mt-2">
              Enquiry form submissions are validated server-side and stored in a
              restricted Google Sheet managed by {siteConfig.name} (and, when a
              file is attached and Drive storage is enabled, in a private Google
              Drive folder). We do not sell, rent, or trade your personal
              contact details with third parties for marketing purposes.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              4. Third-Party Links
            </h2>
            <p className="mt-2">
              If you choose to contact us via WhatsApp or visit an external
              social profile link, those platforms process data according to
              their own privacy policies.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-navy">
              5. Your Choices &amp; Deletion Requests
            </h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your
              submitted enquiry information at any time by reaching out through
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
