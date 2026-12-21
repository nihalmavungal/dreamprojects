"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getProjectBySlug } from "@/data/projects";
import { getProjectWhatsAppMessage } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath !== null && menuPath === pathname;

  // Detect if visitor is viewing a specific project detail page
  const slugMatch = pathname?.match(/^\/projects\/([^/]+)\/?$/);
  const activeProject = slugMatch ? getProjectBySlug(slugMatch[1]) : undefined;
  const messageText = activeProject
    ? getProjectWhatsAppMessage(activeProject.name)
    : siteConfig.contact.defaultWhatsAppMessage;
  const encodedMessage = encodeURIComponent(messageText);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-label="Choose WhatsApp contact"
            className="w-72 rounded-2xl border border-border-subtle bg-white p-4 shadow-xl shadow-navy/15"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-navy">
                  Chat on WhatsApp
                </p>
                <p className="text-xs text-slate-muted">
                  Choose who you&apos;d like to message:
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMenuPath(null)}
                aria-label="Close WhatsApp menu"
                className="rounded p-0.5 text-slate-muted hover:bg-surface hover:text-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {siteConfig.whatsappContacts.map((person) => (
                <a
                  key={person.number}
                  href={`${person.url}?text=${encodedMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuPath(null)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 transition-colors hover:border-electric/40 hover:bg-electric-soft"
                >
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-navy">
                      {person.name}
                    </p>
                    <p className="font-mono text-[11px] text-slate-muted">
                      {person.display}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-electric text-white">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setMenuPath(menuOpen ? null : pathname)}
        aria-expanded={menuOpen}
        aria-label="WhatsApp contact options"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-navy text-white shadow-lg shadow-navy/20 ring-4 ring-white/80 transition-all hover:scale-105 hover:bg-electric sm:h-14 sm:w-auto sm:gap-2.5 sm:px-5"
      >
        <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
        <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
