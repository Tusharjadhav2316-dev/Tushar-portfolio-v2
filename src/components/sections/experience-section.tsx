"use client";

import React from "react";
import { MapPin } from "lucide-react";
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

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
              Experience &amp; Programs
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Team collaboration &amp; structured training
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Open-source backend contributions via merged pull requests alongside virtual internship and cloud training programs.
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 1}>
          <Accordion
            type="multiple"
            defaultValue={["algotrade-pro"]}
            className="mt-10 space-y-4"
          >
            {EXPERIENCE.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>
                  <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5 sm:items-center">
                      <div
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/25 bg-[#3B82F6]/10 font-mono text-xs font-bold text-[#60A5FA]"
                      >
                        {item.shortOrgCode}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-semibold text-[#F8FAFC]">
                            {item.organization}
                          </h3>
                          <Badge
                            variant={
                              item.type === "contribution" ? "accent" : "default"
                            }
                            className="text-[11px]"
                          >
                            {item.badge}
                          </Badge>
                        </div>
                        <p className="mt-0.5 text-sm text-[#94A3B8]">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pl-[54px] text-xs text-[#64748B] sm:pl-0 sm:text-right">
                      <span className="font-mono text-[#94A3B8]">
                        {item.period}
                      </span>
                      {item.duration && <span>({item.duration})</span>}
                    </div>
                  </div>
                </AccordionTrigger>

                <AccordionContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
                      <MapPin className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                      <span>{item.location}</span>
                    </div>

                    <p className="leading-relaxed text-[#94A3B8]">
                      {item.summary}
                    </p>

                    <ul className="space-y-2 text-sm text-[#94A3B8]">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.07] bg-[#0A0F1E] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]"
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
