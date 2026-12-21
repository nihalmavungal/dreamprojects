import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Dream Projects"
      className="flex min-h-[70vh] flex-col items-center justify-center bg-surface px-4"
    >
      <Image
        src="/images/brand/logo-light-bg.png"
        alt="Dream Projects"
        width={1091}
        height={707}
        priority
        className="h-12 w-auto object-contain sm:h-14"
      />
      <div className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-border-subtle">
        <div className="dp-loader-bar h-full w-2/5 rounded-full bg-electric" />
      </div>
      <p className="mt-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-muted">
        Loading…
      </p>
    </div>
  );
}
