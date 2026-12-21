import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function WhatsAppDirectCard() {
  const defaultText = encodeURIComponent(
    siteConfig.contact.defaultWhatsAppMessage
  );

  return (
    <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric">
        Direct WhatsApp Enquiry
      </p>
      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
        Message Us on WhatsApp
      </h3>
      <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-ink sm:text-base">
        Tell us about your project idea, department, and deadline directly on
        WhatsApp. Choose either contact below to start a conversation.
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {siteConfig.whatsappContacts.map((person) => (
          <a
            key={person.number}
            href={`${person.url}?text=${defaultText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface/70 p-5 transition-all hover:-translate-y-0.5 hover:border-electric/45 hover:bg-electric-soft/45 hover:shadow-md hover:shadow-electric/10"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric-soft text-electric transition-colors group-hover:bg-electric group-hover:text-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-slate-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric"
                aria-hidden="true"
              />
            </div>

            <div className="mt-5">
              <p className="font-display text-lg font-bold text-navy">
                Message {person.name}
              </p>
              <p className="mt-0.5 font-mono text-sm font-medium text-slate-ink">
                {person.display}
              </p>
            </div>

            <span className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-electric px-4 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-electric-hover">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat with {person.name}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
