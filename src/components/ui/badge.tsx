import { cn } from "@/lib/utils";
import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "success" | "ongoing" | "team";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, React.CSSProperties> = {
    default: {
      border: "1px solid var(--color-border)",
      backgroundColor: "var(--color-bg-card)",
      color: "var(--color-text-secondary)",
    },
    accent: {
      border: "1px solid var(--color-accent-border)",
      backgroundColor: "var(--color-accent-glow)",
      color: "var(--color-accent)",
    },
    success: {
      border: "1px solid var(--color-status-success-border)",
      backgroundColor: "var(--color-status-success-bg)",
      color: "var(--color-status-success)",
    },
    ongoing: {
      border: "1px solid var(--color-status-ongoing-border)",
      backgroundColor: "var(--color-status-ongoing-bg)",
      color: "var(--color-status-ongoing)",
    },
    team: {
      border: "1px solid var(--color-status-warning-border)",
      backgroundColor: "var(--color-status-warning-bg)",
      color: "var(--color-status-warning)",
    },
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium tracking-wide",
        className
      )}
      style={styles[variant]}
    >
      {children}
    </span>
  );
}
