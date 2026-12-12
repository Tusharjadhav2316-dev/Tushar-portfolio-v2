import React from "react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio-data";

export function SiteHeader() {
  return (
    <header className="border-b border-white/[0.06] bg-[#0A0F1E]/80 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0A0F1E]"
      >
        Skip to main content
      </a>

      <PageContainer size="lg" className="flex h-14 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F8FAFC] transition-colors hover:text-[#60A5FA]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/10 font-mono text-xs font-bold text-[#60A5FA]">
            {PROFILE.initials}
          </span>
          <span>{PROFILE.name}</span>
        </Link>

        <nav aria-label="Quick section links" className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/#projects"
            className="text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC] sm:text-sm"
          >
            Projects
          </Link>
          <Link
            href="/#experience"
            className="hidden text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC] sm:inline-block sm:text-sm"
          >
            Experience
          </Link>
          <Link
            href="/#contact"
            className="text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC] sm:text-sm"
          >
            Contact
          </Link>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-xs font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD] md:inline-block"
          >
            GitHub
          </a>
        </nav>
      </PageContainer>
    </header>
  );
}
