"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X } from "lucide-react";
import type { ProjectGalleryItem } from "@/data/projects";

interface ProjectGalleryProps {
  items: ProjectGalleryItem[];
}

export function ProjectGallery({ items }: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <>
      <div
        className={`grid gap-4 ${
          items.length === 1 ? "grid-cols-1" : "sm:grid-cols-2"
        }`}
      >
        {items.map((item, idx) => (
          <figure
            key={`${item.src}-${idx}`}
            className="group overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-2xs"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-electric"
              aria-label={`Open image preview: ${item.caption}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 75vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-navy/80 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-electric">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                Enlarge
              </span>
            </button>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-slate-ink sm:text-sm">
              <span>{item.caption}</span>
              {item.isPlaceholder && (
                <span className="rounded bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-slate-muted">
                  Illustrative Visual
                </span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-navy shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close image preview"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-navy/75 text-white backdrop-blur-sm transition-colors hover:bg-electric"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <p className="px-5 py-3.5 text-sm text-slate-200">
                {activeItem.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
