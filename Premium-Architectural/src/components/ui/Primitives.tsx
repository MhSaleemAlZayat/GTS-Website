import Link from "next/link";
import { ReactNode } from "react";
import { Locale } from "@/lib/i18n";

type BtnVariant = "charcoal" | "gold" | "outline-dark" | "outline-light";

const styles: Record<BtnVariant, string> = {
  charcoal:
    "bg-[#25272A] text-white border border-[#25272A] hover:bg-[#34373B] hover:border-[#34373B]",
  gold: "bg-[#B99A67] text-white border border-[#B99A67] hover:bg-[#A68755] hover:border-[#A68755]",
  "outline-dark":
    "bg-white text-[#25272A] border border-[#25272A]/25 hover:border-[#B99A67] hover:text-[#25272A]",
  "outline-light":
    "bg-transparent text-white border border-white/35 hover:border-[#B99A67] hover:text-[#B99A67]",
};

export function PaButton({
  href,
  onClick,
  type = "button",
  variant = "charcoal",
  className = "",
  children,
}: {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: BtnVariant;
  className?: string;
  children: ReactNode;
}) {
  const cls = `inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer ${styles[variant]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function SampleTag({ locale }: { locale: Locale }) {
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] bg-[#D8CBB8]/45 text-[#25272A] border border-[#B99A67]/40">
      {locale === "ar" ? "محتوى نموذجي قابل للاستبدال" : "Replaceable Sample Content"}
    </span>
  );
}

export function PillarIcon({
  name,
  className = "w-6 h-6",
}: {
  name: "quality" | "expertise" | "consultation" | "execution";
  className?: string;
}) {
  switch (name) {
    case "quality":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 3L24 8.5V19.5L14 25L4 19.5V8.5L14 3Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 14L13 17L18.5 11.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "expertise":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="20" height="20" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 11H24M11 11V24" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "consultation":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 9V14L17.5 16" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "execution":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M4 22L14 5L24 22H4Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 22L14 15L18 22" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}
