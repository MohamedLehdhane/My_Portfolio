"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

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

export default function EducationSection({ basePath }: { basePath: string }) {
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
    <section id="education" className="scroll-mt-24 space-y-14 border-t border-cyan-900/30 py-20">
      <header className="space-y-2 border-b border-cyan-900/30 pb-4">
        <h2 className="text-2xl font-bold tracking-widest text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]">
          {"// EDUCATION"}
        </h2>
        <p className="text-xs font-mono text-cyan-700">
          An academic path from information systems to cybersecurity and digital trust.
        </p>
      </header>

      <div ref={timelineRef} className="relative">
        <div aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-px bg-cyan-100/10 md:left-1/2">
          <div
            className="absolute left-0 top-0 w-full rounded-full bg-gradient-to-b from-cyan-300 via-cyan-400 to-fuchsia-400 shadow-[0_0_14px_rgba(34,211,238,0.55)]"
            style={{ height: `${progress * 100}%` }}
          />
        </div>
        <ol className="relative grid gap-y-10 md:gap-y-14">
          {EDUCATION.map((entry, index) => (
            <EducationTimelineItem
              key={entry.dates}
              entry={entry}
              index={index}
              basePath={basePath}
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
  basePath,
}: {
  entry: EducationEntry;
  index: number;
  basePath: string;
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
      className={`relative grid grid-cols-[40px_minmax(0,1fr)] items-center gap-x-4 transition-all duration-700 ease-out md:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] md:gap-x-5 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } motion-reduce:translate-y-0 motion-reduce:transition-none`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <article
        className={`col-start-2 row-start-1 rounded-[20px] border border-cyan-100/10 bg-[#080b14]/80 p-5 shadow-[0_12px_36px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-[0_14px_40px_rgba(34,211,238,0.12),0_0_26px_rgba(232,121,249,0.08)] sm:p-6 ${
          isLeft ? "md:col-start-1" : "md:col-start-3"
        } motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-wider text-cyan-300">{entry.dates}</span>
          <span className="text-[10px] font-bold tracking-widest text-cyan-100/40">
            #{String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {entry.status && (
          <span className="mb-3 inline-flex rounded-full border border-fuchsia-300/25 bg-fuchsia-400/10 px-3 py-1 text-[9px] font-bold tracking-[0.16em] text-fuchsia-200">
            {entry.status}
          </span>
        )}

        <h3 className="text-base font-bold leading-snug text-white sm:text-lg">{entry.degree}</h3>
        <p className="mt-2 text-sm font-semibold leading-relaxed text-cyan-300">{entry.school}</p>
        <p className="mt-3 text-xs leading-relaxed text-cyan-100/60 sm:text-sm">{entry.description}</p>

        {entry.tags.length > 0 && (
          <ul aria-label="Related skills" className="mt-4 flex flex-wrap gap-2">
            {entry.tags.map(tag => (
              <li
                key={tag}
                className="rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-2.5 py-1 text-[10px] text-cyan-100/75"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </article>

      <div className="z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
        <div className="grid h-12 w-12 place-items-center rounded-full border border-cyan-300/40 bg-white shadow-[0_0_20px_rgba(34,211,238,0.28)] ring-4 ring-[#050510]">
          <EducationLogo entry={entry} basePath={basePath} />
        </div>
      </div>

      <p
        aria-hidden="true"
        className={`hidden text-sm font-bold tracking-wide text-cyan-100/70 md:row-start-1 md:block ${
          isLeft ? "md:col-start-3 md:pl-3" : "md:col-start-1 md:pr-3 md:text-right"
        }`}
      >
        {entry.dates}
      </p>
    </li>
  );
}

function EducationLogo({ entry, basePath }: { entry: EducationEntry; basePath: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span
        role="img"
        aria-label={`${entry.abbreviation} logo unavailable`}
        className="text-[9px] font-black tracking-tight text-[#07101e]"
      >
        {entry.abbreviation}
      </span>
    );
  }

  return (
    <Image
      src={`${basePath}${entry.logo}`}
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
