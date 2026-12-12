"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

const basePath = process.env.NODE_ENV === "production" ? "/gfbs3-portfolio-demo" : "";

export type ProjectCardData = {
  title: string;
  description: string;
  technologies: readonly string[];
  images: readonly string[];
  video?: string;
  url?: string;
  featured: boolean;
};

export default function ProjectCard({
  project,
  startDelayMs,
}: {
  project: ProjectCardData;
  startDelayMs: number;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [isCrossfading, setIsCrossfading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [timerReset, setTimerReset] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLElement | null>(null);
  const hasStarted = useRef(false);
  const animationFrame = useRef<number | null>(null);

  const showSlide = useCallback((index: number) => {
    if (project.images.length < 2) return;

    const nextIndex = (index + project.images.length) % project.images.length;
    if (nextIndex === currentIndex) return;

    if (animationFrame.current !== null) {
      window.cancelAnimationFrame(animationFrame.current);
    }

    setPreviousIndex(currentIndex);
    setCurrentIndex(nextIndex);

    if (prefersReducedMotion) {
      setPreviousIndex(null);
      setIsCrossfading(false);
      return;
    }

    setIsCrossfading(false);
    animationFrame.current = window.requestAnimationFrame(() => setIsCrossfading(true));
  }, [currentIndex, prefersReducedMotion, project.images.length]);

  const manuallyShowSlide = useCallback((index: number) => {
    hasStarted.current = true;
    setTimerReset(value => value + 1);
    showSlide(index);
  }, [showSlide]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(query.matches);

    updatePreference();
    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry?.isIntersecting ?? false);
    }, { threshold: 0.15 });

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      project.video ||
      project.images.length < 2 ||
      !isVisible ||
      isHovered ||
      prefersReducedMotion
    ) {
      return;
    }

    const delay = hasStarted.current ? 3000 : 3000 + startDelayMs;
    const timeout = window.setTimeout(() => {
      hasStarted.current = true;
      showSlide((currentIndex + 1) % project.images.length);
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [
    currentIndex,
    isHovered,
    isVisible,
    prefersReducedMotion,
    project.images.length,
    project.video,
    showSlide,
    startDelayMs,
    timerReset,
  ]);

  useEffect(() => {
    if (!isCrossfading) return;

    const timeout = window.setTimeout(() => {
      setPreviousIndex(null);
      setIsCrossfading(false);
    }, 500);

    return () => window.clearTimeout(timeout);
  }, [isCrossfading]);

  useEffect(() => () => {
    if (animationFrame.current !== null) {
      window.cancelAnimationFrame(animationFrame.current);
    }
  }, []);

  const handlePointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") setIsHovered(true);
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

  const currentImage = project.images[currentIndex];
  const canSlideshow = !project.video && project.images.length > 1;
  const cardStyle = {
    transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered && !prefersReducedMotion ? 1.02 : 1})`,
  };

  return (
    <article
      ref={cardRef}
      style={cardStyle}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group flex h-full min-w-0 flex-col rounded-[20px] border border-cyan-100/10 bg-[#0a0a1a]/85 shadow-[0_12px_36px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-300 ease-out motion-reduce:transition-none hover:border-fuchsia-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.14),0_0_38px_rgba(232,121,249,0.12)]"
    >
      <div className="p-4">
        <div className="group/media relative aspect-[16/10] overflow-hidden rounded-xl border border-cyan-400/15 bg-[#050510]">
          {project.video ? (
            <video
              src={`${basePath}${project.video}`}
              autoPlay={!prefersReducedMotion}
              muted
              loop
              playsInline
              controls={prefersReducedMotion}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          ) : currentImage ? (
            <>
              <Image
                src={`${basePath}${currentImage}`}
                alt={`${project.title} project screenshot`}
                fill
                priority={project.featured}
                sizes="(min-width: 1280px) 32vw, (min-width: 768px) 48vw, 100vw"
                className={`z-10 object-cover object-top transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
                  previousIndex !== null && !isCrossfading ? "opacity-0" : "opacity-100"
                }`}
              />
              {previousIndex !== null && (
                <Image
                  src={`${basePath}${project.images[previousIndex]}`}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 32vw, (min-width: 768px) 48vw, 100vw"
                  className={`z-20 object-cover object-top transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
                    isCrossfading ? "opacity-0" : "opacity-100"
                  }`}
                />
              )}
            </>
          ) : null}

          {canSlideshow && (
            <>
              <button
                type="button"
                aria-label={`Previous ${project.title} image`}
                onClick={() => manuallyShowSlide((currentIndex - 1 + project.images.length) % project.images.length)}
                className="absolute left-3 top-1/2 z-30 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-cyan-100/15 bg-[#080b14]/75 text-cyan-100/70 opacity-0 shadow-[0_0_16px_rgba(34,211,238,0.12)] backdrop-blur transition-all duration-200 group-hover/media:opacity-100 hover:border-cyan-300/40 hover:text-cyan-50 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 [@media(hover:none)]:opacity-100"
              >
                <ArrowIcon direction="previous" />
              </button>
              <button
                type="button"
                aria-label={`Next ${project.title} image`}
                onClick={() => manuallyShowSlide((currentIndex + 1) % project.images.length)}
                className="absolute right-3 top-1/2 z-30 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-cyan-100/15 bg-[#080b14]/75 text-cyan-100/70 opacity-0 shadow-[0_0_16px_rgba(34,211,238,0.12)] backdrop-blur transition-all duration-200 group-hover/media:opacity-100 hover:border-cyan-300/40 hover:text-cyan-50 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 [@media(hover:none)]:opacity-100"
              >
                <ArrowIcon direction="next" />
              </button>
              <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5">
                {project.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    aria-label={`Show image ${index + 1} of ${project.images.length}`}
                    aria-current={index === currentIndex ? "true" : undefined}
                    onClick={() => manuallyShowSlide(index)}
                    className={`h-1.5 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-5 bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                        : "w-1.5 border border-cyan-100/15 bg-[#080b14]/75 hover:border-cyan-300/40"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 sm:px-6 sm:pb-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-xl font-bold tracking-wide text-white sm:text-2xl">{project.title}</h3>
          {project.featured && (
            <span className="shrink-0 rounded-full border border-fuchsia-400/40 bg-fuchsia-400/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-fuchsia-200">
              Featured
            </span>
          )}
        </div>

        <p className="line-clamp-3 text-sm leading-relaxed text-slate-200/80">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.technologies.map(technology => (
            <span
              key={technology}
              className="rounded-full border border-cyan-300/25 bg-cyan-300/[0.07] px-3 py-1 text-[10px] font-medium tracking-wide text-cyan-100/85"
            >
              {technology}
            </span>
          ))}
        </div>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-100/15 bg-[#080b14]/75 px-4 py-2 text-center text-xs font-bold text-cyan-100/70 transition-all hover:border-cyan-300/40 hover:text-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
          >
            View Project <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </article>
  );
}

function ArrowIcon({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      {direction === "previous" ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
    </svg>
  );
}
