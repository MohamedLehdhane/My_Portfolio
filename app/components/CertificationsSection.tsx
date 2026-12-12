"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import SectionHeader, { SECTION_WRAPPER_CLASS } from "./SectionHeader";

export type CertificationCardData = {
  title: string;
  issuer: string;
  date: string;
  image: string;
  pdf: string;
  url?: string;
};

export default function CertificationsSection({
  certificates,
}: {
  certificates: readonly CertificationCardData[];
}) {
  const [selectedCertificate, setSelectedCertificate] = useState<CertificationCardData | null>(null);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoveringCard, setIsHoveringCard] = useState(false);
  const [isFocusedInCarousel, setIsFocusedInCarousel] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [loopWidth, setLoopWidth] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(query.matches);

    updatePreference();
    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  const updateScrollState = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    setCanScrollPrev(viewport.scrollLeft > 1);
    setCanScrollNext(viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstSet = track?.firstElementChild;
    if (!viewport || !track || !firstSet) return;

    const updateMeasurements = () => {
      updateScrollState();
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      setLoopWidth(firstSet.getBoundingClientRect().width + gap);
    };

    updateMeasurements();
    viewport.addEventListener("scroll", updateScrollState, { passive: true });
    const observer = new ResizeObserver(updateMeasurements);
    observer.observe(viewport);
    observer.observe(track);

    return () => {
      viewport.removeEventListener("scroll", updateScrollState);
      observer.disconnect();
    };
  }, [certificates.length, updateScrollState]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (
      !viewport ||
      loopWidth === 0 ||
      certificates.length < 2 ||
      isPaused ||
      isHoveringCard ||
      isFocusedInCarousel ||
      prefersReducedMotion
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      viewport.scrollLeft += 2.8;
      if (viewport.scrollLeft >= loopWidth) {
        viewport.scrollLeft -= loopWidth;
      }
    }, 80);

    return () => window.clearInterval(interval);
  }, [certificates.length, isFocusedInCarousel, isHoveringCard, isPaused, loopWidth, prefersReducedMotion]);

  useEffect(() => {
    if (!selectedCertificate) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCertificate(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedCertificate]);

  const moveCertificates = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstCard = track?.querySelector("article");
    if (!viewport || !track || !firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = cardWidth + gap;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    const nextScrollLeft = Math.max(0, Math.min(maxScroll, viewport.scrollLeft + direction * step));

    viewport.scrollTo({ left: nextScrollLeft, behavior: "auto" });
    updateScrollState();
  };

  return (
    <>
      <section
        id="certifications"
        className={SECTION_WRAPPER_CLASS}
      >
        <SectionHeader
          title="Certifications"
          subtitle="Courses I've completed in cybersecurity, networking and programming."
        />

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className="mono-label">
              {isPaused || prefersReducedMotion ? "Carousel paused" : "Auto-scrolling"}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={isPaused ? "Play certifications carousel" : "Pause certifications carousel"}
                aria-pressed={isPaused || prefersReducedMotion}
                disabled={prefersReducedMotion}
                onClick={() => setIsPaused(paused => !paused)}
                className="button-secondary gap-2"
              >
                {isPaused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
                {isPaused ? "Play" : prefersReducedMotion ? "Paused" : "Pause"}
              </button>
              <button
                type="button"
                aria-label="Previous certifications"
                disabled={!canScrollPrev}
                onClick={() => moveCertificates(-1)}
                className="icon-button disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next certifications"
                disabled={!canScrollNext}
                onClick={() => moveCertificates(1)}
                className="icon-button disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div
            ref={viewportRef}
            className="certifications-scroll-viewport overflow-x-auto overflow-y-hidden"
            role="region"
            aria-label="Certifications carousel"
            aria-roledescription="carousel"
            onFocusCapture={() => setIsFocusedInCarousel(true)}
            onBlurCapture={event => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setIsFocusedInCarousel(false);
              }
            }}
          >
            <div ref={trackRef} className="flex w-max gap-5">
              {[false, true].map(duplicate => (
                <div
                  key={duplicate ? "duplicate" : "original"}
                  className="flex w-max gap-5"
                  aria-hidden={duplicate || undefined}
                  inert={duplicate}
                >
                  {certificates.map(certificate => (
                    <CertificateCard
                      key={`${duplicate ? "duplicate-" : ""}${certificate.title}`}
                      certificate={certificate}
                      onPreview={() => setSelectedCertificate(certificate)}
                      onHoverChange={setIsHoveringCard}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {selectedCertificate && portalRoot && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCertificate.title} certificate preview`}
          onClick={event => {
            if (event.target === event.currentTarget) setSelectedCertificate(null);
          }}
          className="certificate-overlay fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close certificate preview"
            onClick={() => setSelectedCertificate(null)}
            className="icon-button absolute right-4 top-4 z-10"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
          <div className="relative h-[90vh] w-[90vw]">
            <Image
              src={selectedCertificate.image}
              alt={`${selectedCertificate.title} certificate`}
              fill
              unoptimized
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>,
        portalRoot,
      )}
    </>
  );
}

function CertificateCard({
  certificate,
  onPreview,
  onHoverChange,
}: {
  certificate: CertificationCardData;
  onPreview: () => void;
  onHoverChange: (hovering: boolean) => void;
}) {
  return (
    <article
      onPointerEnter={event => {
        if (event.pointerType === "mouse") onHoverChange(true);
      }}
      onPointerLeave={() => onHoverChange(false)}
      className="surface-card flex h-[350px] w-[80vw] max-w-[340px] flex-none flex-col p-3"
    >
      <button
        type="button"
        aria-label={`Open ${certificate.title} certificate preview`}
        onClick={onPreview}
        className="certificate-image-frame relative flex aspect-[69/50] w-full flex-none cursor-zoom-in overflow-hidden rounded-xl border border-[var(--border)]"
      >
        <Image
          src={certificate.image}
          alt=""
          fill
          unoptimized
          sizes="(min-width: 425px) 340px, 80vw"
          className="object-contain"
        />
      </button>

      <div className="flex min-h-0 flex-1 flex-col items-start">
        <h3 className="mt-3 line-clamp-2 w-full text-sm font-medium leading-snug">
          {certificate.title}
        </h3>

        <div className="mt-2 flex w-full min-w-0 flex-col">
          <span className="w-full break-words text-xs font-medium">
            {certificate.issuer}
          </span>
          <time className="mono-label mt-1">{certificate.date}</time>
        </div>

        <a
          href={certificate.url ?? certificate.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="button-secondary mt-auto w-full"
        >
          View credential <span aria-hidden="true" className="ml-1">↗</span>
        </a>
      </div>
    </article>
  );
}
