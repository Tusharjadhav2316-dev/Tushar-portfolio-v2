import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { HeroPortrait3D } from "@/components/sections/hero-portrait-3d";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio-data";
import { ArrowRight, FileText, MapPin } from "lucide-react";
import fs from "node:fs";
import path from "node:path";

function hasVerifiedResumeFile(resumeUrl?: string): boolean {
  if (!PROFILE.hasResume || !resumeUrl) return false;
  try {
    const relativePath = resumeUrl.replace(/^\//, "");
    const directPath = path.join(process.cwd(), "public", relativePath);
    if (fs.existsSync(directPath) && fs.statSync(directPath).size > 0) return true;
    const rewrittenPath = path.join(process.cwd(), "public", "resume", "Tushar_Resume_2027.pdf");
    return fs.existsSync(rewrittenPath) && fs.statSync(rewrittenPath).size > 0;
  } catch {
    return false;
  }
}

export function HeroSection() {
  const resumeUrl = PROFILE.resumeUrl;
  const resumeAvailable = hasVerifiedResumeFile(resumeUrl);

  return (
    <section
      id="hero"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      {/* 3D Perspective Grid & Ambient Glow Backdrop */}
      <div className="hero-perspective-grid" aria-hidden="true">
        <div className="hero-perspective-plane" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px]"
        style={{ background: "var(--hero-gradient)" }}
      />

      {/* Light-only 3D atmospheric glass objects */}
      <div
        aria-hidden="true"
        className="light-only-3d animate-float-sphere-b glass-ring-3d pointer-events-none absolute left-[6%] top-20 hidden h-20 w-20 opacity-75 lg:block"
      />
      <div
        aria-hidden="true"
        className="light-only-3d animate-float-prism prism-glass-3d pointer-events-none absolute left-[42%] bottom-10 hidden h-9 w-9 opacity-80 lg:block"
      />

      <PageContainer size="lg" className="relative">
        <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:items-center md:justify-between md:gap-10 lg:gap-14">
          {/* Text column */}
          <div className="relative flex-1 text-center md:text-left">
            {/* Open 3D Spatial Atmosphere behind Left Column (Light theme only — zero boxes) */}
            <div
              aria-hidden="true"
              className="light-only-3d pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 overflow-visible"
            >
              {/* Soft diffused cobalt + violet spatial studio aura behind typography */}
              <div
                className="absolute -left-6 top-2 h-64 w-80 rounded-full opacity-75 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 42% 45%, rgba(185, 202, 255, 0.44) 0%, rgba(217, 197, 255, 0.24) 48%, transparent 74%)",
                }}
              />
              {/* Tilted 3D translucent orbital glass torus flanking top-left */}
              <div className="animate-float-sphere-b hero-spatial-ring-3d absolute -left-8 -top-3 hidden h-16 w-16 lg:block" />
              {/* Faceted 3D glass crystal octahedron floating beside headline */}
              <svg
                viewBox="0 0 80 80"
                className="animate-float-prism absolute right-2 top-3 hidden h-14 w-14 opacity-90 sm:block"
                fill="none"
              >
                <defs>
                  <linearGradient id="crystal-a" x1="12" y1="8" x2="68" y2="70" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="#B9CAFF" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#873BFF" stopOpacity="0.78" />
                  </linearGradient>
                  <linearGradient id="crystal-b" x1="40" y1="6" x2="72" y2="48" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#D9C5FF" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#2457FF" stopOpacity="0.82" />
                  </linearGradient>
                </defs>
                <polygon points="40,6 68,36 40,48 14,34" fill="url(#crystal-a)" stroke="rgba(255,255,255,0.9)" strokeWidth="1" />
                <polygon points="40,48 68,36 40,74" fill="url(#crystal-b)" fillOpacity="0.85" stroke="rgba(255,255,255,0.7)" strokeWidth="0.8" />
                <polygon points="40,48 14,34 40,74" fill="#2457FF" fillOpacity="0.32" stroke="rgba(255,255,255,0.65)" strokeWidth="0.8" />
              </svg>
              {/* Glossy cobalt-violet micro sphere floating gently bottom-right of text */}
              <div className="animate-float-sphere-a sphere-violet-3d absolute bottom-12 right-12 hidden h-6 w-6 opacity-80 lg:block" />
            </div>

            <BlurFade delay={BLUR_FADE_DELAY * 0} inView={false}>
              <p
                className="inline-flex items-center justify-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] sm:text-sm md:justify-start"
                style={{ color: "var(--color-accent)" }}
              >
                <span
                  aria-hidden="true"
                  className="light-only-3d inline-block h-[2px] w-6 rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #2457FF 0%, #873BFF 100%)",
                    boxShadow: "0 0 10px rgba(36, 87, 255, 0.45)",
                  }}
                />
                Hi, I&apos;m
              </p>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 1} yOffset={10} inView={false}>
              <h1
                className="hero-name-3d mt-2.5 text-[2.625rem] font-bold leading-[1.06] tracking-[-0.03em] sm:text-[3.375rem] lg:text-[4rem]"
                style={{ color: "var(--color-text-primary)" }}
              >
                {PROFILE.name}
              </h1>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 2} inView={false}>
              <p
                className="hero-gradient-headline mt-3 text-xl font-semibold leading-snug sm:text-2xl lg:text-[1.625rem]"
                style={{ color: "var(--color-accent)" }}
              >
                {PROFILE.headline}
              </p>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 3} inView={false}>
              <p
                className="mx-auto mt-4 max-w-xl text-base leading-[1.72] sm:text-[17px] lg:text-[18px] md:mx-0"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {PROFILE.shortIntro}
              </p>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 4} inView={false}>
              <div
                className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm md:justify-start"
                style={{ color: "var(--color-text-muted)" }}
              >
                <span
                  className="inline-flex items-center gap-1.5 font-medium"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  <MapPin
                    className="h-4 w-4"
                    aria-hidden="true"
                    style={{ color: "var(--color-accent)" }}
                  />
                  {PROFILE.location}
                </span>
                <span aria-hidden="true" className="hidden sm:inline opacity-35">·</span>
                <span>Expected Graduation: {PROFILE.expectedGraduation}</span>
              </div>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 5} inView={false}>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center md:justify-start">
                {/* Primary CTA */}
                <a
                  href="#projects"
                  className="btn-primary-token inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] px-5 py-2.5 text-sm font-medium"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                {/* Resume CTA — opens resume PDF directly in new browser tab */}
                {resumeAvailable && resumeUrl && (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Resume — opens PDF in a new browser tab"
                    className="btn-secondary-token group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[10px] px-4 py-2 text-left"
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: "var(--color-accent-muted)",
                        border: "1px solid var(--color-accent-border)",
                        color: "var(--color-accent)",
                      }}
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-sm font-semibold">View Resume</span>
                      <span
                        className="text-[11px] font-normal"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        View my experience &amp; skills
                      </span>
                    </span>
                  </a>
                )}

                {/* Social icon buttons */}
                <div className="flex items-center justify-center gap-2 sm:ml-1">
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile — opens in new tab"
                    className="btn-secondary-token inline-flex min-h-[46px] min-w-[46px] items-center justify-center rounded-[10px]"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    <GitHubIcon className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile — opens in new tab"
                    className="btn-secondary-token inline-flex min-h-[46px] min-w-[46px] items-center justify-center rounded-[10px]"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    <LinkedInIcon className="h-[18px] w-[18px]" />
                  </a>
                </div>
              </div>
            </BlurFade>
          </div>

          {/* Interactive 3D Circular Portrait Stage */}
          <BlurFade delay={BLUR_FADE_DELAY * 2} inView={false}>
            <HeroPortrait3D
              name={PROFILE.name}
              initials={PROFILE.initials}
              hasPortrait={PROFILE.hasPortrait}
              portraitUrl={PROFILE.portraitUrl}
            />
          </BlurFade>
        </div>
      </PageContainer>
    </section>
  );
}
