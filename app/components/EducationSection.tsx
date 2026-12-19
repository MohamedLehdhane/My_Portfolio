"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import SectionHeader, { SECTION_WRAPPER_CLASS } from "./SectionHeader";
import { useTimelineProgress } from "./useTimelineProgress";
import { useLanguage } from "../i18n/LanguageProvider";
import type { Dictionary } from "../i18n/LanguageProvider";

type EducationEntry = {
  startYear: string;
  endYear: string;
  inProgress?: boolean;
  logo: string;
  abbreviation: string;
};

const EDUCATION: readonly EducationEntry[] = [
  {
    startYear: "2026",
    endYear: "2029",
    inProgress: true,
    logo: "/EducationLogos/ENSA.webp",
    abbreviation: "ENSAJ",
  },
  {
    startYear: "2025",
    endYear: "2026",
    logo: "/EducationLogos/FSTS.webp",
    abbreviation: "FST",
  },
  {
    startYear: "2023",
    endYear: "2025",
    logo: "/EducationLogos/BTS.webp",
    abbreviation: "BTS",
  },
];

export default function EducationSection() {
  const { dictionary, formatDate } = useLanguage();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { progress, activeIndex } = useTimelineProgress(
    timelineRef,
    EDUCATION.length,
  );

  return (
    <section id="education" className={SECTION_WRAPPER_CLASS}>
      <SectionHeader
        title={dictionary.education.title}
        subtitle={dictionary.education.subtitle}
      />

      <div ref={timelineRef} className="relative">
        <div aria-hidden="true" className="timeline-track absolute bottom-6 left-[19px] top-6 w-px md:left-1/2">
          <div
            className="timeline-progress absolute left-0 top-0 w-full"
            style={{ transform: `scaleY(${progress})` }}
          />
        </div>
        <ol className="relative grid gap-y-10 md:gap-y-14">
          {EDUCATION.map((entry, index) => (
            <EducationTimelineItem
              key={entry.startYear}
              entry={entry}
              index={index}
              isActive={index <= activeIndex}
              content={dictionary.education.entries[index]}
              status={entry.inProgress ? dictionary.education.inProgress : undefined}
              relatedSkillsLabel={dictionary.education.relatedSkills}
              formatDate={formatDate}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

function EducationTimelineItem({
  entry,
  index,
  isActive,
  content,
  status,
  relatedSkillsLabel,
  formatDate,
}: {
  entry: EducationEntry;
  index: number;
  isActive: boolean;
  content: Dictionary["education"]["entries"][number];
  status?: string;
  relatedSkillsLabel: string;
  formatDate: (date: string | Date, options: Intl.DateTimeFormatOptions) => string;
}) {
  const isLeft = index % 2 === 0;
  const dates = `${formatDate(`${entry.startYear}-01-01`, { year: "numeric", timeZone: "UTC" })} – ${formatDate(`${entry.endYear}-01-01`, { year: "numeric", timeZone: "UTC" })}`;

  return (
    <li
      className="relative grid grid-cols-[40px_minmax(0,1fr)] items-center gap-x-4 md:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] md:gap-x-5"
    >
      <article
        className={`surface-card timeline-card col-start-2 row-start-1 p-5 sm:p-6 ${
          isActive ? "timeline-card-active" : ""
        } ${
          isLeft ? "md:col-start-1" : "md:col-start-3"
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="mono-label">{dates}</span>
          <span className="mono-label">
            #{String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {status && (
          <span className="tag mb-3">
            {status}
          </span>
        )}

        <h3 className="text-base font-medium leading-snug sm:text-lg">{content.degree}</h3>
        <p className="mt-2 text-sm font-medium leading-relaxed">{content.school}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{content.description}</p>

        {content.tags.length > 0 && (
          <ul aria-label={relatedSkillsLabel} className="mt-4 flex flex-wrap gap-2">
            {content.tags.map(tag => (
              <li
                key={tag}
                className="tag"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </article>

      <div className="z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
        <div
          data-timeline-marker
          className={`education-logo timeline-logo grid h-12 w-12 flex-none aspect-square place-items-center rounded-full border border-[var(--border)] ${
            isActive ? "is-active" : ""
          }`}
        >
          <EducationLogo
            entry={entry}
            alt={content.logoAlt}
            unavailableLabel={content.logoUnavailable}
          />
        </div>
      </div>

      <p
        aria-hidden="true"
        className={`hidden text-sm font-medium text-muted md:row-start-1 md:block ${
          isLeft ? "md:col-start-3 md:pl-3" : "md:col-start-1 md:pr-3 md:text-right"
        }`}
      >
        {dates}
      </p>
    </li>
  );
}

function EducationLogo({
  entry,
  alt,
  unavailableLabel,
}: {
  entry: EducationEntry;
  alt: string;
  unavailableLabel: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span
        role="img"
        aria-label={unavailableLabel}
        className="mono-label text-[9px]"
      >
        {entry.abbreviation}
      </span>
    );
  }

  return (
    <Image
      src={entry.logo}
      alt={alt}
      width={38}
      height={38}
      className="h-[38px] w-[38px] rounded-full object-contain"
      onError={() => {
        console.error(`Education logo failed to load: ${entry.logo}`);
        setHasError(true);
      }}
    />
  );
}
