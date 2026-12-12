import React from "react";
import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { PROFILE } from "@/data/portfolio-data";

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <div className="max-w-[68ch]">
          <BlurFade delay={BLUR_FADE_DELAY * 0}>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
              About
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Product-minded full-stack &amp; AI engineering
            </h2>
          </BlurFade>

          <BlurFade delay={BLUR_FADE_DELAY * 1}>
            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#94A3B8] sm:text-base">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </BlurFade>

          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <blockquote className="mt-6 border-l-2 border-[#3B82F6] pl-4 text-sm italic text-[#F8FAFC]/90 sm:text-base">
              &ldquo;{PROFILE.philosophyQuote}&rdquo;
            </blockquote>
          </BlurFade>

          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <div className="mt-8">
              <p className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
                Target Roles &amp; Areas of Interest
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.targetRoles.map((role) => (
                  <Badge key={role} variant="default">
                    {role}
                  </Badge>
                ))}
              </div>
            </div>
          </BlurFade>
        </div>
      </PageContainer>
    </section>
  );
}
