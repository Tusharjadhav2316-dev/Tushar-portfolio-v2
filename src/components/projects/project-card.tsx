import { GitHubIcon } from "@/components/icons/brand-icons";
import { ProjectArtwork } from "@/components/projects/project-artwork";
import { Badge } from "@/components/ui/badge";
import { Tilt3DCard } from "@/components/ui/tilt-3d-card";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/portfolio";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface ProjectCardProps {
  project: Project;
  variant?: "flagship-horizontal" | "featured" | "standard";
}

function getStatusVariant(status: Project["status"]): "success" | "team" | "ongoing" {
  if (status === "completed") return "success";
  if (status === "team")      return "team";
  return "ongoing";
}

export function ProjectCard({ project, variant = "standard" }: ProjectCardProps) {
  const isHorizontal = variant === "flagship-horizontal";
  const isFeatured   = variant === "featured";

  /* ── Primary Flagship Horizontal Split Card (HireLens AI) ── */
  if (isHorizontal) {
    return (
      <Tilt3DCard maxTilt={2.5} className="rounded-[16px]">
        <article className="group card-surface card-surface-hover flex flex-col overflow-hidden rounded-[16px] lg:flex-row">
        {/* Artwork left pane */}
        <div
          className="relative aspect-[2/1] w-full shrink-0 overflow-hidden lg:aspect-auto lg:w-[48%] lg:min-h-[320px]"
          style={{
            backgroundColor: "#080E1E",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <ProjectArtwork slug={project.slug} className="h-full w-full object-cover" />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <Badge variant={getStatusVariant(project.status)} className="backdrop-blur-md">
              {project.statusLabel}
            </Badge>
            <Badge variant="accent" className="backdrop-blur-md">
              Flagship Project
            </Badge>
          </div>
        </div>

        {/* Details right pane */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap gap-1.5">
              {project.category.map((cat) => (
                <span
                  key={cat}
                  className="rounded px-2 py-0.5 text-xs font-medium"
                  style={{
                    border: "1px solid var(--color-border)",
                    backgroundColor: "var(--color-bg-secondary)",
                    color: "var(--color-text-secondary)",
                  }}
                >
                  {cat}
                </span>
              ))}
            </div>

            <h3
              className="mt-3 text-2xl font-bold tracking-tight sm:text-[1.75rem]"
              style={{ color: "var(--color-text-primary)" }}
            >
              <Link href={`/projects/${project.slug}`} className="transition-opacity hover:opacity-80">
                {project.name}
              </Link>
            </h3>

            <p
              className="mt-2.5 text-[15px] leading-[1.68] sm:text-base"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {project.shortDescription}
            </p>

            <ul className="mt-4 space-y-2 text-xs leading-relaxed sm:text-[13px]" style={{ color: "var(--color-text-secondary)" }}>
              {project.highlights.slice(0, 3).map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    aria-hidden="true"
                    style={{ backgroundColor: "var(--color-accent)" }}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <div className="mb-5 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 7).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md px-2.5 py-0.5 font-mono text-[11px]"
                  style={{
                    border: "1px solid var(--color-border)",
                    backgroundColor: "var(--color-bg-secondary)",
                    color: "var(--color-text-secondary)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div
              className="flex flex-wrap items-center gap-3 pt-4"
              style={{ borderTop: "1px solid var(--color-border)" }}
            >
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-token inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] px-4 py-2 text-xs font-medium sm:text-sm"
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-token inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] px-4 py-2 text-xs font-medium sm:text-sm"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>
              )}
              <Link
                href={`/projects/${project.slug}`}
                className="ml-auto inline-flex min-h-[42px] items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm"
                style={{ color: "var(--color-accent)" }}
              >
                Read Case Study
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
      </Tilt3DCard>
    );
  }

  /* ── Featured & Standard Cards ── */
  return (
    <Tilt3DCard maxTilt={4} className="h-full rounded-[14px]">
      <article className="group card-surface card-surface-hover flex h-full flex-col overflow-hidden rounded-[14px]">
      {/* Artwork header */}
      <div
        className={cn(
          "relative w-full overflow-hidden",
          isFeatured ? "aspect-[2/1] lg:aspect-auto lg:h-[240px]" : "aspect-[2/1]"
        )}
        style={{
          borderBottom: "1px solid var(--color-border)",
          backgroundColor: "#080E1E",
        }}
      >
        <ProjectArtwork slug={project.slug} className="h-full w-full" />

        <div className="absolute left-3 top-3">
          <Badge variant={getStatusVariant(project.status)} className="backdrop-blur-md">
            {project.statusLabel}
          </Badge>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap gap-1.5">
          {project.category.map((cat) => (
            <span
              key={cat}
              className="rounded px-2 py-0.5 text-[11px] font-medium"
              style={{
                border: "1px solid var(--color-border)",
                backgroundColor: "var(--color-bg-secondary)",
                color: "var(--color-text-secondary)",
              }}
            >
              {cat}
            </span>
          ))}
        </div>

        <h3
          className={cn(
            "mt-3 font-semibold tracking-tight",
            isFeatured ? "text-xl sm:text-[1.4rem]" : "text-lg sm:text-xl"
          )}
          style={{ color: "var(--color-text-primary)" }}
        >
          <Link href={`/projects/${project.slug}`} className="transition-opacity hover:opacity-80">
            {project.name}
          </Link>
        </h3>

        <p
          className="mt-2 text-[15px] leading-[1.65]"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {project.shortDescription}
        </p>

        {/* Highlights */}
        <ul className="mt-4 space-y-1.5 text-xs leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
          {project.highlights.slice(0, isFeatured ? 3 : 2).map((h) => (
            <li key={h} className="flex items-start gap-2">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                aria-hidden="true"
                style={{ backgroundColor: "var(--color-accent)" }}
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Stack */}
        <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, isFeatured ? 6 : 5).map((tech) => (
            <span
              key={tech}
              className="rounded-md px-2 py-0.5 font-mono text-[11px]"
              style={{
                border: "1px solid var(--color-border)",
                backgroundColor: "var(--color-bg-secondary)",
                color: "var(--color-text-secondary)",
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action row */}
        <div
          className="mt-auto flex flex-wrap items-center gap-2 pt-4"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-token inline-flex min-h-[38px] items-center gap-1 rounded-[9px] px-3 py-1.5 text-xs font-medium whitespace-nowrap"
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
              className="btn-secondary-token inline-flex min-h-[38px] items-center gap-1.5 rounded-[9px] px-3 py-1.5 text-xs font-medium whitespace-nowrap"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}

          <Link
            href={`/projects/${project.slug}`}
            className="ml-auto inline-flex min-h-[38px] items-center gap-1 text-xs font-medium whitespace-nowrap transition-opacity hover:opacity-80"
            style={{ color: "var(--color-accent)" }}
          >
            Case Study
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
    </Tilt3DCard>
  );
}
