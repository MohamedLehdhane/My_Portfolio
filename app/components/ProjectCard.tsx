"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { SiGithub } from "react-icons/si";

export type ProjectCardData = {
  title: string;
  description: string;
  technologies: readonly string[];
  images: readonly string[];
  video?: string;
  url?: string;
  githubUrl?: string;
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
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [timerReset, setTimerReset] = useState(0);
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
      isPaused ||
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
    isPaused,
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

  const currentImage = project.images[currentIndex];
  const canSlideshow = !project.video && project.images.length > 1;

  return (
    <article
      ref={cardRef}
      onPointerEnter={event => {
        if (event.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsHovered(true)}
      onBlurCapture={() => setIsHovered(false)}
      className={`surface-card project-card flex h-full min-w-0 flex-col ${
        project.featured ? "project-card-featured" : ""
      }`}
    >
      <div className="p-3">
        <div className="project-media group/media relative aspect-[2/1] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)]">
          {project.video ? (
            <video
              src={project.video}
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
                src={currentImage}
                alt={`${project.title} project screenshot`}
                fill
                sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
                className={`z-10 object-cover object-top transition-opacity duration-200 ease-in-out motion-reduce:transition-none ${
                  previousIndex !== null && !isCrossfading ? "opacity-0" : "opacity-100"
                }`}
              />
              {previousIndex !== null && (
                <Image
                  src={project.images[previousIndex]}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw"
                  className={`z-20 object-cover object-top transition-opacity duration-200 ease-in-out motion-reduce:transition-none ${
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
                aria-label={isPaused ? `Resume ${project.title} image slideshow` : `Pause ${project.title} image slideshow`}
                aria-pressed={isPaused}
                onClick={() => {
                  setIsPaused(paused => !paused);
                  setIsHovered(false);
                }}
                className="icon-button absolute right-3 top-3 z-30 h-9 w-9 opacity-0 group-hover/media:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
              >
                {isPaused
                  ? <Play aria-hidden="true" className="h-4 w-4" />
                  : <Pause aria-hidden="true" className="h-4 w-4" />}
              </button>
              <button
                type="button"
                aria-label={`Previous ${project.title} image`}
                onClick={() => manuallyShowSlide((currentIndex - 1 + project.images.length) % project.images.length)}
                className="icon-button absolute left-3 top-1/2 z-30 h-9 w-9 -translate-y-1/2 opacity-0 group-hover/media:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
              >
                <ArrowIcon direction="previous" />
              </button>
              <button
                type="button"
                aria-label={`Next ${project.title} image`}
                onClick={() => manuallyShowSlide((currentIndex + 1) % project.images.length)}
                className="icon-button absolute right-3 top-1/2 z-30 h-9 w-9 -translate-y-1/2 opacity-0 group-hover/media:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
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
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                      index === currentIndex
                        ? "w-5 bg-[var(--text-primary)]"
                        : "w-1.5 border border-[var(--border)] bg-[var(--surface-secondary)]"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 sm:px-5 sm:pb-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-lg font-medium tracking-tight sm:text-xl">{project.title}</h3>
          {project.featured && (
            <span className="tag project-featured-tag shrink-0">
              Featured
            </span>
          )}
        </div>

        <p className="line-clamp-3 text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.technologies.map(technology => (
            <span
              key={technology}
              className="tag"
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
            className="button-secondary mt-5 w-full gap-2"
          >
            View Project <span aria-hidden="true">→</span>
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary mt-auto w-full gap-2"
          >
            <SiGithub aria-hidden="true" className="h-4 w-4" />
            GitHub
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
