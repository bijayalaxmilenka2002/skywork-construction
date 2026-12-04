import { useEffect, useRef, useState } from "react";
import { COMPANY_INFO, HERO_SLIDES } from "@/data/company";
import { initHeroAntiGravity, prefersReducedMotion } from "@/utils/animations";
import HeroSlideshow from "./HeroSlideshow";
import HeroFeaturedCard from "./HeroFeaturedCard";

const AUTOPLAY_MS = 4000;

export default function Hero() {
  const heroRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [controlsHovered, setControlsHovered] = useState(false);

  useEffect(() => {
    const cleanup = initHeroAntiGravity(heroRef.current);
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  useEffect(() => {
    if (!isPlaying || controlsHovered || prefersReducedMotion()) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isPlaying, controlsHovered]);

  const current = HERO_SLIDES[activeSlide];
  const handlePrev = () => setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const handleNext = () => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  const cardProps = {
    current,
    activeSlide,
    totalSlides: HERO_SLIDES.length,
    isPlaying,
    controlsHovered,
    autoplayMs: AUTOPLAY_MS,
    onPrev: handlePrev,
    onNext: handleNext,
    onTogglePlay: () => setIsPlaying((p) => !p),
    onMouseEnter: () => setControlsHovered(true),
    onMouseLeave: () => setControlsHovered(false),
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[82vh] lg:min-h-[88vh] flex flex-col justify-end overflow-hidden bg-navy text-white pt-24 pb-5 lg:pb-6"
    >
      <style jsx>{`
        @keyframes heroProgress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>

      <HeroSlideshow activeSlide={activeSlide} />

      <div className="max-w-[1420px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 w-full mt-auto pt-28 sm:pt-36 lg:pb-6">
        <div className="max-w-lg xl:max-w-xl">
          <h1
            data-hero-headline
            className="font-display font-semibold tracking-tight text-white leading-[1.08] drop-shadow-[0_4px_20px_rgba(9,27,44,0.55)]"
          >
            {COMPANY_INFO.heroHeadlineBefore}
            <br />
            {COMPANY_INFO.heroHeadlineLine2}{" "}
            <span className="relative inline-block italic text-gold">
              {COMPANY_INFO.heroHeadlineAccent}
              <svg
                aria-hidden="true"
                viewBox="0 0 140 12"
                fill="none"
                className="absolute -bottom-1.5 left-0 w-full h-2.5 text-gold"
              >
                <path
                  d="M2 9.5C38 3 98 2 138 7.5"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
        </div>

        <div className="mt-6 lg:hidden max-w-md">
          <HeroFeaturedCard {...cardProps} extraClass="rounded-card" />
        </div>
      </div>

      <div data-hero-fade className="hidden lg:block absolute right-5 bottom-5 z-20 w-[390px] xl:w-[440px]">
        <HeroFeaturedCard {...cardProps} />
      </div>

      <div className="relative z-10 max-w-[1420px] mx-auto px-4 sm:px-6 lg:px-10 flex justify-center mt-5">
        <div className="flex items-center gap-2" role="tablist" aria-label="Hero slide indicators">
          {HERO_SLIDES.map((s, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View slide ${idx + 1}: ${s.project}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-pill transition-all duration-500 ${
                  isActive ? "w-8 bg-gold" : "w-4 bg-white/40 hover:bg-white/70"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
