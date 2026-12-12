import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  variant?: "flagship" | "standard" | "ongoing-compact";
}

function getStatusBadgeVariant(status: Project["status"]) {
  switch (status) {
    case "completed":
      return "success";
    case "team":
      return "team";
    case "ongoing":
      return "ongoing";
  }
}

export function ProjectCard({ project, variant = "standard" }: ProjectCardProps) {
  const isFlagship = variant === "flagship";
  const isCompactOngoing = variant === "ongoing-compact";

  if (isCompactOngoing) {
    return (
      <article className="group rounded-[14px] border border-white/[0.07] bg-[#111827]/70 p-5 transition-all duration-200 hover:border-violet-500/30 hover:bg-[#151D2E]/80 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="ongoing">{project.statusLabel}</Badge>
              {project.category.map((cat) => (
                <Badge key={cat} variant="default" className="text-[11px]">
                  {cat}
                </Badge>
              ))}
            </div>

            <h3 className="text-lg font-semibold text-[#F8FAFC]">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors hover:text-[#60A5FA]"
              >
                {project.name}
              </Link>
            </h3>

            <p className="text-sm leading-relaxed text-[#94A3B8]">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.06] bg-[#0A0F1E]/70 px-2 py-0.5 font-mono text-[11px] text-[#94A3B8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <span className="inline-flex min-h-[40px] items-center rounded-[10px] border border-white/[0.06] bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-[#64748B]">
              Repository Coming Soon
            </span>
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/30 hover:text-[#60A5FA]"
            >
              Case Study
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#111827] transition-all duration-200",
        "hover:-translate-y-0.5 hover:border-[#3B82F6]/30 hover:shadow-[0_0_0_1px_rgba(59,130,246,0.25),0_8px_24px_rgba(0,0,0,0.45)]",
        isFlagship &&
          "bg-[linear-gradient(135deg,rgba(59,130,246,0.06)_0%,#111827_55%)]"
      )}
    >
      {/* Architectural Schematic Preview Header (explicitly not a fake screenshot) */}
      <div
        className={cn(
          "relative flex flex-col justify-between overflow-hidden border-b border-white/[0.06] bg-gradient-to-br from-[#0D1428] via-[#111827] to-[#0A0F1E] p-5",
          isFlagship ? "min-h-[170px] sm:min-h-[190px]" : "min-h-[140px]"
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-20 blur-2xl"
          style={{ backgroundColor: project.accentColor }}
        />

        <div className="relative flex items-center justify-between gap-2">
          <Badge variant={getStatusBadgeVariant(project.status)}>
            {project.statusLabel}
          </Badge>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#64748B]">
            <Layers className="h-3 w-3 text-[#60A5FA]" aria-hidden="true" />
            {isFlagship ? "Flagship Architecture" : "Architecture Preview"}
          </span>
        </div>

        <div className="relative mt-5">
          <p className="font-mono text-xs text-[#60A5FA]">
            {project.previewSubtitle}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.category.map((cat) => (
              <span
                key={cat}
                className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[11px] font-medium text-[#94A3B8]"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3
          className={cn(
            "font-semibold tracking-tight text-[#F8FAFC]",
            isFlagship ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
          )}
        >
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-[#60A5FA]"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
          {project.shortDescription}
        </p>

        {/* Key Highlights */}
        <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[#94A3B8]">
          {project.highlights.slice(0, isFlagship ? 3 : 2).map((highlight) => (
            <li key={highlight} className="flex items-start gap-2">
              <span
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="mb-6 mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, isFlagship ? 7 : 5).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.07] bg-[#0A0F1E] px-2 py-0.5 font-mono text-[11px] text-[#94A3B8]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Row */}
        <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-white/[0.06] pt-4">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] bg-[#3B82F6] px-3.5 py-2 text-xs font-medium text-[#0A0F1E] transition-colors hover:bg-[#60A5FA]"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-white/20 hover:bg-white/[0.06]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}

          <Link
            href={`/projects/${project.slug}`}
            className="ml-auto inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
          >
            Case Study
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
