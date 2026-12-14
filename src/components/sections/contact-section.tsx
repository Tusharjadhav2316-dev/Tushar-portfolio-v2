"use client";

import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import {
  GMAIL_COMPOSE_URL,
  MAILTO_URL,
  PROFILE,
  SOCIAL_LINKS,
} from "@/data/portfolio-data";
import { useTheme } from "@/components/theme/theme-provider";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useRef, useState } from "react";

type CopyStatus = "idle" | "copied" | "manual";

export function ContactSection() {
  const { theme, mounted } = useTheme();
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const emailTextRef = useRef<HTMLSpanElement | null>(null);

  function selectEmailFallback() {
    if (emailTextRef.current && typeof window !== "undefined") {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(emailTextRef.current);
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    setCopyStatus("manual");
    setTimeout(() => setCopyStatus("idle"), 4500);
  }

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
        setCopyStatus("copied");
        setTimeout(() => setCopyStatus("idle"), 2500);
        return;
      }
      throw new Error("Clipboard API unavailable");
    } catch {
      try {
        const el = document.createElement("textarea");
        el.value = PROFILE.email;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.focus();
        el.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(el);
        if (ok) {
          setCopyStatus("copied");
          setTimeout(() => setCopyStatus("idle"), 2500);
        } else {
          selectEmailFallback();
        }
      } catch {
        selectEmailFallback();
      }
    }
  }

  const copied = copyStatus === "copied";

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="light-only-3d animate-float-sphere-a sphere-cobalt-3d pointer-events-none absolute left-[7%] top-12 hidden h-10 w-10 opacity-70 lg:block"
      />
      <div
        aria-hidden="true"
        className="light-only-3d animate-float-sphere-b glass-ring-3d pointer-events-none absolute right-[7%] bottom-10 hidden h-16 w-16 opacity-70 lg:block"
      />
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div
            className="relative overflow-hidden rounded-[20px] px-6 py-12 text-center sm:px-10 sm:py-16"
            style={{
              border: "1px solid var(--color-border)",
              backgroundColor: "var(--color-bg-card)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            {/* FlickeringGrid top-half background */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden rounded-t-[20px]">
              <FlickeringGrid
                color={mounted && theme === "dark" ? "#C11236" : "#2457FF"}
                maxOpacity={mounted && theme === "dark" ? 0.07 : 0.11}
                squareSize={3}
                gridGap={4}
                flickerChance={0.3}
                style={{
                  maskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
                }}
              />
            </div>

            <div className="relative mx-auto max-w-2xl">
              <p
                className="font-mono text-xs uppercase tracking-[0.16em]"
                style={{ color: "var(--color-accent)" }}
              >
                Contact
              </p>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ color: "var(--color-text-primary)" }}
              >
                Let&apos;s build something meaningful.
              </h2>
              <p
                className="mx-auto mt-4 max-w-xl text-base leading-[1.72] sm:text-[17px]"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {PROFILE.availability}
              </p>

              {/* Visible email address + Copy button */}
              <div
                className="mx-auto mt-6 flex max-w-md items-center justify-between gap-2 rounded-xl px-4 py-2.5"
                style={{
                  border: "1px solid var(--color-border)",
                  backgroundColor: "var(--color-bg-secondary)",
                }}
              >
                <span
                  ref={emailTextRef}
                  className="select-all truncate font-mono text-xs sm:text-sm"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {PROFILE.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  title={copied ? "Email copied!" : "Copy email address"}
                  className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors duration-150"
                  style={{
                    border: "1px solid var(--color-border)",
                    backgroundColor: copied ? "var(--color-status-success)" : "var(--color-bg-card)",
                    color: copied ? "#FFFFFF" : "var(--color-text-secondary)",
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
              {copyStatus === "copied" && (
                <p
                  className="mt-2 text-xs font-medium"
                  role="status"
                  aria-live="polite"
                  style={{ color: "var(--color-status-success)" }}
                >
                  Email copied to clipboard
                </p>
              )}
              {copyStatus === "manual" && (
                <p
                  className="mt-2 text-xs font-medium"
                  role="status"
                  aria-live="polite"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Clipboard blocked — email highlighted above for manual copy (Ctrl+C / Cmd+C)
                </p>
              )}

              {/* Action buttons */}
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {/* Primary: opens Gmail compose directly, styled consistently with LinkedIn & GitHub */}
                <a
                  href={GMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email Me — opens Gmail compose in new tab"
                  className="btn-secondary-token inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] px-5 py-2.5 text-sm font-medium"
                >
                  <Mail className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                  Email Me
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" style={{ color: "var(--color-text-muted)" }} />
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-token inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] px-5 py-2.5 text-sm font-medium"
                >
                  <LinkedInIcon className="h-4 w-4 text-[var(--color-accent)]" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" style={{ color: "var(--color-text-muted)" }} />
                </a>

                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-token inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] px-5 py-2.5 text-sm font-medium"
                >
                  <GitHubIcon className="h-4 w-4 text-[var(--color-accent)]" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" style={{ color: "var(--color-text-muted)" }} />
                </a>
              </div>

              <p
                className="mt-4 text-xs"
                style={{ color: "var(--color-text-muted)" }}
              >
                Opens Gmail compose in a new tab · Prefer another client?{" "}
                <a
                  href={MAILTO_URL}
                  className="underline underline-offset-4 transition-opacity hover:opacity-80"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Open default mail app
                </a>
              </p>
            </div>
          </div>
        </BlurFade>
      </PageContainer>
    </section>
  );
}
