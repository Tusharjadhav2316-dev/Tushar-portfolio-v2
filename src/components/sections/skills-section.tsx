import React from "react";
import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { SKILL_GROUPS } from "@/data/portfolio-data";

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
              Technical Skills
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Technologies backed by shipped projects
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Grouped by domain and grounded in actual repository implementations, tests, and structured training programs.
            </p>
          </div>
        </BlurFade>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => (
            <BlurFade
              key={group.id}
              delay={BLUR_FADE_DELAY * (1 + Math.min(index, 6) * 0.6)}
            >
              <div className="flex h-full flex-col rounded-[14px] border border-white/[0.08] bg-[#111827] p-5 transition-colors duration-200 hover:border-white/[0.15]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#F8FAFC]">
                    {group.category}
                  </h3>
                  <span className="font-mono text-[11px] text-[#64748B]">
                    {group.evidenceLabel}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#0A0F1E] px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#3B82F6]/30 hover:text-[#F8FAFC]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
