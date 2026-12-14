import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/projects/project-card";
import { PROJECTS } from "@/data/portfolio-data";

const BENTO_SPAN_BY_SLUG: Record<string, string> = {
  "hirelens-ai":        "md:col-span-2 lg:col-span-12",
  "swastik":            "md:col-span-2 lg:col-span-7",
  "ai-auto-inspection": "md:col-span-1 lg:col-span-5",
  "airsense":           "md:col-span-1 lg:col-span-4",
  "diagravix-ai":       "md:col-span-1 lg:col-span-4",
  "eventra":            "md:col-span-1 lg:col-span-4",
};

export function ProjectsSection() {
  const orderedProjects = [...PROJECTS].sort((a, b) => a.priority - b.priority);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="max-w-2xl">
            <p
              className="font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: "var(--color-accent)" }}
            >
              Featured Projects
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-text-primary)" }}
            >
              Products &amp; engineering systems I&apos;ve built
            </h2>
            <p
              className="mt-3 text-base leading-[1.7] sm:text-[17px]"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Ordered by product depth and engineering scope—from flagship AI platforms and
              competition computer vision systems to full-stack web applications.
            </p>
          </div>
        </BlurFade>

        {/* 12-column asymmetric hierarchy:
            Row 1: HireLens AI (12 cols, flagship horizontal)
            Row 2: Swastik (7 cols, featured) + AI Auto Inspection (5 cols, prominent secondary)
            Row 3: AirSense (4 cols) + Diagravix AI (4 cols) + Eventra (4 cols) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {orderedProjects.map((project, index) => {
            const colClass = BENTO_SPAN_BY_SLUG[project.slug] ?? "md:col-span-1 lg:col-span-4";
            const variant =
              project.slug === "hirelens-ai"
                ? "flagship-horizontal"
                : project.slug === "swastik" || project.slug === "ai-auto-inspection"
                  ? "featured"
                  : "standard";

            return (
              <BlurFade
                key={project.slug}
                delay={BLUR_FADE_DELAY * (1 + index * 0.5)}
                className={colClass}
              >
                <ProjectCard project={project} variant={variant} />
              </BlurFade>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
