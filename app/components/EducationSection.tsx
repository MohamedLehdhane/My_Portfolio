"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import SectionHeader, { SECTION_WRAPPER_CLASS } from "./SectionHeader";

type EducationEntry = {
  dates: string;
  status?: string;
  degree: string;
  school: string;
  description: string;
  tags: string[];
  logo: string;
  logoAlt: string;
  abbreviation: string;
};

const EDUCATION: EducationEntry[] = [
  {
    dates: "2026 → 2029",
    status: "IN PROGRESS",
    degree: "State Engineer Diploma, Cybersecurity & Digital Trust",
    school: "École Nationale des Sciences Appliquées d'El Jadida (ENSAJ)",
    description: "Engineering training focused on cybersecurity and digital trust.",
    tags: [],
    logo: "/EducationLogos/ENSA.webp",
    logoAlt: "ENSAJ logo",
    abbreviation: "ENSAJ",
  },
  {
    dates: "2025 → 2026",
    degree: "Bachelor's in Science and Technology, Information Systems and Digital Transformation",
    school: "FST Settat",
    description: "Studies in information systems and digital transformation.",
    tags: ["Java", "Web Development"],
    logo: "/EducationLogos/FSTS.webp",
    logoAlt: "FST Settat logo",
    abbreviation: "FST",
  },
  {
    dates: "2023 → 2025",
    degree: "BTS, Information Systems Development",
    school: "Brevet de Technicien Supérieur",
    description: "Training in information systems development.",
    tags: ["Linux", ".NET Framework"],
    logo: "/EducationLogos/BTS.webp",
    logoAlt: "BTS logo",
    abbreviation: "BTS",
  },
];

export default function EducationSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let animationFrame = 0;
    const updateProgress = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(() => {
        const bounds = timeline.getBoundingClientRect();
        const nextProgress = Math.max(
          0,
          Math.min(1, (window.innerHeight * 0.72 - bounds.top) / bounds.height),
        );
        setProgress(current => Math.abs(current - nextProgress) < 0.005 ? current : nextProgress);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section id="education" className={SECTION_WRAPPER_CLASS}>
      <SectionHeader
        title="Education"
        subtitle="An academic path from information systems to cybersecurity and digital trust."
      />

      <div ref={timelineRef} className="relative">
        <div aria-hidden="true" className="timeline-track absolute bottom-6 left-[19px] top-6 w-px md:left-1/2">
          <div
            className="timeline-progress absolute left-0 top-0 w-full"
            style={{ height: `${progress * 100}%` }}
          />
        </div>
        <ol className="relative grid gap-y-10 md:gap-y-14">
          {EDUCATION.map((entry, index) => (
            <EducationTimelineItem
              key={entry.dates}
              entry={entry}
              index={index}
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
}: {
  entry: EducationEntry;
  index: number;
}) {
  const itemRef = useRef<HTMLLIElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const isLeft = index % 2 === 0;

  useEffect(() => {
    const item = itemRef.current;
    if (!item) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([observation]) => {
        if (observation.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <li
      ref={itemRef}
      className={`relative grid grid-cols-[40px_minmax(0,1fr)] items-center gap-x-4 transition-opacity duration-200 md:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] md:gap-x-5 ${
        isVisible ? "opacity-100" : "opacity-0"
      } motion-reduce:transition-none`}
    >
      <article
        className={`surface-card col-start-2 row-start-1 p-5 sm:p-6 ${
          isLeft ? "md:col-start-1" : "md:col-start-3"
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="mono-label">{entry.dates}</span>
          <span className="mono-label">
            #{String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {entry.status && (
          <span className="tag mb-3">
            {entry.status}
          </span>
        )}

        <h3 className="text-base font-medium leading-snug sm:text-lg">{entry.degree}</h3>
        <p className="mt-2 text-sm font-medium leading-relaxed">{entry.school}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{entry.description}</p>

        {entry.tags.length > 0 && (
          <ul aria-label="Related skills" className="mt-4 flex flex-wrap gap-2">
            {entry.tags.map(tag => (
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
        <div className="education-logo grid h-12 w-12 place-items-center rounded-full border border-[var(--border)]">
          <EducationLogo entry={entry} />
        </div>
      </div>

      <p
        aria-hidden="true"
        className={`hidden text-sm font-medium text-muted md:row-start-1 md:block ${
          isLeft ? "md:col-start-3 md:pl-3" : "md:col-start-1 md:pr-3 md:text-right"
        }`}
      >
        {entry.dates}
      </p>
    </li>
  );
}

function EducationLogo({ entry }: { entry: EducationEntry }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span
        role="img"
        aria-label={`${entry.abbreviation} logo unavailable`}
        className="mono-label text-[9px]"
      >
        {entry.abbreviation}
      </span>
    );
  }

  return (
    <Image
      src={entry.logo}
      alt={entry.logoAlt}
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
