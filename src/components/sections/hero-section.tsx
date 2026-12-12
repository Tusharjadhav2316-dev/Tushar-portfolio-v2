import React from "react";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio-data";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(59, 130, 246, 0.09) 0%, transparent 72%)",
        }}
      />

      <PageContainer size="lg" className="relative">
        <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="flex-1 text-center md:text-left">
            <BlurFade delay={BLUR_FADE_DELAY * 0} inView={false}>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA] sm:text-sm">
                Hi, I&apos;m
              </p>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 1} yOffset={10} inView={false}>
              <h1 className="mt-2 text-4xl font-bold tracking-[-0.03em] text-[#F8FAFC] sm:text-5xl lg:text-6xl">
                {PROFILE.name}
              </h1>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 2} inView={false}>
              <p className="mt-3 text-lg font-semibold leading-snug text-[#60A5FA] sm:text-xl lg:text-2xl">
                {PROFILE.headline}
              </p>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 3} inView={false}>
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#94A3B8] sm:text-base md:mx-0">
                {PROFILE.shortIntro}
              </p>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 4} inView={false}>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#64748B] sm:text-sm md:justify-start">
                <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                  <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-white/20">
                  ·
                </span>
                <span>Expected Graduation: {PROFILE.expectedGraduation}</span>
              </div>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 5} inView={false}>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center md:justify-start">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-[#0A0F1E] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#60A5FA] hover:shadow-[0_0_18px_rgba(59,130,246,0.32)] active:translate-y-0"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.06]"
                >
                  <Mail className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  Contact Me
                </a>

                {PROFILE.hasResume && PROFILE.resumeUrl ? (
                  <a
                    href={PROFILE.resumeUrl}
                    download
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-white/10 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/20 hover:bg-white/[0.06]"
                  >
                    Download Resume
                  </a>
                ) : null}

                <div className="flex items-center justify-center gap-2 sm:ml-1">
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile — opens in new tab"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#3B82F6]/30 hover:text-[#F8FAFC]"
                  >
                    <GitHubIcon className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile — opens in new tab"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#111827] text-[#94A3B8] transition-colors hover:border-[#3B82F6]/30 hover:text-[#F8FAFC]"
                  >
                    <LinkedInIcon className="h-[18px] w-[18px]" />
                  </a>
                </div>
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={BLUR_FADE_DELAY * 2} inView={false}>
            <div className="relative flex shrink-0 items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[#3B82F6]/15 blur-2xl"
              />
              <div
                role="img"
                aria-label="Tushar Jadhav initials placeholder"
                className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full border border-[#3B82F6]/30 bg-gradient-to-br from-[#111827] via-[#0D1428] to-[#1D4ED8]/25 shadow-xl ring-4 ring-[#3B82F6]/15 sm:h-40 sm:w-40 lg:h-48 lg:w-48"
              >
                <span className="font-mono text-3xl font-bold tracking-tight text-[#60A5FA] sm:text-4xl lg:text-5xl">
                  {PROFILE.initials}
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                  CSE · &apos;27
                </span>
              </div>
            </div>
          </BlurFade>
        </div>
      </PageContainer>
    </section>
  );
}
