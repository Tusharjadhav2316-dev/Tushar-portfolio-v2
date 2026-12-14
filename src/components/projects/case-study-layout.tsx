import { GitHubIcon } from "@/components/icons/brand-icons";
import { PageContainer } from "@/components/layout/page-container";
import { ScreenshotGallery, type ScreenshotItem } from "@/components/projects/screenshot-gallery";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types/portfolio";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  Database,
  Layers,
  Lock,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "next/link";

interface CaseStudyLayoutProps {
  project: Project;
  previousProject: Project | null;
  nextProject: Project | null;
  relatedProjects: Project[];
}

function getStatusVariant(status: Project["status"]): "success" | "team" | "ongoing" {
  if (status === "completed") return "success";
  if (status === "team")      return "team";
  return "ongoing";
}

/** Screenshots for the Eventra case study — real Chromium-captured evidence from screenshots/phase-7/ */
const EVENTRA_SCREENSHOTS: ScreenshotItem[] = [
  { src: "/images/projects/eventra/01-home-desktop.png",       alt: "Eventra — Public event discovery with search and filters (desktop)", label: "Event Discovery (Desktop)" },
  { src: "/images/projects/eventra/02-home-mobile.png",        alt: "Eventra — Public event discovery responsive layout (mobile)",        label: "Event Discovery (Mobile)" },
  { src: "/images/projects/eventra/05-event-details.png",      alt: "Eventra — Event details with live seat availability",               label: "Event Details & Seat Count" },
  { src: "/images/projects/eventra/06-booking-confirmation.png", alt: "Eventra — Booking confirmation with unit price snapshot",         label: "Booking Confirmation" },
  { src: "/images/projects/eventra/07-my-bookings.png",        alt: "Eventra — Booking history with All, Active, and Cancelled tabs",  label: "My Bookings History" },
  { src: "/images/projects/eventra/08-cancellation-result.png", alt: "Eventra — Booking cancellation confirmation and seat restoration", label: "Booking Cancellation" },
  { src: "/images/projects/eventra/09-admin-dashboard.png",    alt: "Eventra — Role-verified admin event management dashboard",        label: "Admin Dashboard" },
  { src: "/images/projects/eventra/10-create-event.png",       alt: "Eventra — Admin create event form",                               label: "Create Event" },
  { src: "/images/projects/eventra/11-edit-event.png",         alt: "Eventra — Admin edit event view",                                 label: "Edit Event" },
  { src: "/images/projects/eventra/12-add-seats.png",          alt: "Eventra — Admin atomic add seat inventory flow",                  label: "Add Seat Inventory" },
  { src: "/images/projects/eventra/14-admin-mobile.png",       alt: "Eventra — Admin dashboard responsive mobile layout",              label: "Admin Mobile Layout" },
  { src: "/images/projects/eventra/15-delete-conflict-error.png", alt: "Eventra — 409 Conflict guard preventing deletion of booked events", label: "Delete Conflict Guard (409)" },
];

