"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { getProjectBySlug } from "@/data/projects";
import {
  getProjectWhatsAppMessage,
  getWhatsAppUrl,
  isWhatsAppConfigured,
} from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [noticeOpen, setNoticeOpen] = useState(false);

  // Detect if visitor is viewing a specific project detail page
  const slugMatch = pathname?.match(/^\/projects\/([^/]+)\/?$/);
  const activeProject = slugMatch ? getProjectBySlug(slugMatch[1]) : undefined;
  const message = activeProject
    ? getProjectWhatsAppMessage(activeProject.name)
    : undefined;

  const whatsappUrl = getWhatsAppUrl(message);
  const configured = isWhatsAppConfigured();

  useEffect(() => {
    setNoticeOpen(false);
  }, [pathname]);

  if (configured && whatsappUrl) {
    return (
      <div className="fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            activeProject
              ? `Chat on WhatsApp about ${activeProject.name}`
              : "Chat with Dream Projects on WhatsApp"
          }
          className="group flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-navy/20 ring-4 ring-white/80 transition-all hover:scale-105 hover:bg-[#1fb85a] focus-visible:outline-electric sm:h-14 sm:w-auto sm:gap-2.5 sm:px-5"
        >
          <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span className="hidden text-sm font-semibold sm:inline">
            Chat on WhatsApp
          </span>
        </a>
      </div>
    );
  }

  // Graceful state when NEXT_PUBLIC_WHATSAPP_NUMBER is not configured yet
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {noticeOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-label="WhatsApp contact setup"
            className="w-72 rounded-xl border border-border-subtle bg-white p-4 shadow-xl shadow-navy/10"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold text-navy">
                WhatsApp Not Configured Yet
              </p>
              <button
                type="button"
                onClick={() => setNoticeOpen(false)}
                aria-label="Dismiss message"
                className="rounded p-0.5 text-slate-muted hover:bg-surface hover:text-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-ink">
              Add your business number to{" "}
              <code className="rounded bg-surface px-1 py-0.5 font-mono text-[11px] text-navy">
                NEXT_PUBLIC_WHATSAPP_NUMBER
              </code>{" "}
              to activate direct WhatsApp chat. Meanwhile, send your requirements
              through our enquiry form.
            </p>
            <Link
              href={
                activeProject
                  ? `/contact?project=${encodeURIComponent(activeProject.slug)}`
                  : "/contact"
              }
              onClick={() => setNoticeOpen(false)}
              className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-electric px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-electric-hover"
            >
              Open Enquiry Form
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setNoticeOpen((prev) => !prev)}
        aria-label="WhatsApp contact options"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-navy text-white shadow-lg shadow-navy/20 ring-4 ring-white/80 transition-all hover:scale-105 hover:bg-electric sm:h-14 sm:w-auto sm:gap-2.5 sm:px-5"
      >
        <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
        <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
