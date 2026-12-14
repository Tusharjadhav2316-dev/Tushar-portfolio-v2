import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { Tilt3DCard } from "@/components/ui/tilt-3d-card";
import { EDUCATION } from "@/data/portfolio-data";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="max-w-2xl">
            <p
              className="font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: "var(--color-accent)" }}
            >
              Education
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-text-primary)" }}
            >
              Academic background
            </h2>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 1}>
          <Tilt3DCard maxTilt={2.5} className="mt-10 rounded-[16px]">
            <div className="card-surface rounded-[16px] p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                {/* Academic crest icon */}
                <div className="icon-tile-3d flex h-14 w-14 shrink-0 items-center justify-center rounded-xl">
                  <GraduationCap
                    className="h-7 w-7"
                    aria-hidden="true"
                    style={{ color: "var(--color-accent)" }}
                  />
                </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <h3
                      className="text-xl font-bold sm:text-2xl"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {EDUCATION.degree}
                    </h3>
                    <p
                      className="mt-1 text-base font-medium"
                      style={{ color: "var(--color-accent)" }}
                    >
                      {EDUCATION.institution}
                    </p>
                  </div>

                  {/* Key academic metrics */}
                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold"
                      style={{
                        border: "1px solid var(--color-accent-border)",
                        backgroundColor: "var(--color-accent-muted)",
                        color: "var(--color-accent)",
                      }}
                    >
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      CGPA: {EDUCATION.cgpa}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium"
                      style={{
                        border: "1px solid var(--color-border)",
                        backgroundColor: "var(--color-bg-secondary)",
                        color: "var(--color-text-primary)",
                      }}
                    >
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                      Expected: {EDUCATION.expectedGraduation}
                    </span>
                  </div>
                </div>

                <div
                  className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      className="h-4 w-4"
                      aria-hidden="true"
                      style={{ color: "var(--color-accent)" }}
                    />
                    {EDUCATION.location}
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline opacity-35">·</span>
                  <span>{EDUCATION.period}</span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {EDUCATION.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-[15px] leading-relaxed sm:text-base"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        aria-hidden="true"
                        style={{ backgroundColor: "var(--color-accent)" }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            </div>
          </Tilt3DCard>
        </BlurFade>
      </PageContainer>
    </section>
  );
}
