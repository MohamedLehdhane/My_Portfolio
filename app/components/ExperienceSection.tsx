"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { useRef, useState } from "react";
import SectionHeader, { SECTION_WRAPPER_CLASS } from "./SectionHeader";
import { useTimelineProgress } from "./useTimelineProgress";
import { useLanguage } from "../i18n/LanguageProvider";
import type { Dictionary } from "../i18n/LanguageProvider";

type ExperienceEntry = {
  dateStart: string;
  dateEnd: string;
  technologies: readonly string[];
};

const EXPERIENCES: readonly ExperienceEntry[] = [
  {
    dateStart: "2026-04-01",
    dateEnd: "2026-05-01",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "Socket.IO", "Tailwind CSS"],
  },
  {
    dateStart: "2025-05-01",
    dateEnd: "2025-05-01",
    technologies: ["Laravel", "Bootstrap", "MySQL"],
  },
  {
    dateStart: "2024-06-01",
    dateEnd: "2024-06-01",
    technologies: ["VB.NET", "MySQL"],
  },
];

export default function ExperienceSection() {
  const { dictionary, formatDate } = useLanguage();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { progress, activeIndex } = useTimelineProgress(
    timelineRef,
    EXPERIENCES.length,
  );

  return (
    <section id="experience" className={SECTION_WRAPPER_CLASS}>
      <SectionHeader
        title={dictionary.experience.title}
        subtitle={dictionary.experience.subtitle}
      />

      <div ref={timelineRef} className="relative">
        <div aria-hidden="true" className="timeline-track absolute bottom-6 left-[19px] top-6 w-px md:left-1/2">
          <div
            className="timeline-progress absolute left-0 top-0 w-full"
            style={{ transform: `scaleY(${progress})` }}
          />
        </div>
        <ol className="relative grid gap-y-10 md:gap-y-14">
          {EXPERIENCES.map((entry, index) => (
            <ExperienceTimelineItem
              key={entry.dateStart}
              entry={entry}
              index={index}
              isActive={index <= activeIndex}
              content={dictionary.experience.entries[index]}
              technologiesLabel={dictionary.experience.technologies}
              logoAlt={dictionary.experience.logoAlt}
              logoUnavailableLabel={dictionary.experience.logoUnavailable}
              formatDate={formatDate}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

function ExperienceTimelineItem({
  entry,
  index,
  isActive,
  content,
  technologiesLabel,
  logoAlt,
  logoUnavailableLabel,
  formatDate,
}: {
  entry: ExperienceEntry;
  index: number;
  isActive: boolean;
  content: Dictionary["experience"]["entries"][number];
  technologiesLabel: string;
  logoAlt: string;
  logoUnavailableLabel: string;
  formatDate: (date: string | Date, options: Intl.DateTimeFormatOptions) => string;
}) {
  const isLeft = index % 2 === 0;
  const dateOptions: Intl.DateTimeFormatOptions = {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  };
  const start = formatDate(entry.dateStart, dateOptions);
  const end = formatDate(entry.dateEnd, dateOptions);
  const dates = start === end ? start : `${start} – ${end}`;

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
        <time className="mono-label mb-3 block md:hidden">
          {dates}
        </time>

        <h3 className="text-base font-medium leading-snug sm:text-lg">{content.role}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-sm font-medium">{content.company}</p>
          <p className="inline-flex items-center gap-1 text-xs text-muted">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
            {content.location}
          </p>
        </div>

        <ul className="mt-4 space-y-2">
          {content.highlights.map(highlight => (
            <li key={highlight} className="flex items-start gap-2 text-sm leading-relaxed text-muted">
              <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <ul aria-label={technologiesLabel} className="mt-4 flex flex-wrap gap-2">
          {entry.technologies.map(technology => (
            <li
              key={technology}
              className="tag"
            >
              {technology}
            </li>
          ))}
        </ul>
      </article>

      <div className="z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
        <div
          data-timeline-marker
          className={`timeline-logo z-10 col-start-1 row-start-1 grid h-12 w-12 flex-none aspect-square place-items-center rounded-full border border-[var(--border)] bg-[var(--text-primary)] md:col-start-2 ${
            isActive ? "is-active" : ""
          }`}
        >
          <ExperienceLogo
            alt={logoAlt}
            unavailableLabel={logoUnavailableLabel}
          />
        </div>
      </div>

      <time
        aria-hidden="true"
        className={`hidden text-sm font-medium text-muted md:row-start-1 md:block ${
          isLeft ? "md:col-start-3 md:pl-3" : "md:col-start-1 md:pr-3 md:text-right"
        }`}
      >
        {dates}
      </time>
    </li>
  );
}

function ExperienceLogo({
  alt,
  unavailableLabel,
}: {
  alt: string;
  unavailableLabel: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span role="img" aria-label={unavailableLabel} className="grid h-full w-full place-items-center text-[10px] font-black text-white">
        OCP
      </span>
    );
  }

  return (
    <Image
      src="/ocp_logo.jpg"
      alt={alt}
      width={48}
      height={48}
      unoptimized
      className="h-full w-full rounded-full object-cover"
      onError={() => {
        console.error("Experience logo failed to load: /ocp_logo.jpg");
        setHasError(true);
      }}
    />
  );
}
