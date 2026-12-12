import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  Layers,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { PageContainer } from "@/components/layout/page-container";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types/portfolio";

interface CaseStudyLayoutProps {
  project: Project;
  previousProject: Project | null;
  nextProject: Project | null;
  relatedProjects: Project[];
}

function getStatusVariant(status: Project["status"]) {
  switch (status) {
    case "completed":
      return "success";
    case "team":
      return "team";
    case "ongoing":
      return "ongoing";
  }
}

export function CaseStudyLayout({
  project,
  previousProject,
  nextProject,
  relatedProjects,
}: CaseStudyLayoutProps) {
  const { caseStudy } = project;

  return (
    <article className="py-12 sm:py-16">
      <PageContainer size="md">
        {/* Back link */}
        <div>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#60A5FA] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Featured Projects
          </Link>
        </div>

        {/* Header */}
        <header className="mt-8 border-b border-white/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={getStatusVariant(project.status)}>
              {project.statusLabel}
            </Badge>
            {project.category.map((cat) => (
              <Badge key={cat} variant="default">
                {cat}
              </Badge>
            ))}
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            {project.name}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#3B82F6] px-4 py-2 text-sm font-medium text-[#0A0F1E] transition-colors hover:bg-[#60A5FA]"
              >
                Live Demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-white/10 bg-[#111827] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/20 hover:bg-[#151D2E]"
              >
                <GitHubIcon className="h-4 w-4" />
                View Repository
              </a>
            ) : (
              <span className="inline-flex min-h-[44px] items-center rounded-[10px] border border-white/[0.06] bg-[#111827]/70 px-4 py-2 text-xs font-medium text-[#64748B]">
                {project.status === "ongoing"
                  ? "Repository Coming Soon"
                  : "Repository Unavailable"}
              </span>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-[#111827] px-2.5 py-1 font-mono text-xs text-[#94A3B8]"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Ongoing notice banner if applicable */}
        {caseStudy.isOngoingPlaceholder && (
          <div className="mt-8 rounded-[14px] border border-violet-500/30 bg-violet-500/10 p-5">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-violet-200">
                  Ongoing Independent Project
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-violet-200/80">
                  This project is actively in development. Only verified goals and software craftsmanship focus areas are listed below; repository link, final tech stack details, and measured test coverage will be added after completion.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Competition banner if applicable */}
        {caseStudy.competition && (
          <div className="mt-8 rounded-[14px] border border-amber-500/30 bg-amber-500/10 p-5">
            <div className="flex items-start gap-3">
              <Award className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
              <div className="space-y-1.5">
                <h2 className="text-sm font-semibold text-amber-200">
                  {caseStudy.competition.placement} — {caseStudy.competition.name} ({caseStudy.competition.date})
                </h2>
                <p className="text-sm text-amber-100/85">
                  Built by {caseStudy.competition.teamName} ({caseStudy.competition.teamSize} student members mentored by {caseStudy.competition.mentorsCount} TE Connectivity engineers).
                </p>
                <p className="text-xs text-amber-200/75">
                  Team: {caseStudy.competition.members.join(", ")} · Mentors:{" "}
                  {caseStudy.competition.mentors.join(", ")}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Case Study Body */}
        <div className="mt-10 space-y-12">
          {/* 1. Overview */}
          <section aria-labelledby="overview-heading">
            <h2
              id="overview-heading"
              className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]"
            >
              01 · Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
              {caseStudy.overview}
            </p>
          </section>

          {/* 2. Problem Statement & 3. Project Goals */}
          <section aria-labelledby="problem-heading" className="grid gap-8 md:grid-cols-2">
            <div className="rounded-[14px] border border-white/[0.08] bg-[#111827] p-6">
              <h2
                id="problem-heading"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]"
              >
                02 · Problem Statement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {caseStudy.problem}
              </p>
              {caseStudy.targetUsers.length > 0 && (
                <div className="mt-4 border-t border-white/[0.06] pt-4">
                  <p className="text-xs font-medium text-[#F8FAFC]">Target Users</p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#94A3B8]">
                    {caseStudy.targetUsers.map((user) => (
                      <li key={user} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]" />
                        <span>{user}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="rounded-[14px] border border-white/[0.08] bg-[#111827] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
                03 · Project Goals
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#94A3B8]">
                {caseStudy.goals.map((goal) => (
                  <li key={goal} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                      aria-hidden="true"
                    />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 4. Solution & 5. Architecture */}
          <section aria-labelledby="solution-heading" className="space-y-6">
            <div>
              <h2
                id="solution-heading"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]"
              >
                04 · Solution
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
                {caseStudy.solution}
              </p>
            </div>

            <div className="rounded-[14px] border border-white/[0.08] bg-[#111827] p-6">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
                  05 · Architecture
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {caseStudy.architectureSummary}
              </p>
              {caseStudy.architectureDiagram && (
                <pre className="mt-4 overflow-x-auto rounded-xl border border-white/[0.06] bg-[#0A0F1E] p-4 font-mono text-xs leading-relaxed text-[#94A3B8]">
                  <code>{caseStudy.architectureDiagram}</code>
                </pre>
              )}
            </div>
          </section>

          {/* 6. Technologies Used */}
          <section aria-labelledby="tech-heading">
            <h2
              id="tech-heading"
              className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]"
            >
              06 · Technologies Used
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {caseStudy.techStack.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-white/[0.08] bg-[#111827] p-4"
                >
                  <p className="text-sm font-semibold text-[#F8FAFC]">{item.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    {item.purpose}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Key Features & Key Decisions */}
          <section aria-labelledby="features-heading" className="space-y-6">
            <div>
              <h2
                id="features-heading"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]"
              >
                07 · Key Features &amp; Scope
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {caseStudy.features.map((feature) => (
                  <div
                    key={feature.name}
                    className="rounded-xl border border-white/[0.08] bg-[#111827] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#F8FAFC]">
                        {feature.name}
                      </h3>
                      <span
                        className={
                          feature.implemented
                            ? "font-mono text-[10px] uppercase tracking-wider text-emerald-400"
                            : "font-mono text-[10px] uppercase tracking-wider text-violet-300"
                        }
                      >
                        {feature.implemented ? "Implemented" : "Planned / In Progress"}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {caseStudy.keyDecisions.length > 0 && (
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  Key Product &amp; Engineering Decisions
                </h3>
                <div className="mt-3 space-y-3">
                  {caseStudy.keyDecisions.map((item) => (
                    <div
                      key={item.decision}
                      className="rounded-xl border border-white/[0.08] bg-[#111827] p-4"
                    >
                      <p className="text-sm font-semibold text-[#F8FAFC]">
                        {item.decision}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                        {item.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* 8. Technical Challenges & Testing */}
          <section aria-labelledby="challenges-heading" className="space-y-6">
            <h2
              id="challenges-heading"
              className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]"
            >
              08 · Technical Challenges &amp; Testing
            </h2>

            {caseStudy.challenges.length > 0 && (
              <div className="space-y-3">
                {caseStudy.challenges.map((c) => (
                  <div
                    key={c.challenge}
                    className="rounded-xl border border-white/[0.08] bg-[#111827] p-5"
                  >
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      Challenge: {c.challenge}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      <span className="font-medium text-[#60A5FA]">Approach: </span>
                      {c.solution}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {caseStudy.testing && (
              <div className="rounded-xl border border-white/[0.08] bg-[#111827] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                  Testing &amp; Verification
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {caseStudy.testing}
                </p>
              </div>
            )}
          </section>

          {/* 9. My Contribution */}
          <section aria-labelledby="contribution-heading">
            <h2
              id="contribution-heading"
              className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]"
            >
              09 · Contribution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {caseStudy.myContribution}
            </p>
          </section>

          {/* 10. Results & What I Learned */}
          <section
            aria-labelledby="learned-heading"
            className="grid gap-6 md:grid-cols-2"
          >
            <div className="rounded-[14px] border border-white/[0.08] bg-[#111827] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
                10 · Verified Outcomes
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#94A3B8]">
                {caseStudy.results.map((result) => (
                  <li key={result} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[14px] border border-white/[0.08] bg-[#111827] p-6">
              <h2
                id="learned-heading"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]"
              >
                11 · What I Learned
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#94A3B8]">
                {caseStudy.whatILearned.map((lesson) => (
                  <li key={lesson} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <section aria-labelledby="related-heading" className="border-t border-white/[0.08] pt-8">
              <h2
                id="related-heading"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]"
              >
                Related Case Studies
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/projects/${rel.slug}`}
                    className="rounded-xl border border-white/[0.08] bg-[#111827] p-4 transition-colors hover:border-[#3B82F6]/30"
                  >
                    <p className="text-sm font-semibold text-[#F8FAFC]">{rel.name}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-[#94A3B8]">
                      {rel.tagline}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Project pagination"
          className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center"
        >
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#60A5FA]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous: {previousProject.name}</span>
            </Link>
          ) : (
            <span />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center justify-end gap-2 text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#60A5FA]"
            >
              <span>Next: {nextProject.name}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </nav>
      </PageContainer>
    </article>
  );
}
