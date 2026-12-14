import { PageContainer } from "@/components/layout/page-container";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio-data";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--color-border)",
        backgroundColor: "var(--glass-bg)",
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
        style={{
          backgroundColor: "var(--color-accent)",
          color: "var(--color-text-inverse)",
        }}
      >
        Skip to main content
      </a>

      <PageContainer
        size="lg"
        className="flex h-14 items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight transition-colors"
          style={{ color: "var(--color-text-primary)" }}
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-bold"
            style={{
              border: "1px solid var(--color-accent-border)",
              backgroundColor: "var(--color-accent-muted)",
              color: "var(--color-accent)",
            }}
          >
            {PROFILE.initials}
          </span>
          <span>{PROFILE.name}</span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          <nav aria-label="Quick section links" className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/#projects"
              className="nav-link-token text-xs font-medium sm:text-sm"
            >
              Projects
            </Link>
            <Link
              href="/#experience"
              className="nav-link-token hidden text-xs font-medium sm:inline-block sm:text-sm"
            >
              Experience
            </Link>
            <Link
              href="/#contact"
              className="nav-link-token text-xs font-medium sm:text-sm"
            >
              Contact
            </Link>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-xs font-medium transition-opacity hover:opacity-80 md:inline-block"
              style={{ color: "var(--color-accent)" }}
            >
              GitHub
            </a>
          </nav>

          <ThemeToggle size="sm" />
        </div>
      </PageContainer>
    </header>
  );
}
