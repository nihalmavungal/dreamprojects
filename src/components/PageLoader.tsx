"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const SESSION_KEY = "dp_intro_seen";

export function PageLoader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "hidden">("visible");

  useEffect(() => {
    // Only show the brief splash loader once per browser tab session
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        const frame = requestAnimationFrame(() => setPhase("hidden"));
        return () => cancelAnimationFrame(frame);
      }
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in private contexts
    }

    let fadeTimer = 0;
    let hideTimer = 0;

    const dismiss = () => {
      setPhase("fading");
      hideTimer = window.setTimeout(() => setPhase("hidden"), 280);
    };

    // Cap the splash duration so slow assets never block interaction
    const maxCap = window.setTimeout(dismiss, 700);

    if (document.readyState === "complete") {
      fadeTimer = window.setTimeout(dismiss, 220);
    } else {
      window.addEventListener("load", dismiss, { once: true });
    }

    return () => {
      window.clearTimeout(maxCap);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener("load", dismiss);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden={phase === "fading"}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-surface transition-opacity duration-300 ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative flex flex-col items-center">
        <Image
          src="/images/brand/logo-light-bg.png"
          alt="Dream Projects"
          width={1091}
          height={707}
          priority
          className="h-14 w-auto object-contain sm:h-16"
        />
        <div className="mt-6 h-1 w-44 overflow-hidden rounded-full bg-border-subtle">
          <div className="dp-loader-bar h-full w-2/5 rounded-full bg-electric" />
        </div>
        <p className="mt-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-muted">
          Dream. Design. Develop.
        </p>
      </div>
    </div>
  );
}
