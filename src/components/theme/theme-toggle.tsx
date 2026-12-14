"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  size?: "sm" | "md";
}

export function ThemeToggle({ className, size = "md" }: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  const label = !mounted
    ? "Toggle color theme"
    : isDark
      ? "Switch to light mode"
      : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        "relative inline-flex items-center justify-center rounded-full border transition-all duration-200",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        "focus-visible:outline-[var(--color-accent)]",
        "hover:-translate-y-0.5 active:translate-y-0 cursor-pointer",
        "border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-secondary)]",
        "hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
        "hover:shadow-[0_0_12px_var(--color-accent-glow)]",
        size === "md" ? "h-10 w-10" : "h-9 w-9 sm:h-8 sm:w-8",
        className
      )}
    >
      {isDark ? (
        <Sun
          className={cn(size === "md" ? "h-4 w-4" : "h-3.5 w-3.5")}
          aria-hidden="true"
        />
      ) : (
        <Moon
          className={cn(size === "md" ? "h-4 w-4" : "h-3.5 w-3.5")}
          aria-hidden="true"
        />
      )}
    </button>
  );
}
