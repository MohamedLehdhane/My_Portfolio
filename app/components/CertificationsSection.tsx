"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { PointerEvent } from "react";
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
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPortalRoot(document.body);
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
    if (!viewport || !track) return;

    updateScrollState();
    viewport.addEventListener("scroll", updateScrollState, { passive: true });
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(viewport);
    observer.observe(track);

    return () => {
      viewport.removeEventListener("scroll", updateScrollState);
      observer.disconnect();
    };
  }, [certificates.length, updateScrollState]);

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
        className={`${SECTION_WRAPPER_CLASS} relative left-1/2 w-screen -translate-x-1/2`}
      >
        <SectionHeader
          title="Certifications"
          subtitle="Courses I've completed in cybersecurity, networking and programming."
        />

        <div className="relative py-20">
          <button
            type="button"
            aria-label="Previous certifications"
            disabled={!canScrollPrev}
            onClick={() => moveCertificates(-1)}
            className="absolute left-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-cyan-100/15 bg-[#080b14]/75 text-cyan-100/70 shadow-lg backdrop-blur transition-all hover:border-cyan-300/40 hover:text-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-cyan-100/15 disabled:hover:text-cyan-100/70"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next certifications"
            disabled={!canScrollNext}
            onClick={() => moveCertificates(1)}
            className="absolute right-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-cyan-100/15 bg-[#080b14]/75 text-cyan-100/70 shadow-lg backdrop-blur transition-all hover:border-cyan-300/40 hover:text-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-cyan-100/15 disabled:hover:text-cyan-100/70"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
          <div
            ref={viewportRef}
            className="certifications-scroll-viewport overflow-x-auto overflow-y-hidden"
          >
            <div ref={trackRef} className="flex w-max gap-6 px-6">
              {certificates.map(certificate => (
                <CertificateCard
                  key={certificate.title}
                  certificate={certificate}
                  onPreview={() => setSelectedCertificate(certificate)}
                />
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#02040b]/90 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            aria-label="Close certificate preview"
            onClick={() => setSelectedCertificate(null)}
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-cyan-100/15 bg-[#080b14]/75 text-cyan-100/70 transition-all hover:border-cyan-300/40 hover:text-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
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
}: {
  certificate: CertificationCardData;
  onPreview: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(query.matches);

    updatePreference();
    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  const handlePointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") {
      setIsHovered(true);
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (
      event.pointerType !== "mouse" ||
      prefersReducedMotion ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width;
    const vertical = (event.clientY - bounds.top) / bounds.height;

    setTilt({
      x: (0.5 - vertical) * 12,
      y: (horizontal - 0.5) * 12,
    });
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <article
      style={{
        transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered && !prefersReducedMotion ? 1.02 : 1})`,
      }}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group flex h-[calc(58vw+118px)] max-h-[350px] w-[80vw] max-w-[340px] flex-none flex-col rounded-[20px] border border-cyan-100/10 bg-[#0a0a1a]/85 p-[10px] shadow-[0_12px_36px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-300 ease-out motion-reduce:transition-none hover:border-fuchsia-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.14),0_0_38px_rgba(232,121,249,0.12)]"
    >
      <button
        type="button"
        aria-label={`Open ${certificate.title} certificate preview`}
        onClick={onPreview}
        className="group/media relative flex aspect-[69/50] w-full flex-none cursor-zoom-in overflow-hidden rounded-xl border border-cyan-400/15 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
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

      <div className="flex flex-none flex-col items-center text-center">
        <h3 className="mt-0.5 line-clamp-2 w-full text-[15px] font-bold leading-[18px] text-white">
          {certificate.title}
        </h3>

        <div className="mt-0.5 flex w-full flex-col items-center">
          <span className="w-full break-words text-xs font-semibold text-cyan-300">
            {certificate.issuer}
          </span>
          <time className="mt-0.5 text-xs text-slate-300/70">{certificate.date}</time>
        </div>

        <a
          href={certificate.url ?? certificate.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-0.5 w-full rounded-full border border-cyan-100/15 bg-[#080b14]/75 px-4 py-2 text-center text-xs font-bold text-cyan-100/70 transition-all hover:border-cyan-300/40 hover:text-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
        >
          SEE CREDENTIAL <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
