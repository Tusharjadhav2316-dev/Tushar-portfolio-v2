"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import React, { useEffect, useRef } from "react";

interface HeroPortrait3DProps {
  name: string;
  initials: string;
  hasPortrait: boolean;
  portraitUrl?: string;
}

export function HeroPortrait3D({
  name,
  initials,
  hasPortrait,
  portraitUrl,
}: HeroPortrait3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isInView = useInView(stageRef, { amount: 0.15 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 18, mass: 0.3 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7.5, 7.5]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7.5, -7.5]), springConfig);
  const chipShiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const chipShiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), springConfig);
  const orbParallaxX = useSpring(useTransform(mouseX, [-0.5, 0.5], [14, -14]), springConfig);
  const orbParallaxY = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (!isHoveredRef.current) {
        const t = (now - start) / 1000;
        mouseX.set(Math.sin(t * 0.9) * 0.34);
        mouseY.set(Math.cos(t * 0.65) * 0.28);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion, mouseX, mouseY]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !stageRef.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
    isHoveredRef.current = true;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    isHoveredRef.current = false;
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex shrink-0 items-center justify-center p-4 sm:p-6"
      style={{ perspective: 1100 }}
    >
      {/* Controlled 3D ambient sphere halo */}
      <div
        aria-hidden="true"
        className="hero-portrait-aura pointer-events-none absolute inset-2 rounded-full blur-2xl opacity-80"
      />

      {/* Interactive 3D orbital stage */}
      <motion.div
        className="relative flex items-center justify-center"
        style={
          prefersReducedMotion
            ? { transformStyle: "preserve-3d" }
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
      >
        {/* 3D Tilted Orbital Rings (complete circular rings tilted in 3D space) */}
        <div aria-hidden="true" className="portrait-orbit-ring" />
        <div aria-hidden="true" className="portrait-orbit-ring-secondary" />
        <div aria-hidden="true" className="light-only-3d portrait-orbit-ring-tertiary hidden md:block" />

        {/* Light-theme 3D Glossy Cobalt & Vivid Violet Glass Spheres + Prism */}
        <motion.div
          aria-hidden="true"
          className="light-only-3d pointer-events-none absolute -left-8 top-4 z-10 hidden sm:block"
          style={
            prefersReducedMotion
              ? { z: -12 }
              : { x: orbParallaxX, y: orbParallaxY, z: -12 }
          }
        >
          <div className="animate-float-sphere-a sphere-cobalt-3d h-14 w-14 lg:h-16 lg:w-16" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          className="light-only-3d pointer-events-none absolute -right-6 bottom-10 z-20 hidden sm:block"
          style={
            prefersReducedMotion
              ? { z: 36 }
              : { x: chipShiftX, y: chipShiftY, z: 36 }
          }
        >
          <div className="animate-float-sphere-b sphere-violet-3d h-10 w-10 lg:h-11 lg:w-11" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          className="light-only-3d pointer-events-none absolute -right-9 top-24 z-0 hidden md:block"
          style={
            prefersReducedMotion
              ? { z: -16 }
              : { x: orbParallaxX, y: orbParallaxY, z: -16 }
          }
        >
          <div className="animate-float-prism prism-glass-3d h-11 w-11 rotate-12" />
        </motion.div>

        {/* Subtle 3D orbital satellite sphere */}
        <div
          aria-hidden="true"
          className="animate-float-slow portrait-orbit-dot-primary pointer-events-none absolute -right-2 top-8 z-20 hidden h-3.5 w-3.5 rounded-full sm:block"
          style={{
            transform: "translateZ(36px)",
          }}
        />
        <div
          aria-hidden="true"
          className="animate-float-slow-delayed portrait-orbit-dot-secondary pointer-events-none absolute bottom-10 -left-2 z-20 hidden h-2.5 w-2.5 rounded-full sm:block"
          style={{
            transform: "translateZ(28px)",
          }}
        />

        {/* Circular 3D Multi-layer Portrait Bezel */}
        {hasPortrait && portraitUrl ? (
          <div className="portrait-3d-shell" style={{ transform: "translateZ(12px)" }}>
            <div className="portrait-3d-inner h-[210px] w-[210px] sm:h-[250px] sm:w-[250px] lg:h-[300px] lg:w-[300px] xl:h-[340px] xl:w-[340px]">
              <Image
                src={portraitUrl}
                alt={`${name} — Full-Stack & AI Engineer`}
                width={340}
                height={340}
                sizes="(max-width: 640px) 210px, (max-width: 1024px) 250px, (max-width: 1280px) 300px, 340px"
                priority
                className="h-full w-full object-cover object-top"
              />
              {/* Soft specular glass highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 28% 18%, rgba(255,255,255,0.22) 0%, transparent 48%)",
                }}
              />
            </div>
          </div>
        ) : (
          <div
            role="img"
            aria-label={`${name} initials placeholder`}
            className="portrait-3d-shell"
            style={{ transform: "translateZ(12px)" }}
          >
            <div
              className="portrait-3d-inner flex h-[210px] w-[210px] flex-col items-center justify-center sm:h-[250px] sm:w-[250px] lg:h-[300px] lg:w-[300px] xl:h-[340px] xl:w-[340px]"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-bg-card), var(--color-bg-secondary))",
              }}
            >
              <span
                className="font-mono text-5xl font-bold tracking-tight sm:text-6xl"
                style={{ color: "var(--color-accent)" }}
              >
                {initials}
              </span>
            </div>
          </div>
        )}

        {/* Floating 3D Parallax Glass Chips (desktop/tablet) */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-6 z-30 hidden sm:block"
          style={
            prefersReducedMotion
              ? { z: 48 }
              : { x: chipShiftX, y: chipShiftY, z: 48 }
          }
        >
          <div className="animate-float-slow glass-chip-3d flex items-center gap-2 rounded-full px-3.5 py-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--color-status-success)" }}
            />
            <span
              className="font-mono text-[11px] font-semibold tracking-tight whitespace-nowrap"
              style={{ color: "var(--color-text-primary)" }}
            >
              Full-Stack &amp; AI
            </span>
          </div>
        </motion.div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-6 bottom-6 z-30 hidden sm:block"
          style={
            prefersReducedMotion
              ? { z: 54 }
              : { x: chipShiftX, y: chipShiftY, z: 54 }
          }
        >
          <div className="animate-float-slow-delayed glass-chip-3d flex items-center gap-2 rounded-full px-3.5 py-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--color-accent)" }}
            />
            <span
              className="font-mono text-[11px] font-semibold tracking-tight whitespace-nowrap"
              style={{ color: "var(--color-text-primary)" }}
            >
              Next.js · FastAPI
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
