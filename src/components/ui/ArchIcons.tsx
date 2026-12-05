import { Locale } from "@/lib/i18n";

/**
 * Refined thin-stroke architectural SVG line icons for Why Choose GTS
 */
export function ArchIcon({
  name,
  className = "w-7 h-7",
}: {
  name: "quality" | "expertise" | "consultation" | "execution";
  className?: string;
}) {
  switch (name) {
    case "quality":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 3L28 9.5V22.5L16 29L4 22.5V9.5L16 3Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path d="M16 16L28 9.5M16 16L4 9.5M16 16V29" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case "expertise":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" stroke="currentColor" strokeWidth="1.25" />
          <path d="M4 12H28M12 12V28M20 12V20H28" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case "consultation":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.25" />
          <path d="M16 5V27M5 16H27" stroke="currentColor" strokeWidth="1.25" strokeDasharray="2 2" />
          <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case "execution":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 25L16 6L27 25H5Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M11 25L16 16L21 25" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
  }
}

export function SampleNotice({
  locale,
  dark = false,
}: {
  locale: Locale;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] tracking-[0.14em] uppercase border ${
        dark
          ? "border-[#B99A67]/40 text-[#B99A67] bg-[#B99A67]/5"
          : "border-[#77736D]/30 text-[#77736D] bg-[#D8CBB8]/25"
      }`}
    >
      {locale === "ar" ? "نموذج عرض قابل للاستبدال" : "Sample Showcase Data"}
    </span>
  );
}
