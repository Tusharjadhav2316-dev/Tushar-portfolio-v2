"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export interface ScreenshotItem {
  src: string;
  alt: string;
  label: string;
}

interface ScreenshotGalleryProps {
  title?: string;
  subtitle?: string;
  screenshots: ScreenshotItem[];
}

export function ScreenshotGallery({
  title = "Live Application Screenshots",
  subtitle = "Genuine application captures from Playwright Chromium sessions running against FastAPI and PostgreSQL.",
  screenshots,
}: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length
    );
  }, [screenshots.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % screenshots.length
    );
  }, [screenshots.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activeItem = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <section aria-labelledby="screenshots-heading">
      <h2
        id="screenshots-heading"
        className="font-mono text-xs uppercase tracking-[0.16em]"
        style={{ color: "var(--color-accent)" }}
      >
        {title}
      </h2>
      <p
        className="mt-2 text-sm"
        style={{ color: "var(--color-text-muted)" }}
      >
        {subtitle}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {screenshots.map(({ src, alt, label }, index) => (
          <figure
            key={src}
            className="card-surface card-subtle-hover group overflow-hidden rounded-xl"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Inspect full screenshot: ${label}`}
              className="relative block w-full cursor-pointer overflow-hidden text-left"
              style={{ backgroundColor: "var(--color-bg-secondary)" }}
            >
              <Image
                src={src}
                alt={alt}
                width={800}
                height={500}
                sizes="(max-width: 640px) 100vw, 440px"
                className="w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                style={{ aspectRatio: "16/10" }}
                loading="lazy"
              />
              <span
                className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                style={{
                  backgroundColor: "var(--glass-bg)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text-primary)",
                }}
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                View
              </span>
            </button>
            <figcaption
              className="flex items-center justify-between px-3.5 py-2.5 text-xs font-medium"
              style={{
                borderTop: "1px solid var(--color-border)",
                backgroundColor: "var(--color-bg-card)",
                color: "var(--color-text-secondary)",
              }}
            >
              <span>{label}</span>
              <span className="font-mono text-[10px]" style={{ color: "var(--color-text-muted)" }}>
                {String(index + 1).padStart(2, "0")} / {String(screenshots.length).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox dialog */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot preview: ${activeItem.label}`}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl"
            style={{
              backgroundColor: "var(--color-bg-card)",
              border: "1px solid var(--color-border)",
              boxShadow: "var(--shadow-lg)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ borderBottom: "1px solid var(--color-border)" }}
            >
              <div>
                <p className="text-sm font-semibold" style={{ color: "var(--color-text-primary)" }}>
                  {activeItem.label}
                </p>
                <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                  {activeItem.alt}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close screenshot preview"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition-colors"
                style={{
                  border: "1px solid var(--color-border)",
                  backgroundColor: "var(--color-bg-secondary)",
                  color: "var(--color-text-primary)",
                }}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative flex max-h-[75vh] items-center justify-center overflow-auto p-3"
              style={{ backgroundColor: "var(--color-bg-secondary)" }}
            >
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                width={1280}
                height={800}
                className="max-h-[70vh] w-auto rounded-lg object-contain"
              />
            </div>

            <div
              className="flex items-center justify-between px-4 py-2.5"
              style={{ borderTop: "1px solid var(--color-border)" }}
            >
              <button
                type="button"
                onClick={showPrev}
                className="btn-secondary-token inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </button>
              <span className="font-mono text-xs" style={{ color: "var(--color-text-muted)" }}>
                {activeIndex + 1} / {screenshots.length}
              </span>
              <button
                type="button"
                onClick={showNext}
                className="btn-secondary-token inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
