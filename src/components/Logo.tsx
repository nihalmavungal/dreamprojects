import Image from "next/image";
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
      className={`group inline-flex items-center focus-visible:rounded-lg ${className}`}
      aria-label="Dream Projects Home"
    >
      <Image
        src={
          isDark
            ? "/images/brand/logo-dark-bg.png"
            : "/images/brand/logo-light-bg.png"
        }
        alt="Dream Projects"
        width={1091}
        height={707}
        priority={!isDark}
        className={`w-auto object-contain transition-opacity duration-200 group-hover:opacity-90 ${
          isDark ? "h-11 sm:h-12" : "h-9 sm:h-10"
        }`}
      />
    </Link>
  );
}
