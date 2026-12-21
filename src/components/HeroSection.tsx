"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Cpu, Radio, Terminal } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-surface">
      {/* Subtle technical grid and radial ambient wash */}
      <div
        className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_55%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-electric/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-electric/20 bg-white px-3.5 py-1.5 shadow-xs"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric sm:text-xs">
                Engineering Ideas Into Reality
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.5rem]"
            >
              Your Idea. Our Expertise.{" "}
              <span className="text-electric">Let&apos;s Build It Together.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-ink sm:text-lg"
            >
              From mini projects to final-year innovations, we help students turn
              their ideas into working solutions through engineering expertise,
              hands-on development and personalized mentorship.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-electric px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-electric/25 transition-all hover:bg-electric-hover hover:shadow-md hover:shadow-electric/30 active:scale-[0.98] sm:text-base"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-strong bg-white px-6 py-3.5 text-sm font-semibold text-navy shadow-2xs transition-all hover:border-navy/30 hover:bg-surface sm:text-base"
              >
                <Compass className="h-4 w-4 text-electric" aria-hidden="true" />
                Explore Our Work
              </Link>
            </motion.div>

            {/* Quick discipline strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border-subtle pt-6 text-xs font-medium text-slate-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                Embedded &amp; PCB
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Radio className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                IoT &amp; Robotics
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                Web, Apps &amp; AI/ML
              </span>
            </motion.div>
          </div>

          {/* Engineering visual composition */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Main hardware workbench frame */}
              <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-white p-2.5 shadow-[0_20px_50px_-20px_rgba(11,18,33,0.16)] sm:p-3">
                {/* CAD-style top bar */}
                <div className="mb-2.5 flex items-center justify-between px-1.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-electric/60" />
                  </div>
                  <span className="font-mono text-[11px] font-medium text-slate-muted">
                    prototype_bench · hardware_rev_2
                  </span>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src="/images/hero/workbench.jpg"
                    alt="Hardware engineering workbench featuring a custom microcontroller PCB, OLED display, rotary encoder, digital calipers, and 3D-printed enclosure"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  {/* Very subtle bottom vignette for badge legibility */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/35 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-3 left-3 rounded-md bg-navy/80 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wide text-white backdrop-blur-sm">
                    PCB · MCU · 3D ENCLOSURE
                  </span>
                </div>
              </div>

              {/* Subtle floating telemetry chip (top-left on desktop) */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-4 top-14 hidden rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 shadow-lg shadow-navy/10 sm:block"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric-soft text-electric">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-muted">
                      Hardware Stack
                    </p>
                    <p className="text-xs font-semibold text-navy">
                      ESP32 · STM32 · RPi
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Subtle floating firmware snippet card (bottom-right on desktop) */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 5.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="absolute -bottom-5 -right-2 hidden w-60 rounded-xl border border-navy/10 bg-navy p-3.5 shadow-xl shadow-navy/20 sm:block lg:-right-5"
              >
                <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
                  <span className="font-mono text-[10px] text-blue-300">
                    sensor_node.ino
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </div>
                <pre className="font-mono text-[10px] leading-relaxed text-slate-300">
                  <code>
                    <span className="text-blue-400">void</span> loop() &#123;{"\n"}
                    {"  "}val = readSensor();{"\n"}
                    {"  "}oled.print(val);{"\n"}
                    {"  "}sendTelemetry(val);{"\n"}
                    &#125;
                  </code>
                </pre>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
