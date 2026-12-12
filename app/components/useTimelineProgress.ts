"use client";

import { useEffect, useState } from "react";
import type { RefObject } from "react";

type TimelineState = {
  progress: number;
  activeIndex: number;
};

export function useTimelineProgress(
  timelineRef: RefObject<HTMLDivElement | null>,
  markerCount: number,
) {
  const [timelineState, setTimelineState] = useState<TimelineState>({
    progress: 0,
    activeIndex: -1,
  });

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline || markerCount === 0) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let animationFrame = 0;

    const updateProgress = () => {
      if (reducedMotion.matches) {
        if (animationFrame !== 0) {
          window.cancelAnimationFrame(animationFrame);
          animationFrame = 0;
        }
        setTimelineState(current =>
          current.progress === 1 && current.activeIndex === markerCount - 1
            ? current
            : { progress: 1, activeIndex: markerCount - 1 },
        );
        return;
      }
      if (animationFrame !== 0) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        const bounds = timeline.getBoundingClientRect();
        const linePosition = window.innerHeight / 2;
        const trackTop = bounds.top + 24;
        const trackHeight = Math.max(1, bounds.height - 48);
        const progress = Math.max(
          0,
          Math.min(1, (linePosition - trackTop) / trackHeight),
        );
        const markers =
          timeline.querySelectorAll<HTMLElement>("[data-timeline-marker]");
        let activeIndex = -1;

        markers.forEach((marker, index) => {
          const markerBounds = marker.getBoundingClientRect();
          if (markerBounds.top + markerBounds.height / 2 <= linePosition) {
            activeIndex = index;
          }
        });

        setTimelineState(current => {
          if (
            Math.abs(current.progress - progress) < 0.005 &&
            current.activeIndex === activeIndex
          ) {
            return current;
          }
          return { progress, activeIndex };
        });
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    reducedMotion.addEventListener("change", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      reducedMotion.removeEventListener("change", updateProgress);
      if (animationFrame !== 0) window.cancelAnimationFrame(animationFrame);
    };
  }, [markerCount, timelineRef]);

  return timelineState;
}
