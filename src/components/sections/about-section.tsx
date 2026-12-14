import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { Tilt3DCard } from "@/components/ui/tilt-3d-card";
import { PROFILE } from "@/data/portfolio-data";
import { Brain, Code2, Cpu, GraduationCap, Layers, MapPin, TestTube } from "lucide-react";

const ENGINEERING_FOCUS = [
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    description:
      "Building responsive web applications, typed REST APIs, and database-driven products across React, Next.js, Python FastAPI, and PostgreSQL.",
  },
  {
    icon: Brain,
    title: "AI-Powered Applications",
    description:
      "Integrating multi-agent workflows, RAG pipelines, voice interfaces, and computer vision into practical, user-facing software products.",
  },
  {
    icon: TestTube,
    title: "Engineering Practices",
    description:
      "Exploring clean layered architecture, automated testing, explicit domain boundaries, and maintainable software development.",
  },
];

const CURRENT_INTERESTS = [
  "Agentic AI",
  "Backend architecture",
  "AI product development",
  "Test-Driven Development",
  "Scalable application design",
];

const CORE_HIGHLIGHTS = [
  "TypeScript",
  "Python",
  "React & Next.js",
  "FastAPI",
  "PostgreSQL",
  "AI Integrations",
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="light-only-3d animate-float-sphere-a sphere-violet-3d pointer-events-none absolute right-[5%] top-14 hidden h-8 w-8 opacity-75 lg:block"
      />
      <div
        aria-hidden="true"
        className="light-only-3d animate-float-sphere-b glass-ring-3d pointer-events-none absolute left-[4%] bottom-12 hidden h-14 w-14 opacity-65 lg:block"
      />
      <PageContainer size="lg">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">

          {/* LEFT — Editorial Introduction & Context */}
          <div className="flex flex-col justify-between gap-7 lg:col-span-5">
            <BlurFade delay={BLUR_FADE_DELAY * 0}>
              <div>
                <p
                  className="font-mono text-xs uppercase tracking-[0.16em]"
                  style={{ color: "var(--color-accent)" }}
                >
                  About Me
                </p>
                <h2
                  className="mt-2.5 text-3xl font-bold leading-[1.16] tracking-tight sm:text-4xl"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  Product-minded engineer,{" "}
                  <span className="hero-gradient-headline" style={{ color: "var(--color-accent)" }}>
                    building practical software.
                  </span>
                </h2>
                <p
                  className="mt-5 text-base leading-[1.72] sm:text-[17px] lg:text-[18px]"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  I&apos;m a Computer Science and Engineering student at{" "}
                  <span className="font-medium" style={{ color: "var(--color-text-primary)" }}>
                    Nutan College of Engineering &amp; Research, Pune
                  </span>{" "}
                  who enjoys building practical software products at the intersection of
                  full-stack development and AI.
                </p>
              </div>
            </BlurFade>

            {/* Editorial metadata & compact highlights */}
            <BlurFade delay={BLUR_FADE_DELAY * 1.5}>
              <div
                className="space-y-4 pl-4"
                style={{ borderLeft: "2px solid var(--color-accent-border)" }}
              >
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                    {PROFILE.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                    Expected {PROFILE.expectedGraduation}
                  </span>
                </div>

                <div>
                  <p
                    className="mb-2 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                    Exploring
                  </p>
                  <p className="text-[15px] leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {CURRENT_INTERESTS.join(" · ")}
                  </p>
                </div>

                <div>
                  <p
                    className="mb-2 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" style={{ color: "var(--color-accent)" }} />
                    Core Stack
                  </p>
                  <p className="font-mono text-xs leading-relaxed sm:text-[13px]" style={{ color: "var(--color-text-primary)" }}>
                    {CORE_HIGHLIGHTS.join("  /  ")}
                  </p>
                </div>
              </div>
            </BlurFade>
          </div>

          {/* RIGHT — Editorial Engineering Focus Tracks */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <BlurFade delay={BLUR_FADE_DELAY * 2}>
              <Tilt3DCard maxTilt={2.5} className="rounded-2xl">
                <div
                  className="divide-y rounded-2xl px-6 py-2 sm:px-7"
                  style={{
                    border: "1px solid var(--color-border)",
                    backgroundColor: "var(--color-bg-card)",
                    boxShadow: "var(--shadow-sm)",
                    borderColor: "var(--color-border)",
                  }}
                >
                  {ENGINEERING_FOCUS.map(({ icon: Icon, title, description }) => (
                    <div
                      key={title}
                      className="flex items-start gap-4 py-5 first:pt-5 last:pb-5"
                      style={{ borderColor: "var(--color-border)" }}
                    >
                      <div className="icon-tile-3d mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                        <Icon
                          className="h-5 w-5"
                          aria-hidden="true"
                          style={{ color: "var(--color-accent)" }}
                        />
                      </div>
                      <div>
                        <h3
                          className="text-base font-semibold sm:text-lg"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {title}
                        </h3>
                        <p
                          className="mt-1.5 text-[15px] leading-[1.68] sm:text-base"
                          style={{ color: "var(--color-text-secondary)" }}
                        >
                          {description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Tilt3DCard>
            </BlurFade>

            {/* Compact Target Opportunities Strip */}
            <BlurFade delay={BLUR_FADE_DELAY * 3}>
              <div className="pt-1">
                <p
                  className="mb-3 font-mono text-xs uppercase tracking-wider"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Open To Opportunities In
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-full px-3 py-1 text-xs font-medium"
                      style={{
                        border: "1px solid var(--color-accent-border)",
                        backgroundColor: "var(--color-accent-muted)",
                        color: "var(--color-accent)",
                      }}
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </BlurFade>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
