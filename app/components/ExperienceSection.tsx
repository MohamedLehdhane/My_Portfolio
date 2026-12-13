"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { useRef, useState } from "react";
import SectionHeader, { SECTION_WRAPPER_CLASS } from "./SectionHeader";
import { useTimelineProgress } from "./useTimelineProgress";

type ExperienceEntry = {
  dates: string;
  role: string;
  company: string;
  location: string;
  highlights: readonly string[];
  technologies: readonly string[];
};

const EXPERIENCES: readonly ExperienceEntry[] = [
  {
    dates: "Apr 2026 – May 2026",
    role: "Software Engineering Intern (Full-Stack)",
    company: "OCP Group",
    location: "Laâyoune",
    highlights: [
      "Built SafeFlow HSE, a platform for HSE incident management, as my end-of-studies internship",
      "Led requirements analysis, design, development, testing and deployment",
      "Paid particular attention to access control and data integrity",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "Socket.IO", "Tailwind CSS"],
  },
  {
    dates: "May 2025",
    role: "Web Developer Intern",
    company: "OCP Group",
    location: "Laâyoune",
    highlights: [
      "Designed and developed a web application for tire fleet management",
      "Covered requirements analysis, design, development and testing",
      "Handled database integration",
    ],
    technologies: ["Laravel", "Bootstrap", "MySQL"],
  },
  {
    dates: "Jun 2024",
    role: "IT Infrastructure Intern",
    company: "OCP Group",
    location: "Laâyoune",
    highlights: [
      "Observation internship within the IT department",
      "Observed the application development lifecycle and IT operations",
      "Learned how information systems support industrial business processes",
    ],
    technologies: ["VB.NET", "MySQL"],
  },
];

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { progress, activeIndex } = useTimelineProgress(
    timelineRef,
    EXPERIENCES.length,
  );

  return (
    <section id="experience" className={SECTION_WRAPPER_CLASS}>
      <SectionHeader
        title="Professional Experience"
        subtitle="Internships at OCP Phosboucraâ, from IT observation to full-stack development."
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
              key={entry.dates}
              entry={entry}
              index={index}
              isActive={index <= activeIndex}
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
}: {
  entry: ExperienceEntry;
  index: number;
  isActive: boolean;
}) {
  const isLeft = index % 2 === 0;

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
          {entry.dates}
        </time>

        <h3 className="text-base font-medium leading-snug sm:text-lg">{entry.role}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-sm font-medium">{entry.company}</p>
          <p className="inline-flex items-center gap-1 text-xs text-muted">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
            {entry.location}
          </p>
        </div>

        <ul className="mt-4 space-y-2">
          {entry.highlights.map(highlight => (
            <li key={highlight} className="flex items-start gap-2 text-sm leading-relaxed text-muted">
              <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <ul aria-label="Technologies used" className="mt-4 flex flex-wrap gap-2">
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
          <ExperienceLogo />
        </div>
      </div>

      <time
        aria-hidden="true"
        className={`hidden text-sm font-medium text-muted md:row-start-1 md:block ${
          isLeft ? "md:col-start-3 md:pl-3" : "md:col-start-1 md:pr-3 md:text-right"
        }`}
      >
        {entry.dates}
      </time>
    </li>
  );
}

function ExperienceLogo() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span role="img" aria-label="OCP Group logo unavailable" className="grid h-full w-full place-items-center text-[10px] font-black text-white">
        OCP
      </span>
    );
  }

  return (
    <Image
      src="/ocp_logo.jpg"
      alt="OCP Group logo"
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
