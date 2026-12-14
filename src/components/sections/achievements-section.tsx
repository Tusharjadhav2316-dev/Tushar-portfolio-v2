import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { Tilt3DCard } from "@/components/ui/tilt-3d-card";
import { ACHIEVEMENTS } from "@/data/portfolio-data";
import type { AchievementItem } from "@/types/portfolio";
import { ArrowRight, ArrowUpRight, Award, Star, Users } from "lucide-react";
import Link from "next/link";

function AchievementIcon({ type }: { type: AchievementItem["type"] }) {
  if (type === "competition")
    return <Award className="h-5 w-5" aria-hidden="true" style={{ color: "#F59E0B" }} />;
  if (type === "coordination")
    return <Users className="h-5 w-5" aria-hidden="true" style={{ color: "var(--color-accent)" }} />;
  return <Star className="h-5 w-5" aria-hidden="true" style={{ color: "var(--color-accent)" }} />;
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="max-w-2xl">
            <p
              className="font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: "var(--color-accent)" }}
            >
              Achievements &amp; Leadership
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-text-primary)" }}
            >
              Competitions, hackathons &amp; community work
            </h2>
          </div>
        </BlurFade>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, index) => (
            <BlurFade
              key={item.id}
              delay={BLUR_FADE_DELAY * (1 + index * 0.75)}
              className={index === 0 ? "md:col-span-2" : "col-span-1"}
            >
              <Tilt3DCard maxTilt={3.5} className="h-full rounded-[14px]">
                <article
                  className="card-surface card-surface-hover flex h-full flex-col justify-between rounded-[14px] p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="icon-tile-3d flex h-10 w-10 items-center justify-center rounded-xl">
                          <AchievementIcon type={item.type} />
                        </span>
                      <Badge variant={item.type === "competition" ? "team" : "accent"}>
                        {item.badge}
                      </Badge>
                    </div>
                    <span
                      className="font-mono text-xs"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {item.date}
                    </span>
                  </div>

                  <h3
                    className="mt-4 text-lg font-semibold sm:text-xl"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-1 text-xs font-medium"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {item.organization}
                  </p>
                  <p
                    className="mt-3 text-[15px] leading-[1.68] sm:text-base"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {item.description}
                  </p>
                </div>

                {(item.linkedProjectSlug || item.externalUrl) && (
                  <div
                    className="mt-5 flex flex-wrap items-center gap-4 pt-4 text-xs font-medium"
                    style={{ borderTop: "1px solid var(--color-border)" }}
                  >
                    {item.linkedProjectSlug && (
                      <Link
                        href={`/projects/${item.linkedProjectSlug}`}
                        className="inline-flex items-center gap-1 transition-colors"
                        style={{ color: "var(--color-accent)" }}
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
                        className="inline-flex items-center gap-1 transition-colors"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        Event Reference
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
                </article>
              </Tilt3DCard>
            </BlurFade>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
