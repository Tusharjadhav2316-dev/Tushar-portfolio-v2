"use client";

import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { Tilt3DCard } from "@/components/ui/tilt-3d-card";
import { SKILL_GROUPS } from "@/data/portfolio-data";
import {
  Brain,
  Cloud,
  Code2,
  Database,
  Globe,
  Server,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

type DomainFilterId = "all" | "fullstack" | "ai-cv" | "data-cloud" | "workflow";

const DOMAIN_FILTERS: { id: DomainFilterId; label: string; groupIds?: string[] }[] = [
  { id: "all", label: "All Domains" },
  { id: "fullstack", label: "Languages & Full-Stack", groupIds: ["languages", "frontend", "backend"] },
  { id: "ai-cv", label: "AI, GenAI & Vision", groupIds: ["ai-genai"] },
  { id: "data-cloud", label: "Data & Cloud", groupIds: ["databases", "cloud-deployment"] },
  { id: "workflow", label: "Tools & Collaboration", groupIds: ["tools", "ai-workflow-productivity"] },
];

const GROUP_ICONS: Record<string, LucideIcon> = {
  languages: Code2,
  frontend: Globe,
  backend: Server,
  databases: Database,
  "ai-genai": Brain,
  "cloud-deployment": Cloud,
  tools: Wrench,
  "ai-workflow-productivity": Sparkles,
};

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<DomainFilterId>("all");

  const activeConfig = DOMAIN_FILTERS.find((f) => f.id === activeFilter);
  const visibleGroups =
    activeFilter === "all" || !activeConfig?.groupIds
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => activeConfig.groupIds?.includes(g.id));

  const coreGroups = visibleGroups.filter((g) => g.id !== "ai-workflow-productivity");
  const workflowGroup = visibleGroups.find((g) => g.id === "ai-workflow-productivity");

  return (
    <section id="skills" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p
                className="font-mono text-xs uppercase tracking-[0.16em]"
                style={{ color: "var(--color-accent)" }}
              >
                Technical Skills
              </p>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ color: "var(--color-text-primary)" }}
              >
                Technologies &amp; Practices
              </h2>
              <p
                className="mt-3 text-base leading-[1.7] sm:text-[17px]"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Organized as an engineering ecosystem grounded in shipped repositories and
                structured cloud programs—no arbitrary proficiency percentages.
              </p>
            </div>

            {/* Interactive domain filter */}
            <div
              role="group"
              aria-label="Filter skills by engineering domain"
              className="flex flex-wrap gap-2"
            >
              {DOMAIN_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={cn(
                      "min-h-[38px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150",
                      isActive && "skills-filter-active",
                    )}
                    style={
                      isActive
                        ? {
                            backgroundColor: "var(--color-accent)",
                            color: "var(--color-text-inverse)",
                            border: "1px solid transparent",
                            boxShadow: "var(--shadow-btn-primary)",
                          }
                        : {
                            backgroundColor: "var(--color-bg-card)",
                            color: "var(--color-text-secondary)",
                            border: "1px solid var(--color-border)",
                          }
                    }
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </BlurFade>

        {/* Connected Engineering Ecosystem Matrix */}
        {coreGroups.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {coreGroups.map((group, gi) => {
              const Icon = GROUP_ICONS[group.id] ?? Code2;
              const isWide = group.id === "ai-genai";

              return (
                <BlurFade
                  key={group.id}
                  inView={activeFilter === "all"}
                  duration={activeFilter === "all" ? 0.35 : 0.16}
                  delay={activeFilter === "all" ? BLUR_FADE_DELAY * (1 + gi * 0.35) : 0}
                  className={isWide && coreGroups.length > 2 ? "md:col-span-2" : "col-span-1"}
                >
                  <Tilt3DCard maxTilt={3} className="h-full rounded-2xl">
                    <div
                      className="card-surface card-subtle-hover flex h-full flex-col justify-between rounded-2xl p-6"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="icon-tile-3d flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                              <Icon
                                className="h-5 w-5"
                                aria-hidden="true"
                                style={{ color: "var(--color-accent)" }}
                              />
                            </div>
                          <div>
                            <h3
                              className="text-base font-semibold sm:text-lg"
                              style={{ color: "var(--color-text-primary)" }}
                            >
                              {group.category}
                            </h3>
                            <p
                              className="text-xs"
                              style={{ color: "var(--color-text-muted)" }}
                            >
                              {group.evidenceLabel}
                            </p>
                          </div>
                        </div>
                        <span
                          className="font-mono text-xs font-medium"
                          style={{ color: "var(--color-accent)" }}
                        >
                          {String(group.skills.length).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Icon-led editorial flow instead of repeated rectangular boxes */}
                      <ul
                        className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5 pt-4"
                        style={{ borderTop: "1px solid var(--color-border)" }}
                      >
                        {group.skills.map((skill) => {
                          const isTraining = skill.includes("(Training)");
                          return (
                            <li
                              key={skill}
                              className="inline-flex items-center gap-2 text-sm font-medium"
                              style={{ color: "var(--color-text-primary)" }}
                            >
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full"
                                aria-hidden="true"
                                style={{
                                  backgroundColor: isTraining
                                    ? "var(--color-text-muted)"
                                    : "var(--color-accent)",
                                }}
                              />
                              <span
                                style={{
                                  color: isTraining
                                    ? "var(--color-text-secondary)"
                                    : "var(--color-text-primary)",
                                }}
                              >
                                {skill}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                  </Tilt3DCard>
                </BlurFade>
              );
            })}
          </div>
        )}

        {/* Dedicated AI Coding, Design & Productivity Tools Ecosystem Strip */}
        {workflowGroup && (
          <BlurFade
            inView={activeFilter === "all"}
            duration={activeFilter === "all" ? 0.35 : 0.16}
            delay={activeFilter === "all" ? BLUR_FADE_DELAY * 2.5 : 0}
          >
            <Tilt3DCard maxTilt={2.5} className="mt-5 rounded-2xl">
              <div className="card-surface rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="icon-tile-3d flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                      <Sparkles
                        className="h-5 w-5"
                        aria-hidden="true"
                        style={{ color: "var(--color-accent)" }}
                      />
                    </div>
                  <div>
                    <h3
                      className="text-base font-semibold sm:text-lg"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {workflowGroup.category}
                    </h3>
                    <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                      {workflowGroup.evidenceLabel}
                    </p>
                  </div>
                </div>
              </div>

              {workflowGroup.subgroups && (
                <div
                  className="mt-5 grid grid-cols-1 gap-6 pt-5 md:grid-cols-2"
                  style={{ borderTop: "1px solid var(--color-border)" }}
                >
                  {workflowGroup.subgroups.map((sub) => (
                    <div key={sub.label}>
                      <p
                        className="mb-3 font-mono text-xs font-medium uppercase tracking-wider"
                        style={{ color: "var(--color-accent)" }}
                      >
                        {sub.label}
                      </p>
                      <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
                        {sub.items.map((item) => (
                          <li
                            key={item}
                            className="inline-flex items-center gap-2 text-sm font-medium"
                            style={{ color: "var(--color-text-primary)" }}
                          >
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full"
                              aria-hidden="true"
                              style={{ backgroundColor: "var(--color-accent)" }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              </div>
            </Tilt3DCard>
          </BlurFade>
        )}
      </PageContainer>
    </section>
  );
}
