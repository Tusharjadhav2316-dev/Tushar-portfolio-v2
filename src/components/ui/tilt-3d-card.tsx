"use client";

import { cn } from "@/lib/utils";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import React, { useEffect, useId, useRef } from "react";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

export function Tilt3DCard({
  children,
  className,
  maxTilt = 4,
  glare = true,
}: Tilt3DCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const instanceId = useId();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isInView = useInView(containerRef, { amount: 0.12 });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glareOpacity = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 20, mass: 0.35 };
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-maxTilt * 1.15, maxTilt * 1.15]),
    springConfig,
  );
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [maxTilt * 1.15, -maxTilt * 1.15]),
    springConfig,
  );
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 140, damping: 22 });

  const glareX = useSpring(useTransform(pointerX, [-0.5, 0.5], [14, 86]), springConfig);
  const glareY = useSpring(useTransform(pointerY, [-0.5, 0.5], [14, 86]), springConfig);
  const glareBackground = useMotionTemplate`radial-gradient(440px circle at ${glareX}% ${glareY}%, var(--color-accent-glow), transparent 58%)`;

  useEffect(() => {
    if (prefersReducedMotion || !isInView) {
      glareOpacity.set(0);
      if (prefersReducedMotion) {
        pointerX.set(0);
        pointerY.set(0);
      }
      return;
    }

    let hash = 0;
    for (let i = 0; i < instanceId.length; i += 1) {
      hash = (hash * 31 + instanceId.charCodeAt(i)) | 0;
    }
    const phase = (Math.abs(hash) % 628) / 100;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (!isHoveredRef.current) {
        const t = (now - start) / 1000;
        pointerX.set(Math.sin(t * 0.95 + phase) * 0.42);
        pointerY.set(Math.cos(t * 0.7 + phase * 1.25) * 0.35);
        glareOpacity.set(0.45);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion, instanceId, pointerX, pointerY, glareOpacity]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !containerRef.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;

    isHoveredRef.current = true;
    const rect = containerRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
    glareOpacity.set(0.95);
  }

  function handleMouseLeave() {
    isHoveredRef.current = false;
    glareOpacity.set(isInView && !prefersReducedMotion ? 0.45 : 0);
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("relative", className)}
      style={{ perspective: 1100 }}
    >
      <motion.div
        className="relative h-full w-full rounded-[inherit]"
        style={
          prefersReducedMotion
            ? { transformStyle: "preserve-3d" }
            : { rotateX, rotateY, z: isInView ? 4 : 0, transformStyle: "preserve-3d" }
        }
      >
        {children}

        {glare && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{
              opacity: smoothGlareOpacity,
              background: glareBackground,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
