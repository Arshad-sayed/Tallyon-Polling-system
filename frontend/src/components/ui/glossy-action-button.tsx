import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type GlossyActionButtonVariant = "primary" | "brand";
export type GlossyActionButtonSize = "sm" | "md" | "lg";

const TOP_SHEEN =
  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-1/2 before:bg-linear-to-b";

const VARIANT_CLASSES: Record<GlossyActionButtonVariant, string> = {
  primary: [
    TOP_SHEEN,
    "before:from-white/14 before:via-white/3 before:to-transparent",
    "bg-linear-to-b from-neutral-700 via-neutral-900 to-black text-white",
    "inset-ring inset-ring-white/12",
    "inset-shadow-2xs inset-shadow-white/30",
    "shadow-sm shadow-black/20",
    "hover:from-neutral-600 hover:via-neutral-800 hover:to-neutral-950 hover:shadow-md hover:shadow-black/25",
    "active:translate-y-px active:from-neutral-900 active:via-neutral-950 active:to-black active:shadow-none active:inset-shadow-black/60",
  ].join(" "),

  brand: [
    TOP_SHEEN,
    "before:from-white/18 before:via-white/4 before:to-transparent",
    "bg-linear-to-b from-blue-500 via-blue-600 to-blue-700 text-white",
    "inset-ring inset-ring-blue-300/25",
    "inset-shadow-2xs inset-shadow-blue-200/45",
    "shadow-sm shadow-blue-950/30",
    "hover:from-blue-400 hover:via-blue-500 hover:to-blue-600 hover:shadow-md hover:shadow-blue-950/35",
    "active:translate-y-px active:from-blue-600 active:via-blue-700 active:to-blue-800 active:shadow-none active:inset-shadow-black/50",
  ].join(" "),
};

const SIZE_CLASSES: Record<GlossyActionButtonSize, string> = {
  sm: "h-8.5 px-3 text-[12.5px] rounded-xl gap-1.5",
  md: "h-10.5 px-4.5 text-[13.5px] rounded-xl gap-2",
  lg: "h-12 px-5.5 text-sm rounded-2xl gap-2",
};

const ARROW_SIZE: Record<GlossyActionButtonSize, number> = {
  sm: 13,
  md: 15,
  lg: 16,
};

const BASE_CLASSES =
  "group relative overflow-hidden inline-flex items-center justify-center font-normal tracking-[-0.01em] whitespace-nowrap select-none cursor-pointer transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3982FE]/35 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 disabled:pointer-events-none disabled:opacity-50";

export function MorphingChevronArrow({
  size = 15,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0 overflow-visible", className)}
    >
      <path
        d="M2.5 8H12.25"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        className="opacity-0 transition-[stroke-dashoffset,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [stroke-dasharray:10] [stroke-dashoffset:10] group-hover:opacity-90 group-hover:[stroke-dashoffset:0]"
      />
      <path
        d="M6.25 3.75L10.5 8L6.25 12.25"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2.25px]"
      />
    </svg>
  );
}

export interface GlossyActionButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GlossyActionButtonVariant;
  size?: GlossyActionButtonSize;
  fullWidth?: boolean;
  withArrow?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function GlossyActionButton({
  variant = "primary",
  size = "md",
  fullWidth = false,
  withArrow = false,
  leftIcon,
  rightIcon,
  className,
  children,
  type = "button",
  ...props
}: GlossyActionButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
        {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && (
          <span className="inline-flex shrink-0">{rightIcon}</span>
        )}
        {withArrow && (
          <MorphingChevronArrow
            size={ARROW_SIZE[size]}
            className="text-white"
          />
        )}
      </span>
    </button>
  );
}
