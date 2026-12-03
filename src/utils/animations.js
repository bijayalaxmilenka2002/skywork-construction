/**
 * ============================================================================
 * SKY WORK CONSTRUCTION — CONTROLLED ARCHITECTURAL ANIMATION SYSTEM (GSAP + LENIS)
 * ============================================================================
 * Smooth, refined motion (400–700ms UI transitions, controlled scroll reveals,
 * and automatic hero crossfade/zoom) while honoring `prefers-reduced-motion`.
 * Avoids excessive bouncing, spinning, or unnecessary parallax.
 */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const prefersReducedMotion = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

/**
 * 1. LENIS SMOOTH SCROLL + SCROLLTRIGGER SYNC
 */
export function initSmoothScroll() {
  if (typeof window === "undefined" || prefersReducedMotion()) return null;

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

  lenis.on("scroll", ScrollTrigger.update);

  const tick = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

/**
 * 2. HERO ENTRANCE (FADE-UP HEADLINE, DELAYED DESCRIPTION & CTAs)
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
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          delay: 0.08,
        }
      );
    }

    if (delayedEls.length) {
      gsap.fromTo(
        delayedEls,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
          delay: 0.22,
        }
      );
    }
  }, container);

  return () => ctx.revert();
}

/**
 * 3. BATCHED SCROLL REVEALS & GENTLE IMAGE REVEALS
 * Controlled fade-up (y:+28 -> 0) and gentle clip-path mask image reveals.
 */
export function initScrollReveals() {
  if (typeof window === "undefined") return () => {};
  const reduced = prefersReducedMotion();

  const ctx = gsap.context(() => {
    const liftEls = gsap.utils.toArray("[data-lift-up]");
    const clipEls = gsap.utils.toArray("[data-clip-lift]");

    if (reduced) {
      gsap.set(liftEls, { opacity: 1, y: 0 });
      gsap.set(clipEls, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 });
      return;
    }

    if (liftEls.length) {
      gsap.set(liftEls, { opacity: 0, y: 28 });
      ScrollTrigger.batch(liftEls, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          });
        },
      });
    }

    if (clipEls.length) {
      gsap.set(clipEls, { clipPath: "inset(12% 0% 0% 0%)", opacity: 0.2 });
      ScrollTrigger.batch(clipEls, {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "clipPath",
          });
        },
      });
    }
  });

  return () => ctx.revert();
}

/**
 * 4. STATISTICS COUNT-UP ON VIEWPORT ENTRY
 */
export function initCounters(scope) {
  if (!scope || typeof window === "undefined") return () => {};
  const reduced = prefersReducedMotion();

  const ctx = gsap.context(() => {
    const counters = scope.querySelectorAll("[data-counter]");
    counters.forEach((el) => {
      const target = parseFloat(el.getAttribute("data-counter") || "0");
      const suffix = el.getAttribute("data-suffix") || "";

      if (reduced) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      const state = { val: 0 };
      gsap.to(state, {
        val: target,
        duration: 1.0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${Math.round(state.val)}${suffix}`;
        },
      });
    });
  }, scope);

  return () => ctx.revert();
}

/**
 * 5. TIMELINE CONNECTING LINE DRAW ON SCROLL
 */
export function initTimelineDraw(sectionEl) {
  if (!sectionEl || typeof window === "undefined" || prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const path = sectionEl.querySelector("[data-timeline-line]");
    const steps = sectionEl.querySelectorAll("[data-timeline-step]");

    if (path && typeof path.getTotalLength === "function") {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 78%",
          once: true,
        },
      });
    }

    if (steps.length) {
      gsap.fromTo(
        steps,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 80%",
            once: true,
          },
        }
      );
    }
  }, sectionEl);

  return () => ctx.revert();
}

/**
 * 6. CLOUD ELITE SCROLL SEQUENCE (SMOOTH LANDMARK REVEAL WITHOUT JITTER)
 */
export function initCloudElitePinned(sectionEl) {
  if (!sectionEl || typeof window === "undefined" || prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const rows = sectionEl.querySelectorAll("[data-ce-landmark]");
    if (rows.length) {
      gsap.fromTo(
        rows,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 72%",
            once: true,
          },
        }
      );
    }
  }, sectionEl);

  return () => ctx.revert();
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
