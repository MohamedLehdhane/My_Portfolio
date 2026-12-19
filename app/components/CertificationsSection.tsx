"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import ShowMoreGrid from "./ShowMoreGrid";
import SectionHeader, { SECTION_WRAPPER_CLASS } from "./SectionHeader";
import { useLanguage } from "../i18n/LanguageProvider";
import type { Dictionary } from "../i18n/LanguageProvider";

const subscribeToPortal = () => () => {};
const getPortalRoot = () => document.body;
const getServerPortalRoot = () => null;

export type CertificationCardData = {
  image: string;
  pdf: string;
  url?: string;
};

export default function CertificationsSection({
  certificates,
}: {
  certificates: readonly CertificationCardData[];
}) {
  const { dictionary, formatDate } = useLanguage();
  const [selectedCertificateIndex, setSelectedCertificateIndex] = useState<number | null>(null);
  const portalRoot = useSyncExternalStore(
    subscribeToPortal,
    getPortalRoot,
    getServerPortalRoot,
  );
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selectedCertificate = selectedCertificateIndex === null
    ? null
    : {
        asset: certificates[selectedCertificateIndex],
        content: dictionary.certifications.items[selectedCertificateIndex],
      };

  useEffect(() => {
    if (selectedCertificateIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCertificateIndex(null);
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
  }, [selectedCertificateIndex]);

  return (
    <>
      <section
        id="certifications"
        className={SECTION_WRAPPER_CLASS}
      >
        <SectionHeader
          title={dictionary.certifications.title}
          subtitle={dictionary.certifications.subtitle}
        />

        <ShowMoreGrid
          buttonLabel={dictionary.certifications.showMoreButton}
          className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {certificates.map((certificate, index) => (
            <CertificateCard
              key={index}
              certificate={certificate}
              content={dictionary.certifications.items[index]}
              onPreview={() => setSelectedCertificateIndex(index)}
              formatDate={formatDate}
              labels={dictionary.certifications}
            />
          ))}
        </ShowMoreGrid>
      </section>

      {selectedCertificate && portalRoot && createPortal(
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={dictionary.certifications.preview.replace("{title}", selectedCertificate.content.title)}
          tabIndex={-1}
          onClick={event => {
            if (event.target === event.currentTarget) setSelectedCertificateIndex(null);
          }}
          className="certificate-overlay fixed inset-0 z-[100] flex items-center justify-center overscroll-contain p-4"
        >
          <button
            ref={closeButtonRef}
            type="button"
            aria-label={dictionary.certifications.closePreview}
            onClick={() => setSelectedCertificateIndex(null)}
            className="icon-button absolute right-4 top-4 z-10"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
          <div className="relative h-[90vh] w-[90vw]">
            <Image
              src={selectedCertificate.asset.image}
              alt={dictionary.certifications.certificateAlt.replace("{title}", selectedCertificate.content.title)}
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
  content,
  onPreview,
  formatDate,
  labels,
}: {
  certificate: CertificationCardData;
  content: Dictionary["certifications"]["items"][number];
  onPreview: () => void;
  formatDate: (date: string | Date, options: Intl.DateTimeFormatOptions) => string;
  labels: Dictionary["certifications"];
}) {
  return (
    <article className="surface-card flex h-full min-w-0 flex-col p-4 sm:p-5">
      <button
        type="button"
        aria-label={labels.openPreview.replace("{title}", content.title)}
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
          {content.title}
        </h3>

        <div className="mt-3 flex w-full min-w-0 flex-col gap-1">
          <span className="w-full break-words text-sm font-medium">
            {content.issuer}
          </span>
          <time dateTime={content.date} className="mono-label">
            {formatDate(content.date, {
              month: "short",
              day: "numeric",
              year: "numeric",
              timeZone: "UTC",
            })}
          </time>
        </div>

        <a
          href={certificate.url ?? certificate.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="button-secondary mt-auto w-full"
        >
          {labels.viewCredential} <span aria-hidden="true" className="ml-1">↗</span>
        </a>
      </div>
    </article>
  );
}
