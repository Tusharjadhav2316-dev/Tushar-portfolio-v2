import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { Tilt3DCard } from "@/components/ui/tilt-3d-card";
import { CERTIFICATIONS } from "@/data/portfolio-data";
import { Award } from "lucide-react";

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="max-w-2xl">
            <p
              className="font-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: "var(--color-accent)" }}
            >
              Certifications &amp; Programs
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-text-primary)" }}
            >
              Programs, training &amp; learning credentials
            </h2>
            <p
              className="mt-3 text-base leading-[1.7] sm:text-[17px]"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Structured leadership, cloud, and programming coursework completed alongside
              degree studies. Displayed as learning credentials without fabricated IDs.
            </p>
          </div>
        </BlurFade>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <BlurFade key={cert.id} delay={BLUR_FADE_DELAY * (1 + index * 0.5)}>
              <Tilt3DCard maxTilt={3.5} className="h-full rounded-[12px]">
                <article className="card-surface card-subtle-hover flex h-full flex-col justify-between rounded-[12px] p-5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="icon-tile-3d inline-flex h-9 w-9 items-center justify-center rounded-lg font-mono text-xs font-bold"
                        style={{ color: "var(--color-accent)" }}
                      >
                        {cert.shortIssuerCode}
                      </span>
                    <span
                      className="font-mono text-[11px]"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {cert.date ?? "Coursework Credential"}
                    </span>
                  </div>

                  <h3
                    className="mt-4 text-base font-semibold"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {cert.title}
                  </h3>
                  <p
                    className="mt-1 text-xs font-medium"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {cert.issuer}
                  </p>
                  {cert.program && (
                    <p
                      className="mt-0.5 text-xs"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {cert.program}
                    </p>
                  )}
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {cert.notes}
                  </p>
                </div>

                <div
                  className="mt-4 flex items-center justify-between gap-2 pt-3 text-[11px]"
                  style={{
                    borderTop: "1px solid var(--color-border)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Award
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                      style={{ color: "var(--color-accent)" }}
                    />
                    <span>{cert.category}</span>
                  </span>
                </div>
                </article>
              </Tilt3DCard>
            </BlurFade>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
