"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ShowMoreGrid from "./ShowMoreGrid";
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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    if (!selectedCertificate) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCertificate(null);
      if (event.key !== "Tab") return;

      const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      const firstElement = focusableElements?.[0];
      const lastElement = focusableElements?.[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        event.preventDefault();
        closeButtonRef.current?.focus();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      previousFocus?.focus();
    };
  }, [selectedCertificate]);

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

        <ShowMoreGrid
          itemLabel="Certifications"
          className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {certificates.map(certificate => (
            <CertificateCard
              key={certificate.title}
              certificate={certificate}
              onPreview={() => setSelectedCertificate(certificate)}
            />
          ))}
        </ShowMoreGrid>
      </section>

      {selectedCertificate && portalRoot && createPortal(
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCertificate.title} certificate preview`}
          tabIndex={-1}
          onClick={event => {
            if (event.target === event.currentTarget) setSelectedCertificate(null);
          }}
          className="certificate-overlay fixed inset-0 z-[100] flex items-center justify-center overscroll-contain p-4"
        >
          <button
            ref={closeButtonRef}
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
}: {
  certificate: CertificationCardData;
  onPreview: () => void;
}) {
  return (
    <article className="surface-card flex h-full min-w-0 flex-col p-4 sm:p-5">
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
          sizes="(min-width: 1280px) 370px, (min-width: 1024px) 30vw, (min-width: 768px) 47vw, 100vw"
          className="object-contain"
        />
      </button>

      <div className="flex min-w-0 flex-1 flex-col items-start">
        <h3 className="mt-4 w-full break-words text-base font-semibold leading-snug text-pretty">
          {certificate.title}
        </h3>

        <div className="mt-3 flex w-full min-w-0 flex-col gap-1">
          <span className="w-full break-words text-sm font-medium">
            {certificate.issuer}
          </span>
          <time className="mono-label">{certificate.date}</time>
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
