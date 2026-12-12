"use client";

import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio-data";

export function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="relative overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#111827] px-6 py-12 text-center sm:px-10 sm:py-16">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden">
              <FlickeringGrid
                color="#3B82F6"
                maxOpacity={0.14}
                squareSize={3}
                gridGap={4}
                flickerChance={0.3}
                style={{
                  maskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 0%, transparent 100%)",
                }}
              />
            </div>

            <div className="relative mx-auto max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
                Contact
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                Let&apos;s Connect
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {PROFILE.availability}
              </p>
              <p className="mt-2 font-mono text-xs text-[#64748B] sm:text-sm">
                {PROFILE.email}
              </p>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={SOCIAL_LINKS.email}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-[#0A0F1E] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#60A5FA] hover:shadow-[0_0_18px_rgba(59,130,246,0.32)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Me
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-white/10 bg-[#0A0F1E]/70 px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/30 hover:bg-white/[0.06]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#60A5FA]" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                </a>

                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-white/10 bg-[#0A0F1E]/70 px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/30 hover:bg-white/[0.06]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#60A5FA]" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </BlurFade>
      </PageContainer>
    </section>
  );
}
