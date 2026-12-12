import React from "react";
import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/projects/project-card";
import { PROJECTS } from "@/data/portfolio-data";

export function ProjectsSection() {
  const orderedProjects = [...PROJECTS].sort((a, b) => a.priority - b.priority);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
              Featured Projects
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Products &amp; engineering systems I&apos;ve built
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Selected full-stack, AI, and computer vision work spanning live deployed web apps, multi-agent pipelines, and competition engineering.
            </p>
          </div>
        </BlurFade>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {orderedProjects.map((project, index) => {
            const isFlagship = project.slug === "hirelens-ai";
            const isOngoing = project.status === "ongoing";

            return (
              <BlurFade
                key={project.slug}
                delay={BLUR_FADE_DELAY * (1 + index * 0.75)}
                className={
                  isFlagship
                    ? "md:col-span-2 lg:col-span-2"
                    : isOngoing
                      ? "md:col-span-2 lg:col-span-3"
                      : "col-span-1"
                }
              >
                <ProjectCard
                  project={project}
                  variant={
                    isFlagship
                      ? "flagship"
                      : isOngoing
                        ? "ongoing-compact"
                        : "standard"
                  }
                />
              </BlurFade>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
