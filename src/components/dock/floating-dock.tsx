// Portions adapted from https://github.com/magicuidesign/portfolio
// Copyright (c) Magic UI — Licensed under MIT

"use client";

import {
    GitHubIcon,
    LinkedInIcon,
} from "@/components/icons/brand-icons";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Separator } from "@/components/ui/separator";
import {
    Tooltip,
    TooltipArrow,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { DOCK_ITEMS } from "@/data/portfolio-data";
import { useActiveSection } from "@/lib/use-active-section";
import { cn } from "@/lib/utils";
import type { DockItem, DockItemIconName } from "@/types/portfolio";
import {
    Briefcase,
    FolderOpen,
    Home,
    Mail,
    Send,
    User,
} from "lucide-react";
import {
    motion,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
    type MotionValue,
} from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useRef } from "react";

const BASE_SIZE = 40;
const BASE_ICON_SIZE = 20;
const MAGNIFICATION = 68;
const DISTANCE = 120;
const ICON_SIZE_RATIO = 0.5;
const SPRING = { mass: 0.1, stiffness: 180, damping: 14 };

function renderDockIcon(iconName: DockItemIconName, className?: string) {
  switch (iconName) {
    case "Home":       return <Home className={className} aria-hidden="true" />;
    case "User":       return <User className={className} aria-hidden="true" />;
    case "FolderOpen": return <FolderOpen className={className} aria-hidden="true" />;
    case "Briefcase":  return <Briefcase className={className} aria-hidden="true" />;
    case "Mail":       return <Mail className={className} aria-hidden="true" />;
    case "Github":     return <GitHubIcon className={className} />;
    case "Linkedin":   return <LinkedInIcon className={className} />;
    case "Send":       return <Send className={className} aria-hidden="true" />;
  }
}

interface DesktopDockIconProps {
  item: DockItem;
  mouseX: MotionValue<number>;
  isActive: boolean;
  resolvedHref: string;
  reducedMotion: boolean;
}

function DesktopDockIcon({
  item,
  mouseX,
  isActive,
  resolvedHref,
  reducedMotion,
}: DesktopDockIconProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const distanceCalc = useTransform(mouseX, (val: number) => {
    if (reducedMotion) return Infinity;
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const containerSize = useSpring(
    useTransform(distanceCalc, [-DISTANCE, 0, DISTANCE], [BASE_SIZE, MAGNIFICATION, BASE_SIZE]),
    SPRING
  );
  const iconSize = useSpring(
    useTransform(distanceCalc, [-DISTANCE, 0, DISTANCE], [BASE_ICON_SIZE, MAGNIFICATION * ICON_SIZE_RATIO, BASE_ICON_SIZE]),
    SPRING
  );

  const isExternal = item.href.startsWith("http");
  const isMailto   = item.href.startsWith("mailto:");
  const isGmail    = item.id === "email";

  const ariaLabel = isGmail
    ? "Send me an email via Gmail — opens in new tab"
    : isExternal
      ? `${item.label}${item.subtitle ? ` (${item.subtitle})` : ""} — opens in new tab`
      : isMailto
        ? "Send me an email"
        : item.subtitle
          ? `${item.label} — ${item.subtitle}`
          : item.label;

  // For mailto links we MUST use a plain <a> — not Next.js Link, not router.push
  // Using motion.a directly ensures the href triggers the mail client correctly
  return (
    <Tooltip delayDuration={reducedMotion ? 0 : 180}>
      <TooltipTrigger asChild>
        <motion.a
          ref={ref}
          href={resolvedHref}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          aria-label={ariaLabel}
          aria-current={isActive ? "page" : undefined}
          // No onClick intercept — let the browser handle mailto: and hash navigation natively
          style={
            reducedMotion
              ? { width: BASE_SIZE, height: BASE_SIZE }
              : { width: containerSize, height: containerSize }
          }
          className={cn(
            "relative flex items-center justify-center rounded-full border transition-colors duration-150",
            isActive
              ? "border-[var(--color-accent-border)] bg-[var(--color-accent-glow)] text-[var(--color-text-primary)]"
              : "border-transparent text-[var(--color-text-muted)] hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]"
          )}
        >
          <motion.span
            style={
              reducedMotion
                ? { width: BASE_ICON_SIZE, height: BASE_ICON_SIZE }
                : { width: iconSize, height: iconSize }
            }
            className="flex items-center justify-center"
          >
            {renderDockIcon(item.icon, "h-full w-full")}
          </motion.span>

          {isActive && (
            <motion.span
              layoutId={reducedMotion ? undefined : "dock-active-indicator"}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 300, damping: 25 }
              }
              className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
              style={{ backgroundColor: "var(--color-accent)" }}
              aria-hidden="true"
            />
          )}
        </motion.a>
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={10}>
        <p className="font-medium" style={{ color: "var(--color-text-primary)" }}>
          {item.label}
        </p>
        {item.subtitle && (
          <p className="mt-0.5 text-[11px]" style={{ color: "var(--color-text-muted)" }}>
            {item.subtitle}
          </p>
        )}
        <TooltipArrow />
      </TooltipContent>
    </Tooltip>
  );
}

