import Link from "next/link";
import { Locale, localeHref } from "@/lib/i18n";

interface GtsLogoProps {
  locale: Locale;
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Preserves the existing GTS brand identity.
 * Drop the official GTS logo file at /public/images/gts-logo.png (or .svg)
 * to render the exact raster/vector mark without distortion or redesign.
 */
export function GtsLogo({
  locale,
  variant = "light",
  className = "",
}: GtsLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href={localeHref(locale, "/")}
      aria-label="GTS — Global Trading Services"
      className={`inline-flex items-center gap-3 group ${className}`}
    >
      <span
        className={`inline-flex items-center justify-center px-2.5 py-1 border text-base font-semibold tracking-[0.22em] leading-none transition-colors duration-300 ${
          isLight
            ? "border-[#B99A67]/70 text-white group-hover:border-[#B99A67]"
            : "border-[#17191C]/80 text-[#17191C] group-hover:border-[#B99A67]"
        }`}
      >
        GTS
      </span>
      <span className="hidden sm:flex flex-col leading-tight">
        <span
          className={`text-[10px] tracking-[0.2em] uppercase font-medium ${
            isLight ? "text-white/90" : "text-[#17191C]"
          }`}
        >
          {locale === "ar" ? "جلوبال تريدنج سيرفيسز" : "Global Trading Services"}
        </span>
        <span
          className={`text-[9px] tracking-[0.14em] uppercase ${
            isLight ? "text-[#B99A67]" : "text-[#77736D]"
          }`}
        >
          {locale === "ar" ? "الأنظمة المعمارية والديكور" : "Architectural Solutions"}
        </span>
      </span>
    </Link>
  );
}
