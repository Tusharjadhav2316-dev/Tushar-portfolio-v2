import React from "react";
import { Award } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { BLUR_FADE_DELAY, BlurFade } from "@/components/magicui/blur-fade";
import { CERTIFICATIONS } from "@/data/portfolio-data";

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-16 sm:py-20">
      <PageContainer size="lg">
        <BlurFade delay={BLUR_FADE_DELAY * 0}>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#60A5FA]">
              Certifications
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Verified programs &amp; credentials
            </h2>
          </div>
        </BlurFade>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <BlurFade
              key={cert.id}
              delay={BLUR_FADE_DELAY * (1 + index * 0.5)}
            >
              <article className="flex h-full flex-col justify-between rounded-[12px] border border-white/[0.08] bg-[#111827] p-5 transition-colors duration-200 hover:border-white/[0.16]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#3B82F6]/25 bg-[#3B82F6]/10 font-mono text-xs font-bold text-[#60A5FA]">
                      {cert.shortIssuerCode}
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B]">
                      {cert.date ?? cert.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-[#F8FAFC]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#60A5FA]">
                    {cert.issuer}
                  </p>
                  {cert.program && (
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {cert.program}
                    </p>
                  )}
                  <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                    {cert.notes}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 border-t border-white/[0.06] pt-3 text-[11px] text-[#64748B]">
                  <Award className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
                  <span>{cert.category}</span>
                </div>
              </article>
            </BlurFade>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
