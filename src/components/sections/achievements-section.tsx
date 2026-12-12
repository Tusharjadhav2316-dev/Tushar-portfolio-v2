import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, Star, Users } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { ACHIEVEMENTS } from "@/data/portfolio-data";
import type { AchievementItem } from "@/types/portfolio";

function renderAchievementIcon(type: AchievementItem["type"]) {
  switch (type) {
    case "competition":
      return <Award className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />;
    case "participation":
      return <Star className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
    case "coordination":
      return <Users className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />;
  }
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
              Achievements &amp; Leadership
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Competitions, hackathons &amp; community work
            </h2>
          </div>
        </BlurFade>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, index) => (
            <BlurFade
              key={item.id}
              delay={BLUR_FADE_DELAY * (1 + index * 0.75)}
              className={
                index === 0 ? "md:col-span-2" : "col-span-1"
              }
            >
              <article className="flex h-full flex-col justify-between rounded-[14px] border border-white/[0.08] bg-[#111827] p-6 transition-all duration-200 hover:border-[#3B82F6]/30 hover:shadow-[0_0_0_1px_rgba(59,130,246,0.2),0_8px_24px_rgba(0,0,0,0.4)]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0A0F1E]">
                        {renderAchievementIcon(item.type)}
                      </span>
                      <Badge
                        variant={
                          item.type === "competition" ? "team" : "accent"
                        }
                      >
                        {item.badge}
                      </Badge>
                    </div>
                    <span className="font-mono text-xs text-[#64748B]">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#60A5FA]">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    {item.description}
                  </p>
                </div>

                {(item.linkedProjectSlug || item.externalUrl) && (
                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/[0.06] pt-4 text-xs font-medium">
                    {item.linkedProjectSlug && (
                      <Link
                        href={`/projects/${item.linkedProjectSlug}`}
                        className="inline-flex items-center gap-1 text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                      >
                        View Project Case Study
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                    {item.externalUrl && (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                      >
                        Event Reference
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            </BlurFade>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
