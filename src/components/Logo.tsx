import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "light", className = "" }: LogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 focus-visible:rounded-lg ${className}`}
      aria-label="Dream Projects Home"
    >
      <span
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
          isDark
            ? "border-blue-400/30 bg-blue-500/15 text-blue-400 group-hover:border-blue-400/60"
            : "border-navy/10 bg-navy text-white group-hover:bg-electric group-hover:border-electric"
        }`}
      >
        {/* Minimalist schematic / circuit node mark */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:scale-105"
        >
          <path
            d="M6 5h6a7 7 0 0 1 0 14H6V5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="12.5" cy="12" r="2" fill="#3B82F6" />
          <path
            d="M14.5 12H19"
            stroke="#3B82F6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-base font-bold tracking-tight sm:text-lg ${
            isDark ? "text-white" : "text-navy"
          }`}
        >
          Dream <span className={isDark ? "text-blue-400" : "text-electric"}>Projects</span>
        </span>
      </span>
    </Link>
  );
}
