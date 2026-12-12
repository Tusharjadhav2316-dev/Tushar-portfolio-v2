// Portions adapted from https://github.com/magicuidesign/portfolio
// Copyright (c) Magic UI — Licensed under MIT

"use client";

import React, { useMemo, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  Briefcase,
  FolderOpen,
  Home,
  Mail,
  Send,
  User,
} from "lucide-react";
import { DOCK_ITEMS } from "@/data/portfolio-data";
import type { DockItem, DockItemIconName } from "@/types/portfolio";
import { useActiveSection } from "@/lib/use-active-section";
import {
  CodeChefIcon,
  GitHubIcon,
  HackerRankIcon,
  LinkedInIcon,
} from "@/components/icons/brand-icons";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const BASE_SIZE = 40;
const BASE_ICON_SIZE = 20;
const MAGNIFICATION = 68;
const DISTANCE = 120;
const ICON_SIZE_RATIO = 0.5;
const SPRING = { mass: 0.1, stiffness: 180, damping: 14 };

function renderDockIcon(iconName: DockItemIconName, className?: string) {
  switch (iconName) {
    case "Home":
      return <Home className={className} aria-hidden="true" />;
    case "User":
      return <User className={className} aria-hidden="true" />;
    case "FolderOpen":
      return <FolderOpen className={className} aria-hidden="true" />;
    case "Briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    case "Mail":
      return <Mail className={className} aria-hidden="true" />;
    case "Github":
      return <GitHubIcon className={className} />;
    case "Linkedin":
      return <LinkedInIcon className={className} />;
    case "CodeChef":
      return <CodeChefIcon className={className} />;
    case "HackerRank":
      return <HackerRankIcon className={className} />;
    case "Send":
      return <Send className={className} aria-hidden="true" />;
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
  const router = useRouter();

  const distanceCalc = useTransform(mouseX, (val: number) => {
    if (reducedMotion) return Infinity;
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const containerSize = useSpring(
    useTransform(
      distanceCalc,
      [-DISTANCE, 0, DISTANCE],
      [BASE_SIZE, MAGNIFICATION, BASE_SIZE]
    ),
    SPRING
  );

  const iconSize = useSpring(
    useTransform(
      distanceCalc,
      [-DISTANCE, 0, DISTANCE],
      [BASE_ICON_SIZE, MAGNIFICATION * ICON_SIZE_RATIO, BASE_ICON_SIZE]
    ),
    SPRING
  );

  const isExternal = item.href.startsWith("http");
  const isMailto = item.href.startsWith("mailto:");
  const ariaLabel = isExternal
    ? `${item.label}${item.subtitle ? ` (${item.subtitle})` : ""} — opens in new tab`
    : item.subtitle
      ? `${item.label} — ${item.subtitle}`
      : item.label;

  return (
    <Tooltip delayDuration={reducedMotion ? 0 : 200}>
      <TooltipTrigger asChild>
        <motion.a
          ref={ref}
          href={resolvedHref}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          aria-label={ariaLabel}
          aria-current={isActive ? "page" : undefined}
          onClick={(e) => {
            if (!isExternal && !isMailto && resolvedHref.startsWith("/")) {
              e.preventDefault();
              router.push(resolvedHref);
            }
          }}
          style={
            reducedMotion
              ? { width: BASE_SIZE, height: BASE_SIZE }
              : { width: containerSize, height: containerSize }
          }
          className={cn(
            "relative flex items-center justify-center rounded-full border transition-colors duration-150",
            isActive
              ? "border-[#3B82F6]/40 bg-[#3B82F6]/15 text-[#F8FAFC]"
              : "border-transparent text-[#94A3B8] hover:border-white/15 hover:bg-white/[0.08] hover:text-[#F8FAFC]"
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
              className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#3B82F6]"
              aria-hidden="true"
            />
          )}
        </motion.a>
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={10}>
        <p className="font-medium text-[#F8FAFC]">{item.label}</p>
        {item.subtitle && (
          <p className="mt-0.5 text-[11px] text-[#94A3B8]">{item.subtitle}</p>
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

  const navItems = DOCK_ITEMS.filter((i) => i.type === "nav");
  const socialItems = DOCK_ITEMS.filter((i) => i.type === "social");

  const resolveHref = (item: DockItem) => {
    if (item.type === "nav" && !isHomePage) {
      return `/${item.href}`;
    }
    return item.href;
  };

  return (
    <TooltipProvider>
      {/* Desktop & Tablet Floating macOS Dock */}
      <nav
        aria-label="Site navigation and social links"
        onMouseMove={(e) => {
          if (!prefersReducedMotion) mouseX.set(e.clientX);
        }}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="fixed bottom-4 left-1/2 z-50 hidden -translate-x-1/2 items-end gap-1 rounded-[28px] border border-white/10 bg-[#0A0F1E]/80 px-3 py-2 backdrop-blur-2xl md:flex"
        style={{
          height: 56,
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

        <Separator orientation="vertical" className="mx-1.5 self-center bg-white/10" />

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
      </nav>

      {/* Mobile Compact Touch Dock */}
      <nav
        aria-label="Mobile site navigation and social links"
        className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#0A0F1E]/95 px-2 pt-1.5 backdrop-blur-md md:hidden"
        style={{
          paddingBottom: "max(6px, env(safe-area-inset-bottom))",
        }}
      >
        <div className="no-scrollbar mx-auto flex max-w-md items-center justify-start gap-1 overflow-x-auto px-1 sm:justify-center">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            const href = resolveHref(item);
            return (
              <Link
                key={item.id}
                href={href}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl transition-colors",
                  active
                    ? "bg-[#3B82F6]/15 text-[#F8FAFC]"
                    : "text-[#94A3B8] active:bg-white/10 active:text-[#F8FAFC]"
                )}
              >
                {renderDockIcon(item.icon, "h-[18px] w-[18px]")}
                {active && (
                  <span
                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#3B82F6]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}

          <Separator orientation="vertical" className="mx-1 h-5 shrink-0 bg-white/10" />

          {socialItems.map((item) => {
            const isExternal = item.href.startsWith("http");
            return (
              <a
                key={item.id}
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={
                  isExternal
                    ? `${item.label} — opens in new tab`
                    : `${item.label} — ${item.subtitle ?? ""}`
                }
                className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl text-[#94A3B8] transition-colors active:bg-white/10 active:text-[#F8FAFC]"
              >
                {renderDockIcon(item.icon, "h-[18px] w-[18px]")}
              </a>
            );
          })}
        </div>
      </nav>
    </TooltipProvider>
  );
}
