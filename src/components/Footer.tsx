import Link from "next/link";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/content";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/Logo";
import { CurrentYear } from "@/components/CurrentYear";

export function Footer() {
  const whatsappUrl = getWhatsAppUrl();
  const { email, instagramUrl, instagramHandle, whatsappDisplay } =
    siteConfig.contact;

  return (
    <footer className="border-t border-white/10 bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.shortDescription}
            </p>
            <p className="mt-5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details — strictly configurable, no fake data */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{whatsappDisplay || "WhatsApp Chat"}</span>
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 text-slate-400 transition-colors hover:text-white"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-slate-500"
                      aria-hidden="true"
                    />
                    <span>WhatsApp (via Enquiry)</span>
                  </Link>
                )}
              </li>

              <li>
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <span className="break-all">{email}</span>
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 text-slate-400 transition-colors hover:text-white"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-slate-500"
                      aria-hidden="true"
                    />
                    <span>Email (via Enquiry Form)</span>
                  </Link>
                )}
              </li>

              {instagramUrl && (
                <li>
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <Instagram
                      className="h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{instagramHandle || "Instagram"}</span>
                  </a>
                </li>
              )}
            </ul>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-blue-400/50 hover:bg-blue-500/15"
            >
              Submit a Project Enquiry →
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © <CurrentYear /> {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