export function FloatingDock() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isProjectsRoute = pathname.startsWith("/projects");
  const prefersReducedMotion = Boolean(useReducedMotion());
  const mouseX = useMotionValue(Infinity);

  const navSectionIds = useMemo(
    () => DOCK_ITEMS.filter((i) => i.type === "nav").map((i) => i.id),
    []
  );
  const detectedSection = useActiveSection(navSectionIds, "hero");
  const activeSection = isHomePage
    ? detectedSection
    : isProjectsRoute
      ? "projects"
      : "";

  const navItems    = DOCK_ITEMS.filter((i) => i.type === "nav");
  const socialItems = DOCK_ITEMS.filter((i) => i.type === "social");

  const resolveHref = (item: DockItem) => {
    if (item.type === "nav" && !isHomePage) return `/${item.href}`;
    return item.href;
  };

  return (
    <TooltipProvider>
      {/* ── Desktop & Tablet Floating Dock ── */}
      <nav
        aria-label="Site navigation and social links"
        onMouseMove={(e) => { if (!prefersReducedMotion) mouseX.set(e.clientX); }}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="fixed bottom-4 left-1/2 z-50 hidden -translate-x-1/2 items-end gap-1 rounded-[28px] px-3 py-2 backdrop-blur-2xl md:flex"
        style={{
          height: 56,
          backgroundColor: "var(--glass-bg)",
          border: "1px solid var(--glass-border)",
          boxShadow: "var(--shadow-dock)",
        }}
      >
        <div className="flex items-end gap-1">
          {navItems.map((item) => (
            <DesktopDockIcon
              key={item.id}
              item={item}
              mouseX={mouseX}
              isActive={activeSection === item.id}
              resolvedHref={resolveHref(item)}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        <Separator orientation="vertical" className="mx-1.5 self-center" style={{ backgroundColor: "var(--color-border)", height: 24 }} />

        <div className="flex items-end gap-1">
          {socialItems.map((item) => (
            <DesktopDockIcon
              key={item.id}
              item={item}
              mouseX={mouseX}
              isActive={false}
              resolvedHref={resolveHref(item)}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        <Separator orientation="vertical" className="mx-1.5 self-center" style={{ backgroundColor: "var(--color-border)", height: 24 }} />

        {/* Theme toggle in dock */}
        <div className="flex items-center justify-center" style={{ width: BASE_SIZE, height: BASE_SIZE }}>
          <ThemeToggle size="sm" />
        </div>
      </nav>

      {/* ── Mobile Bottom Bar ── */}
      <nav
        aria-label="Mobile site navigation and social links"
        className="fixed bottom-0 left-0 right-0 z-50 backdrop-blur-md md:hidden"
        style={{
          borderTop: "1px solid var(--color-border)",
          backgroundColor: "var(--glass-bg)",
          paddingBottom: "max(6px, env(safe-area-inset-bottom))",
        }}
      >
        <div className="no-scrollbar mx-auto flex max-w-md items-center justify-start gap-1 overflow-x-auto px-2 pt-1.5 sm:justify-center">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            const href   = resolveHref(item);
            return (
              <Link
                key={item.id}
                href={href}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl transition-colors",
                )}
                style={
                  active
                    ? { backgroundColor: "var(--color-accent-glow)", color: "var(--color-text-primary)" }
                    : { color: "var(--color-text-muted)" }
                }
              >
                {renderDockIcon(item.icon, "h-[18px] w-[18px]")}
                {active && (
                  <span
                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                    style={{ backgroundColor: "var(--color-accent)" }}
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}

          <Separator orientation="vertical" className="mx-1 h-5 shrink-0" style={{ backgroundColor: "var(--color-border)" }} />

          {socialItems.map((item) => {
            const isExternal = item.href.startsWith("http");
            const isMailto   = item.href.startsWith("mailto:");
            return (
              <a
                key={item.id}
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={
                  item.id === "email"
                    ? "Send me an email via Gmail — opens in new tab"
                    : isMailto
                      ? "Send me an email"
                      : isExternal
                        ? `${item.label} — opens in new tab`
                        : item.label
                }
                className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl transition-colors"
                style={{ color: "var(--color-text-muted)" }}
              >
                {renderDockIcon(item.icon, "h-[18px] w-[18px]")}
              </a>
            );
          })}

          <Separator orientation="vertical" className="mx-1 h-5 shrink-0" style={{ backgroundColor: "var(--color-border)" }} />
          <div className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center">
            <ThemeToggle size="sm" />
          </div>
        </div>
      </nav>
    </TooltipProvider>
  );
}
