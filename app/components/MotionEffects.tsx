"use client";

import { useEffect, useRef } from "react";

const REVEAL_SELECTOR = ".section-title, .surface-card, .about-copy-card";
const CARD_SELECTOR = ".surface-card, .about-copy-card";

export default function MotionEffects() {
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | null = null;
    let scrollFrame = 0;
    let pointerFrame = 0;
    let latestPointer: { target: Element; x: number; y: number } | null = null;

    const observeRevealTarget = (target: Node) => {
      if (!(target instanceof Element)) return;

      if (target.matches(REVEAL_SELECTOR) && !target.hasAttribute("data-revealed")) {
        observer?.observe(target);
      }

      target.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(element => {
        if (!element.hasAttribute("data-revealed")) observer?.observe(element);
      });
    };

    const configureReveal = () => {
      observer?.disconnect();
      observer = null;

      if (reducedMotion.matches || !("IntersectionObserver" in window)) {
        root.classList.remove("motion-ready");
        return;
      }

      observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.setAttribute("data-revealed", "");
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
      );

      root.classList.add("motion-ready");
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(target => {
        if (!target.hasAttribute("data-revealed")) observer?.observe(target);
      });
    };

    const mutationObserver = new MutationObserver(records => {
      records.forEach(record => {
        record.addedNodes.forEach(observeRevealTarget);
      });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const updateScrollProgress = () => {
      if (reducedMotion.matches || scrollFrame !== 0) return;

      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }
      });
    };

    const updateCardLight = () => {
      pointerFrame = 0;
      if (!latestPointer) return;

      const card = latestPointer.target.closest<HTMLElement>(CARD_SELECTOR);
      if (!card) return;

      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", `${latestPointer.x - bounds.left}px`);
      card.style.setProperty("--pointer-y", `${latestPointer.y - bounds.top}px`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches) return;
      if (!(event.target instanceof Element)) return;

      latestPointer = {
        target: event.target,
        x: event.clientX,
        y: event.clientY,
      };

      if (pointerFrame === 0) {
        pointerFrame = window.requestAnimationFrame(updateCardLight);
      }
    };

    configureReveal();
    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);
    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    reducedMotion.addEventListener("change", configureReveal);

    return () => {
      observer?.disconnect();
      mutationObserver.disconnect();
      root.classList.remove("motion-ready");
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
      document.removeEventListener("pointermove", handlePointerMove);
      reducedMotion.removeEventListener("change", configureReveal);
      if (scrollFrame !== 0) window.cancelAnimationFrame(scrollFrame);
      if (pointerFrame !== 0) window.cancelAnimationFrame(pointerFrame);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={progressRef} />
    </div>
  );
}
