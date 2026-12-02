/**
 * ============================================================================
 * SKY WORK CONSTRUCTION — "ANTI-GRAVITY" ANIMATION SYSTEM (GSAP + LENIS)
 * ============================================================================
 * Concept: Homes that rise above the ordinary. Everything lifts, floats, and
 * drifts upward; nothing drops or slams in.
 *
 * Accessibility: Always checks `prefers-reduced-motion: reduce`. When reduced
 * motion is preferred, parallax, float loops, pinning, and magnetic hover are
 * bypassed while keeping simple opacity reveals.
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
 * Initializes Lenis smooth scrolling on desktop/touch and bridges its RAF
 * loop directly into GSAP's ticker so ScrollTrigger pins & scrubs never jitter.
 */
export function initSmoothScroll() {
  if (typeof window === "undefined" || prefersReducedMotion()) return null;

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5,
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
 * 2. HERO ANTI-GRAVITY ENTRANCE + CLOUD DRIFT + MOUSE PARALLAX
 * - Headline words lift from y:+60 and opacity:0 out of overflow masks.
 * - Background image performs subtle upward scroll parallax.
 * - 3–4 translucent cloud layers drift horizontally and bob vertically (sine).
 * - Desktop cursor subtly shifts depth layers (<= 15px).
 */
export function initHeroAntiGravity(container) {
  if (!container) return () => {};

  const reduced = prefersReducedMotion();
  const ctx = gsap.context(() => {
    const words = container.querySelectorAll("[data-hero-word]");
    const fadeEls = container.querySelectorAll("[data-hero-fade]");
    const bgEl = container.querySelector("[data-hero-bg]");
    const clouds = container.querySelectorAll("[data-cloud-layer]");
    const parallaxTargets = container.querySelectorAll("[data-mouse-depth]");

    if (reduced) {
      gsap.set([words, fadeEls], { opacity: 1, y: 0 });
      return;
    }

    // Staggered upward mask-reveal for headline words
    if (words.length) {
      gsap.fromTo(
        words,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.15,
        }
      );
    }

    // Supporting copy, eyebrow, CTAs & floating card rise smoothly
    if (fadeEls.length) {
      gsap.fromTo(
        fadeEls,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.09,
          ease: "expo.out",
          delay: 0.35,
        }
      );
    }

    // Hero background slow scroll parallax
    if (bgEl) {
      gsap.to(bgEl, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Translucent cloud layers: horizontal drift + gentle vertical bobbing
    clouds.forEach((cloud, i) => {
      const yAmp = i % 2 === 0 ? 12 : -12;
      const xDrift = (i + 1) * 18;
      const duration = 6 + i * 1.1;

      gsap.to(cloud, {
        y: yAmp,
        x: i % 2 === 0 ? xDrift : -xDrift,
        duration,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    // Subtle desktop mouse parallax (max ±15px depth shift)
    if (window.matchMedia("(pointer: fine)").matches && parallaxTargets.length) {
      const onMove = (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        parallaxTargets.forEach((el) => {
          const depth = parseFloat(el.getAttribute("data-mouse-depth") || "10");
          const clamped = Math.min(Math.abs(depth), 15);
          gsap.to(el, {
            x: nx * clamped,
            y: ny * clamped,
            duration: 0.9,
            ease: "power2.out",
            overwrite: "auto",
          });
        });
      };
      container.addEventListener("mousemove", onMove);
      return () => container.removeEventListener("mousemove", onMove);
    }
  }, container);

  return () => ctx.revert();
}

/**
 * 3. FLOATING UI LEVITATORS
 * Gently floats key UI chips/cards (y ±8px, 4–6s, staggered phase) while
 * breathing their shadow opacity/scale slightly to sell weightlessness.
 */
export function initFloatingCards(scope = document) {
  if (typeof window === "undefined" || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const floaters = scope.querySelectorAll("[data-float]");
    floaters.forEach((el, idx) => {
      const duration = 4 + (idx % 3) * 0.9; // 4s - 5.8s
      const delay = (idx % 4) * 0.45;
      gsap.to(el, {
        y: -8,
        duration,
        delay,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
  });

  return () => ctx.revert();
}

/**
 * 4. SCROLL REVEALS & CLIP-PATH IMAGE LIFTS (BATCHED)
 * - `[data-lift-up]`: Rises from y:+40 with opacity fade using ScrollTrigger.batch.
 * - `[data-clip-lift]`: Reveals images upward via clip-path inset(100% 0 0 0) -> inset(0).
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
      gsap.set(liftEls, { opacity: 0, y: 40 });
      ScrollTrigger.batch(liftEls, {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          });
        },
      });
    }

    if (clipEls.length) {
      gsap.set(clipEls, { clipPath: "inset(100% 0% 0% 0%)" });
      ScrollTrigger.batch(clipEls, {
        start: "top 85%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            stagger: 0.1,
            ease: "expo.out",
            clearProps: "clipPath",
          });
        },
      });
    }
  });

  return () => ctx.revert();
}

/**
 * 5. CLOUD ELITE PINNED SCROLL SEQUENCE
 * Pins the Cloud Elite showcase on desktop (>=1024px) while the architectural
 * photograph slowly lifts/zooms and landmark rows float in sequentially.
 */
export function initCloudElitePinned(sectionEl) {
  if (!sectionEl || typeof window === "undefined") return () => {};
  if (prefersReducedMotion()) return () => {};

  const mm = gsap.matchMedia();

  mm.add("(min-width: 1024px)", () => {
    const media = sectionEl.querySelector("[data-ce-media]");
    const rows = sectionEl.querySelectorAll("[data-ce-landmark]");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionEl,
        start: "top top+=80",
        end: "+=520",
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
      },
    });

    if (media) {
      tl.fromTo(
        media,
        { scale: 1, y: 20 },
        { scale: 1.07, y: -12, duration: 1, ease: "none" },
        0
      );
    }

    if (rows.length) {
      tl.fromTo(
        rows,
        { opacity: 0.35, y: 24 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.14,
          duration: 0.5,
          ease: "power3.out",
        },
        0.05
      );
    }
  });

  return () => mm.revert();
}

/**
 * 6. BUYING TIMELINE SVG LINE DRAW + STEP LEVITATE
 * Animates the connecting SVG stroke-dashoffset on scroll and lifts each
 * numbered milestone node upward in sequence.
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
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 75%",
          once: true,
        },
      });
    }

    if (steps.length) {
      gsap.fromTo(
        steps,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 78%",
            once: true,
          },
        }
      );
    }
  }, sectionEl);

  return () => ctx.revert();
}

/**
 * 7. COUNTERS — COUNT UP ONCE AT 60% IN VIEW
 * Counts numeric `[data-counter]` elements smoothly when scrolled into view.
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
        duration: 1.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 65%",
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
 * 8. MAGNETIC HOVER BUTTONS (<= 8px pull toward cursor)
 * Enhances buttons marked with `[data-magnetic]` on pointer-fine desktops.
 */
export function initMagneticButtons(scope = document) {
  if (typeof window === "undefined" || prefersReducedMotion()) return () => {};
  if (!window.matchMedia("(pointer: fine)").matches) return () => {};

  const buttons = Array.from(scope.querySelectorAll("[data-magnetic]"));
  const cleanups = buttons.map((btn) => {
    const maxPull = 8;
    const onMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      gsap.to(btn, {
        x: Math.max(-maxPull, Math.min(maxPull, relX * maxPull)),
        y: Math.max(-maxPull, Math.min(maxPull, relY * maxPull)),
        duration: 0.35,
        ease: "power2.out",
      });
    };
    const onLeave = () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: "power3.out" });
    };
    btn.addEventListener("mousemove", onMove);
    btn.addEventListener("mouseleave", onLeave);
    return () => {
      btn.removeEventListener("mousemove", onMove);
      btn.removeEventListener("mouseleave", onLeave);
    };
  });

  return () => cleanups.forEach((fn) => fn());
}

/**
 * 9. GALLERY PARALLAX COLUMNS
 * Applies subtle differing upward parallax speeds per column on desktop.
 */
export function initGalleryParallax(container) {
  if (!container || typeof window === "undefined" || prefersReducedMotion()) {
    return () => {};
  }

  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px)", () => {
    const cols = container.querySelectorAll("[data-gallery-col]");
    cols.forEach((col, i) => {
      const shift = i === 1 ? -34 : i === 2 ? -18 : -8;
      gsap.to(col, {
        y: shift,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  });

  return () => mm.revert();
}
