import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "success" | "ongoing" | "team";
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default:
    "border-white/[0.08] bg-[#111827] text-[#94A3B8]",
  accent:
    "border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#60A5FA]",
  success:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  ongoing:
    "border-violet-500/30 bg-violet-500/10 text-violet-300",
  team:
    "border-amber-500/30 bg-amber-500/10 text-amber-300",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium tracking-wide",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
