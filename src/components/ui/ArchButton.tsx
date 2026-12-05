import Link from "next/link";
import { ReactNode } from "react";

type ButtonVariant = "gold" | "obsidian" | "outline-light" | "outline-dark";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
  disabled?: boolean;
  ariaLabel?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  gold: "bg-[#B99A67] text-[#17191C] border border-[#B99A67] hover:bg-[#C8AD7E] hover:border-[#C8AD7E]",
  obsidian:
    "bg-[#17191C] text-white border border-[#17191C] hover:bg-[#25272A] hover:border-[#B99A67]",
  "outline-light":
    "bg-transparent text-white border border-white/35 hover:border-[#B99A67] hover:text-[#B99A67]",
  "outline-dark":
    "bg-transparent text-[#17191C] border border-[#17191C]/30 hover:border-[#B99A67] hover:text-[#17191C] hover:bg-[#B99A67]/10",
};

export function ArchButton({
  href,
  onClick,
  type = "button",
  variant = "gold",
  className = "",
  children,
  disabled = false,
  ariaLabel,
}: ButtonProps) {
  const base = `inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={base} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={base}
    >
      {children}
    </button>
  );
}