export function CaseStudyLayout({
  project,
  previousProject,
  nextProject,
  relatedProjects,
}: CaseStudyLayoutProps) {
  const { caseStudy } = project;
  const isEventra = project.slug === "eventra";

  const hasCapabilitiesSplit =
    (caseStudy.customerCapabilities && caseStudy.customerCapabilities.length > 0) ||
    (caseStudy.adminCapabilities && caseStudy.adminCapabilities.length > 0);

  const hasDatabaseOrAuth =
    (caseStudy.databaseSchemaSummary && caseStudy.databaseSchemaSummary.length > 0) ||
    (caseStudy.authSummary && caseStudy.authSummary.length > 0);

  const hasConcurrencyOrCancellation =
    (caseStudy.transactionSafetyNotes && caseStudy.transactionSafetyNotes.length > 0) ||
    (caseStudy.cancellationFlowNotes && caseStudy.cancellationFlowNotes.length > 0);

  return (
    <article className="py-12 sm:py-16">
      <PageContainer size="md">
        {/* Back link */}
        <Link
          href="/#projects"
          className="nav-link-token inline-flex items-center gap-2 text-xs font-medium sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Featured Projects
        </Link>

        {/* Header */}
        <header
          className="mt-8 pb-8"
          style={{ borderBottom: "1px solid var(--color-border)" }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={getStatusVariant(project.status)}>
              {project.statusLabel}
            </Badge>
            {project.category.map((cat) => (
              <Badge key={cat} variant="default">{cat}</Badge>
            ))}
          </div>

          <h1
            className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: "var(--color-text-primary)" }}
          >
            {project.name}
          </h1>

          <p
            className="mt-3 text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-token inline-flex min-h-[44px] items-center gap-2 rounded-[10px] px-4 py-2 text-sm font-medium"
              >
                Live Application
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-token inline-flex min-h-[44px] items-center gap-2 rounded-[10px] px-4 py-2 text-sm font-medium"
              >
                <GitHubIcon className="h-4 w-4" />
                View Repository
              </a>
            ) : (
              <span
                className="inline-flex min-h-[44px] items-center rounded-[10px] px-4 py-2 text-xs font-medium"
                style={{
                  border: "1px solid var(--color-border)",
                  backgroundColor: "var(--color-bg-card)",
                  color: "var(--color-text-muted)",
                }}
              >
                {project.status === "ongoing" ? "Repository Coming Soon" : "Repository Unavailable"}
              </span>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md px-2.5 py-1 font-mono text-xs"
                style={{
                  border: "1px solid var(--color-border)",
                  backgroundColor: "var(--color-bg-card)",
                  color: "var(--color-text-secondary)",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Ongoing notice (theme-aware contrast) */}
        {caseStudy.isOngoingPlaceholder && (
          <div className="notice-ongoing mt-8 rounded-[14px] p-5">
            <div className="flex items-start gap-3">
              <Clock
                className="mt-0.5 h-5 w-5 shrink-0"
                style={{ color: "var(--color-status-ongoing)" }}
                aria-hidden="true"
              />
              <div>
                <h2 className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                  Ongoing Independent Project
                </h2>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                  This project is actively in development. Only verified goals and software craftsmanship focus areas are listed below; repository link, final tech stack details, and measured test coverage will be added after completion.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Competition banner (theme-aware contrast) */}
        {caseStudy.competition && (
          <div className="notice-competition mt-8 rounded-[14px] p-5">
            <div className="flex items-start gap-3">
              <Award
                className="mt-0.5 h-5 w-5 shrink-0"
                style={{ color: "var(--color-status-warning)" }}
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <h2 className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                  {caseStudy.competition.placement} — {caseStudy.competition.name} ({caseStudy.competition.date})
                </h2>
                <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  Built by {caseStudy.competition.teamName} ({caseStudy.competition.teamSize} student members mentored by {caseStudy.competition.mentorsCount} TE Connectivity engineers).
                </p>
                <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                  Team: {caseStudy.competition.members.join(", ")} · Mentors: {caseStudy.competition.mentors.join(", ")}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Case Study Body */}
        <div className="mt-10 space-y-12">

          {/* 01 · Overview */}
          <section aria-labelledby="overview-heading">
            <h2 id="overview-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
              01 · Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              {caseStudy.overview}
            </p>
          </section>

          {/* 02 & 03 · Problem / Goals */}
          <section aria-labelledby="problem-heading" className="grid gap-6 md:grid-cols-2">
            <div className="card-surface rounded-[14px] p-6">
              <h2 id="problem-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                02 · Problem Statement
              </h2>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                {caseStudy.problem}
              </p>
              {caseStudy.targetUsers.length > 0 && (
                <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--color-border)" }}>
                  <p className="text-xs font-medium" style={{ color: "var(--color-text-primary)" }}>Target Users</p>
                  <ul className="mt-2 space-y-1.5 text-xs" style={{ color: "var(--color-text-secondary)" }}>
                    {caseStudy.targetUsers.map((u) => (
                      <li key={u} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
                        {u}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="card-surface rounded-[14px] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                03 · Product Objectives
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                {caseStudy.goals.map((g) => (
                  <li key={g} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Customer vs Administrator Functionality (when defined, e.g. Eventra) */}
          {hasCapabilitiesSplit && (
            <section aria-labelledby="capabilities-heading" className="grid gap-6 md:grid-cols-2">
              {caseStudy.customerCapabilities && caseStudy.customerCapabilities.length > 0 && (
                <div className="card-surface rounded-[14px] p-6">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                    <h2 id="capabilities-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                      Customer Functionality
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {caseStudy.customerCapabilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {caseStudy.adminCapabilities && caseStudy.adminCapabilities.length > 0 && (
                <div className="card-surface rounded-[14px] p-6">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                    <h2 className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                      Administrator Functionality
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {caseStudy.adminCapabilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* 04 · Solution & 05 · Architecture */}
          <section aria-labelledby="solution-heading" className="space-y-6">
            <div>
              <h2 id="solution-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                04 · Solution
              </h2>
              <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                {caseStudy.solution}
              </p>
            </div>
            <div className="card-surface rounded-[14px] p-6">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                <h2 className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                  05 · System Architecture
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                {caseStudy.architectureSummary}
              </p>
              {caseStudy.architectureDiagram && (
                <pre
                  className="mt-4 overflow-x-auto rounded-xl p-4 font-mono text-xs leading-relaxed"
                  style={{
                    border: "1px solid var(--color-border)",
                    backgroundColor: "var(--code-bg)",
                    color: "var(--color-text-primary)",
                  }}
                >
                  <code>{caseStudy.architectureDiagram}</code>
                </pre>
              )}
            </div>
          </section>

          {/* Database Design & Auth Deep-Dive (when defined) */}
          {hasDatabaseOrAuth && (
            <section aria-labelledby="db-auth-heading" className="grid gap-6 md:grid-cols-2">
              {caseStudy.databaseSchemaSummary && caseStudy.databaseSchemaSummary.length > 0 && (
                <div className="card-surface rounded-[14px] p-6">
                  <div className="flex items-center gap-2">
                    <Database className="h-4 w-4" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                    <h2 id="db-auth-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                      Database Design
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {caseStudy.databaseSchemaSummary.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {caseStudy.authSummary && caseStudy.authSummary.length > 0 && (
                <div className="card-surface rounded-[14px] p-6">
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                    <h2 className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                      Authentication &amp; Authorization
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {caseStudy.authSummary.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Transaction-Safe Booking & Cancellation Deep-Dive (when defined) */}
          {hasConcurrencyOrCancellation && (
            <section aria-labelledby="concurrency-heading" className="grid gap-6 md:grid-cols-2">
              {caseStudy.transactionSafetyNotes && caseStudy.transactionSafetyNotes.length > 0 && (
                <div className="card-surface rounded-[14px] p-6">
                  <h2 id="concurrency-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                    Transaction-Safe Booking
                  </h2>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {caseStudy.transactionSafetyNotes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--color-status-success)" }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {caseStudy.cancellationFlowNotes && caseStudy.cancellationFlowNotes.length > 0 && (
                <div className="card-surface rounded-[14px] p-6">
                  <h2 className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                    Booking Cancellation &amp; Inventory Restoration
                  </h2>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {caseStudy.cancellationFlowNotes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* 06 · Technologies */}
          <section aria-labelledby="tech-heading">
            <h2 id="tech-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
              06 · Technologies Used
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {caseStudy.techStack.map((item) => (
                <div key={item.name} className="card-surface rounded-xl p-4">
                  <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>{item.name}</p>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{item.purpose}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 07 · Features & Key Decisions */}
          <section aria-labelledby="features-heading" className="space-y-6">
            <div>
              <h2 id="features-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                07 · Key Features &amp; Engineering Decisions
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {caseStudy.features.map((feature) => (
                  <div key={feature.name} className="card-surface rounded-xl p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>{feature.name}</h3>
                      <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: feature.implemented ? "var(--color-status-success)" : "var(--color-status-ongoing)" }}>
                        {feature.implemented ? "Implemented" : "Planned"}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {caseStudy.keyDecisions.length > 0 && (
              <div>
                <h3 className="text-base font-semibold" style={{ color: "var(--color-text-primary)" }}>
                  Important Engineering Decisions
                </h3>
                <div className="mt-3 space-y-3">
                  {caseStudy.keyDecisions.map((item) => (
                    <div key={item.decision} className="card-surface rounded-xl p-4">
                      <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>{item.decision}</p>
                      <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{item.rationale}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Eventra: Real Screenshots Gallery with Lightbox */}
          {isEventra && <ScreenshotGallery screenshots={EVENTRA_SCREENSHOTS} />}

          {/* 08 · Challenges & Testing */}
          <section aria-labelledby="challenges-heading" className="space-y-6">
            <h2 id="challenges-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
              08 · Challenges &amp; Automated Testing
            </h2>
            {caseStudy.challenges.length > 0 && (
              <div className="space-y-3">
                {caseStudy.challenges.map((c) => (
                  <div key={c.challenge} className="card-surface rounded-xl p-5">
                    <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>Challenge: {c.challenge}</p>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                      <span className="font-medium" style={{ color: "var(--color-accent)" }}>Approach: </span>
                      {c.solution}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {caseStudy.testing && (
              <div className="card-surface rounded-xl p-5">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-accent)" }}>
                  Automated Testing &amp; Verification
                </p>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                  {caseStudy.testing}
                </p>
              </div>
            )}
          </section>

          {/* 09 · Contribution */}
          <section aria-labelledby="contribution-heading">
            <h2 id="contribution-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
              09 · Contribution
            </h2>
            <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: "var(--color-text-secondary)" }}>
              {caseStudy.myContribution}
            </p>
          </section>

          {/* 10 · Results & 11 · What I Learned */}
          <section aria-labelledby="results-heading" className="grid gap-6 md:grid-cols-2">
            <div className="card-surface rounded-[14px] p-6">
              <h2 id="results-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                10 · Verified Outcomes
              </h2>
              <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                {caseStudy.results.map((r) => (
                  <li key={r} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--color-status-success)" }} />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-surface rounded-[14px] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                11 · What I Learned
              </h2>
              <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                {caseStudy.whatILearned.map((l) => (
                  <li key={l} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Related projects */}
          {relatedProjects.length > 0 && (
            <section aria-labelledby="related-heading" className="pt-8" style={{ borderTop: "1px solid var(--color-border)" }}>
              <h2 id="related-heading" className="font-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>
                Related Case Studies
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/projects/${rel.slug}`}
                    className="card-surface card-surface-hover rounded-xl p-4"
                  >
                    <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>{rel.name}</p>
                    <p className="mt-1 line-clamp-2 text-xs" style={{ color: "var(--color-text-secondary)" }}>{rel.tagline}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Pagination */}
        <nav
          aria-label="Project pagination"
          className="mt-12 flex flex-col justify-between gap-4 pt-8 sm:flex-row sm:items-center"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="nav-link-token inline-flex items-center gap-2 text-sm font-medium"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous: {previousProject.name}
            </Link>
          ) : <span />}
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="nav-link-token inline-flex items-center justify-end gap-2 text-sm font-medium"
            >
              Next: {nextProject.name}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </nav>
      </PageContainer>
    </article>
  );
}
