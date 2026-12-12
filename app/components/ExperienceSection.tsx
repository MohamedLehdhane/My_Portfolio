"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type ExperienceEntry = {
  dates: string;
  role: string;
  company: string;
  location: string;
  highlights: readonly string[];
  technologies: readonly string[];
  logo: string;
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
    logo: "/experience/ocp.png",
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
    logo: "/experience/ocp.png",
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
    logo: "/experience/ocp.png",
  },
];

export default function ExperienceSection({ basePath }: { basePath: string }) {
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
    <section id="experience" className="scroll-mt-24 space-y-14 border-t border-cyan-900/30 py-20">
      <header className="space-y-2 border-b border-cyan-900/30 pb-4">
        <h2 className="text-2xl font-bold tracking-widest text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]">
          {"// EXPERIENCE"}
        </h2>
        <p className="text-xs font-mono text-cyan-700">
          Internships at OCP Phosboucraâ, from IT observation to full-stack development.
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
          {EXPERIENCES.map((entry, index) => (
            <ExperienceTimelineItem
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

function ExperienceTimelineItem({
  entry,
  index,
  basePath,
}: {
  entry: ExperienceEntry;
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
        <time className="mb-3 block text-xs font-bold tracking-wider text-cyan-300 md:hidden">
          {entry.dates}
        </time>

        <h3 className="text-base font-bold leading-snug text-white sm:text-lg">{entry.role}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-sm font-semibold text-cyan-300">{entry.company}</p>
          <p className="inline-flex items-center gap-1 text-xs text-cyan-100/55">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
            {entry.location}
          </p>
        </div>

        <ul className="mt-4 space-y-2">
          {entry.highlights.map(highlight => (
            <li key={highlight} className="flex items-start gap-2 text-xs leading-relaxed text-cyan-100/70 sm:text-sm">
              <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-400" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <ul aria-label="Technologies used" className="mt-4 flex flex-wrap gap-2">
          {entry.technologies.map(technology => (
            <li
              key={technology}
              className="rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-2.5 py-1 text-[10px] text-cyan-100/75"
            >
              {technology}
            </li>
          ))}
        </ul>
      </article>

      <div className="z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
        <div className="grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-[#14a344]">
          <ExperienceLogo basePath={basePath} />
        </div>
      </div>

      <time
        aria-hidden="true"
        className={`hidden text-sm font-bold tracking-wide text-cyan-100/70 md:row-start-1 md:block ${
          isLeft ? "md:col-start-3 md:pl-3" : "md:col-start-1 md:pr-3 md:text-right"
        }`}
      >
        {entry.dates}
      </time>
    </li>
  );
}

function ExperienceLogo({ basePath }: { basePath: string }) {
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
      src={`${basePath}/ocp_logo.jpg`}
      alt="OCP Group logo"
      width={48}
      height={48}
      unoptimized
      className="h-full w-full object-cover"
      onError={() => {
        console.error("Experience logo failed to load: /ocp_logo.jpg");
        setHasError(true);
      }}
    />
  );
}
