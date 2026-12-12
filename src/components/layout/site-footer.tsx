import React from "react";
import { PageContainer } from "@/components/layout/page-container";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] pb-24 pt-8 text-xs text-[#64748B] sm:pb-28">
      <PageContainer
        size="lg"
        className="flex flex-col items-center justify-between gap-4 sm:flex-row"
      >
        <p>
          &copy; 2026 {PROFILE.name} · Pune, India
        </p>

        <div className="flex items-center gap-5">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F8FAFC]"
          >
            GitHub
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F8FAFC]"
          >
            LinkedIn
          </a>
          <a
            href={SOCIAL_LINKS.email}
            className="transition-colors hover:text-[#F8FAFC]"
          >
            Email
          </a>
        </div>
      </PageContainer>
    </footer>
  );
}
