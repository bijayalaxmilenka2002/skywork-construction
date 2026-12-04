/**
 * ============================================================================
 * SKY WORK CONSTRUCTION — MINIMAL MOTION SYSTEM
 * ============================================================================
 * Keeps Lenis smooth scroll and a single intentional Hero entrance animation.
 * Excessive per-card scroll fades/bounces are intentionally omitted so content
 * remains immediately readable alongside fast 150ms–250ms hover transitions.
 */

import gsap from "gsap";
import Lenis from "lenis";

export const prefersReducedMotion = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

/**
 * 1. LENIS SMOOTH SCROLL
 */
export function initSmoothScroll() {
  if (typeof window === "undefined" || prefersReducedMotion()) return null;

  const lenis = new Lenis({
    duration: 1.0,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

  let rafId = 0;
  function raf(time) {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  }
  rafId = requestAnimationFrame(raf);

  return () => {
    cancelAnimationFrame(rafId);
    lenis.destroy();
  };
}

/**
 * 2. SINGLE INTENTIONAL HERO ENTRANCE TRANSITION
 */
export function initHeroAntiGravity(container) {
  if (!container) return () => {};
  const reduced = prefersReducedMotion();

  const ctx = gsap.context(() => {
    const headlineEl = container.querySelector("[data-hero-headline]");
    const delayedEls = container.querySelectorAll("[data-hero-fade]");

    if (reduced) {
      gsap.set([headlineEl, delayedEls], { opacity: 1, y: 0 });
      return;
    }

    if (headlineEl) {
      gsap.fromTo(
        headlineEl,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power3.out",
          delay: 0.05,
        }
      );
    }

    if (delayedEls.length) {
      gsap.fromTo(
        delayedEls,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.14,
        }
      );
    }
  }, container);

  return () => ctx.revert();
}

export function initScrollReveals() {
  return () => {};
}

export function initCounters() {
  return () => {};
}

export function initTimelineDraw() {
  return () => {};
}

export function initCloudElitePinned() {
  return () => {};
}

export function initFloatingCards() {
  return () => {};
}

export function initMagneticButtons() {
  return () => {};
}

export function initGalleryParallax() {
  return () => {};
}
