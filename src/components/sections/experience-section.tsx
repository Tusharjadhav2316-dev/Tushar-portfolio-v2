"use client";

import { GitHubIcon } from "@/components/icons/brand-icons";
import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { EXPERIENCE } from "@/data/portfolio-data";
import { ArrowUpRight, MapPin } from "lucide-react";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="max-w-2xl">
            <p
              className="font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: "var(--color-accent)" }}
            >
              Experience &amp; Programs
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-text-primary)" }}
            >
              Team collaboration &amp; structured training
            </h2>
            <p
              className="mt-3 text-base leading-[1.7] sm:text-[17px]"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Structured remote cloud and AI learning programs alongside collaborative
              backend engineering work.
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 1}>
          <Accordion
            type="multiple"
            defaultValue={["microsoft-elevate-aicte"]}
            className="mt-10 space-y-4"
          >
            {EXPERIENCE.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>
                  <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5 sm:items-center">
                      <div
                        className="icon-tile-3d flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold"
                        aria-hidden="true"
                        style={{ color: "var(--color-accent)" }}
                      >
                        {item.shortOrgCode}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3
                            className="text-base font-semibold sm:text-lg"
                            style={{ color: "var(--color-text-primary)" }}
                          >
                            {item.organization}
                          </h3>
                          <Badge
                            variant={item.type === "contribution" ? "accent" : "default"}
                            className="text-[11px]"
                          >
                            {item.badge}
                          </Badge>
                        </div>
                        <p
                          className="mt-0.5 text-sm sm:text-[15px]"
                          style={{ color: "var(--color-text-secondary)" }}
                        >
                          {item.role}
                        </p>
                      </div>
                    </div>
                    <div
                      className="flex flex-wrap items-center gap-x-3 gap-y-1 pl-[54px] text-xs sm:pl-0 sm:text-right"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      <span
                        className="font-mono font-medium"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        {item.period}
                      </span>
                      {item.duration && <span>({item.duration})</span>}
                    </div>
                  </div>
                </AccordionTrigger>

                <AccordionContent>
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-1.5 text-xs sm:text-sm"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        <MapPin
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                          style={{ color: "var(--color-accent)" }}
                        />
                        <span>{item.location}</span>
                      </div>

                      {item.repoUrl && (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm"
                          style={{ color: "var(--color-accent)" }}
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          View Repository
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <p
                      className="text-[15px] leading-[1.7] sm:text-base"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {item.summary}
                    </p>

                    <ul className="space-y-2 text-sm sm:text-[15px]" style={{ color: "var(--color-text-secondary)" }}>
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            aria-hidden="true"
                            style={{ backgroundColor: "var(--color-accent)" }}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md px-2.5 py-1 font-mono text-[11px]"
                          style={{
                            border: "1px solid var(--color-border)",
                            backgroundColor: "var(--color-bg-secondary)",
                            color: "var(--color-text-secondary)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </BlurFade>
      </PageContainer>
    </section>
  );
}
