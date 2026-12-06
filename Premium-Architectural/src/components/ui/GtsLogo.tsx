import Link from "next/link";
import { Locale, localeHref } from "@/lib/i18n";

interface GtsLogoProps {
  locale: Locale;
  variant?: "dark" | "light";
}

export function GtsLogo({ locale, variant = "dark" }: GtsLogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href={localeHref(locale, "/")}
      aria-label="GTS — Global Trading Services"
      className="inline-flex items-center gap-3 group"
    >
      <span
        className={`inline-flex items-center justify-center px-2.5 py-1 border-2 text-sm font-bold tracking-[0.2em] leading-none transition-colors ${
          isDark
            ? "border-[#25272A] text-[#25272A] group-hover:border-[#B99A67]"
            : "border-[#B99A67] text-white"
        }`}
      >
        GTS
      </span>
      <span className="hidden sm:flex flex-col leading-tight">
        <span
          className={`text-[11px] font-semibold tracking-[0.14em] uppercase ${
            isDark ? "text-[#25272A]" : "text-white"
          }`}
        >
          {locale === "ar" ? "جلوبال تريدنج سيرفيسز" : "Global Trading Services"}
        </span>
        <span
          className={`text-[9.5px] tracking-[0.1em] uppercase ${
            isDark ? "text-[#77736D]" : "text-[#D8CBB8]"
          }`}
        >
          {locale === "ar" ? "الحلول المعمارية والأسقف" : "Architectural Solutions"}
        </span>
      </span>
    </Link>
  );
}
