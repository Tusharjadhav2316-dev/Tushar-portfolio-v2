import React from "react";
import { GraduationCap, MapPin } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { EDUCATION } from "@/data/portfolio-data";

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
              Education
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Academic background
            </h2>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 1}>
          <article className="mt-8 rounded-[14px] border border-white/[0.08] bg-[#111827] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#60A5FA]"
                >
                  <GraduationCap className="h-6 w-6" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                      {EDUCATION.degree}
                    </h3>
                    <Badge variant="accent">{EDUCATION.status}</Badge>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#94A3B8] sm:text-base">
                    {EDUCATION.institution}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B] sm:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                      {EDUCATION.location}
                    </span>
                    <span className="font-mono text-[#94A3B8]">
                      {EDUCATION.period}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <ul className="mt-6 space-y-2 border-t border-white/[0.06] pt-5 text-sm text-[#94A3B8]">
              {EDUCATION.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        </BlurFade>
      </PageContainer>
    </section>
  );
}
