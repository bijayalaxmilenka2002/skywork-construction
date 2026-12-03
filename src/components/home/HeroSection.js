import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Home,
  Layers,
  Compass,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import {
  COMPANY_INFO,
  HERO_SLIDES,
  HERO_FEATURE_HIGHLIGHTS,
} from "@/data/companyData";
import { initHeroAntiGravity, prefersReducedMotion } from "@/utils/animations";

const AUTOPLAY_MS = 4000; // Strictly within 5 seconds (4s interval)

export default function HeroSection({ onOpenEnquiry }) {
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

  // Autoplay within 5s (4s per slide); pauses only when hovering controls card
  useEffect(() => {
    if (!isPlaying || controlsHovered || prefersReducedMotion()) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isPlaying, controlsHovered]);

  const current = HERO_SLIDES[activeSlide];

  const iconMap = {
    Home,
    Layers,
    Compass,
    ShieldCheck,
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const renderFeaturedCard = (extraClass = "") => (
    <div
      onMouseEnter={() => setControlsHovered(true)}
      onMouseLeave={() => setControlsHovered(false)}
      className={`relative overflow-hidden bg-[#091B2C]/92 backdrop-blur-md border border-white/20 rounded-card p-2.5 sm:p-3 flex items-center justify-between gap-2.5 sm:gap-3.5 shadow-soft ${extraClass}`}
    >
      {/* Small Project Thumbnail */}
      <Link
        href={current.href}
        className="relative w-14 h-12 sm:w-20 sm:h-14 rounded-[6px] overflow-hidden shrink-0 border border-white/15 group"
      >
        <img
          src={current.thumb}
          alt={current.project}
          width={160}
          height={90}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Synchronized Slide Info */}
      <Link href={current.href} className="min-w-0 flex-1 group">
        <div className="text-[10px] uppercase tracking-[0.12em] text-gold font-semibold truncate">
          0{activeSlide + 1} / 0{HERO_SLIDES.length} · Featured Project
        </div>
        <div className="font-display text-sm sm:text-lg font-semibold text-white group-hover:text-gold transition-colors truncate">
          {current.project}
        </div>
        <div className="flex items-center gap-1 text-[11px] text-white/80 truncate">
          <MapPin className="w-3 h-3 text-gold shrink-0" />
          <span className="truncate">{current.location}</span>
        </div>
      </Link>

      {/* Prev / Play-Pause / Next Controls */}
      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous featured project"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/25 hover:border-gold text-white hover:text-gold flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gold text-navy hover:bg-gold-hover flex items-center justify-center transition-colors shadow-sm"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5 ml-0.5" />
          )}
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next featured project"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/25 hover:border-gold text-white hover:text-gold flex items-center justify-center transition-colors"
        >
          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* Autoplay Progress Strip */}
      {isPlaying && !controlsHovered && (
        <span
          key={activeSlide}
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-gold"
          style={{
            animation: `heroProgress ${AUTOPLAY_MS}ms linear forwards`,
          }}
        />
      )}
    </div>
  );

  return (
    <section
      ref={heroRef}
      className="relative min-h-[85vh] lg:min-h-[88vh] flex flex-col justify-between overflow-hidden bg-navy text-white pt-24 pb-5 lg:pb-6"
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

      {/* Full-Bleed Architectural Background Slideshow (900ms Crossfade + Slow Zoom-In) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${
                isActive ? "opacity-100 z-[1]" : "opacity-0 z-0"
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                width={1600}
                height={900}
                loading="eager"
                fetchPriority={idx === 0 ? "high" : "auto"}
                className={`w-full h-full object-cover object-[70%_center] lg:object-center transition-transform duration-[4500ms] ease-out ${
                  isActive ? "scale-[1.06]" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Dark Navy Overlay: Stronger on Left 40% for Text Readability, Transparent on Right 60% */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#091B2C]/95 via-[#0F2A43]/65 lg:via-[#0F2A43]/50 to-transparent z-[2]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#091B2C]/85 via-[#091B2C]/30 to-transparent z-[2]"
        />
      </div>

      {/* Main Content Area (~40% Left Content / ~60% Open Architectural Photography) */}
      <div className="max-w-[1420px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 w-full my-auto pt-4 sm:pt-8">
        <div className="max-w-lg xl:max-w-xl space-y-5">
          {/* Eyebrow */}
          <div data-hero-fade className="eyebrow text-gold flex items-center gap-3">
            <span className="w-7 h-[1.5px] bg-gold inline-block" />
            <span>{COMPANY_INFO.eyebrow}</span>
          </div>

          {/* Single H1 */}
          <h1
            data-hero-headline
            className="font-display font-semibold tracking-tight text-white leading-[1.08]"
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

          {/* Supporting Description */}
          <p
            data-hero-fade
            className="text-sm sm:text-base text-white/90 max-w-md leading-relaxed"
          >
            {COMPANY_INFO.heroSupport}
          </p>

          {/* Horizontal CTA Buttons */}
          <div
            data-hero-fade
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
          >
            <a
              href="#all-projects"
              className="btn-gold-shine inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-pill text-sm font-bold shadow-soft transition-all duration-300"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-pill text-sm font-semibold text-white border border-white/40 bg-navy/55 hover:bg-navy/85 backdrop-blur-md transition-all duration-300"
            >
              <Calendar className="w-4 h-4 text-gold" />
              <span>Book Site Visit</span>
            </button>
          </div>

          {/* Four Compact Feature Highlights */}
          <div
            data-hero-fade
            className="pt-5 mt-3 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-0 sm:divide-x sm:divide-white/20"
          >
            {HERO_FEATURE_HIGHLIGHTS.map((feat, idx) => {
              const Icon = iconMap[feat.icon] || ShieldCheck;
              return (
                <div
                  key={feat.id}
                  className={`flex items-center sm:flex-col sm:items-start gap-2 sm:gap-1.5 ${
                    idx > 0 ? "sm:pl-4" : ""
                  } ${idx < 3 ? "sm:pr-3" : ""}`}
                >
                  <Icon className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-[11px] sm:text-xs font-medium text-white leading-tight">
                    {feat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Flow Featured Project Card */}
        <div className="mt-8 lg:hidden max-w-md">
          {renderFeaturedCard("rounded-card")}
        </div>
      </div>

      {/* Desktop Featured Project Card — Small Equal Padding from Bottom & Right */}
      <div
        data-hero-fade
        className="hidden lg:block absolute right-5 bottom-5 z-20 w-[390px] xl:w-[440px]"
      >
        {renderFeaturedCard()}
      </div>

      {/* Centered Bottom Slide Indicators */}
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
