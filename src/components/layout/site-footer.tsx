import { PageContainer } from "@/components/layout/page-container";
import { GMAIL_COMPOSE_URL, MAILTO_URL, PROFILE, SOCIAL_LINKS } from "@/data/portfolio-data";

export function SiteFooter() {
  return (
    <footer
      className="pb-24 pt-8 text-xs sm:pb-28 sm:text-sm"
      style={{
        borderTop: "1px solid var(--color-border)",
        color: "var(--color-text-muted)",
      }}
    >
      <PageContainer
        size="lg"
        className="flex flex-col items-center justify-between gap-4 sm:flex-row"
      >
        <p>
          &copy; 2026 {PROFILE.name} · Pune, India
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-token"
          >
            GitHub
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-token"
          >
            LinkedIn
          </a>
          <a
            href={GMAIL_COMPOSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Send email via Gmail — opens in new tab"
            className="footer-link-token"
          >
            Email (Gmail)
          </a>
          <a
            href={MAILTO_URL}
            aria-label="Open default email app"
            className="footer-link-token"
          >
            Mail App
          </a>
        </div>
      </PageContainer>
    </footer>
  );
}
