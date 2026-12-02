import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowUpRight,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";
import { initHeroAntiGravity, prefersReducedMotion } from "@/utils/animations";

const HERO_SLIDES = [
  {
    src: "/images/optimized/cloud-elite-hero.webp",
    alt: "Cloud Elite 4 BHK Duplex Architecture in Janla, Bhubaneswar",
    title: "Cloud Elite",
    location: "Janla • 50m from NH-16",
    href: "/projects/cloud-elite",
  },
  {
    src: "/images/optimized/contemporary-duplex.webp",
    alt: "Skywork Gravity Contemporary G+1 Duplex Villa in Gohira Chak",
    title: "Skywork Gravity",
    location: "Gohira Chak, Bhubaneswar",
    href: "/projects/skywork-gravity",
  },
  {
    src: "/images/optimized/sky-villas.webp",
    alt: "Sky Villas Evening Illumination in Patia Extension, Bhubaneswar",
    title: "Sky Villas",
    location: "Patia Extension, Bhubaneswar",
    href: "/projects/sky-villas",
  },
  {
    src: "/images/optimized/sky-greens.webp",
    alt: "Sky Greens Landscaped Residential Entrance on Chandaka Road",
    title: "Sky Greens",
    location: "Chandaka Road, Bhubaneswar",
    href: "/projects/sky-greens",
  },
  {
    src: "/images/optimized/villa-side-elevation.webp",
    alt: "Contemporary Villa Side Elevation and Private Balconies",
    title: "Sky Villas Elevation",
    location: "Patia Extension, Bhubaneswar",
    href: "/projects/sky-villas",
  },
  {
    src: "/images/optimized/sky-habitat.webp",
    alt: "Sky Habitat Residential Development near SUM Hospital, Bhubaneswar",
    title: "Sky Habitat",
    location: "Near SUM Hospital, Bhubaneswar",
    href: "/projects/sky-habitat",
  },
];

export default function HeroSection({ onOpenEnquiry }) {
  const heroRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const cleanup = initHeroAntiGravity(heroRef.current);
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  // Autoplay regular architectural images every 4.5s
  useEffect(() => {
    if (!isPlaying || isHovered || prefersReducedMotion()) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered]);

  const headlineWords = COMPANY_INFO.heroHeadline.split(" ");
  const current = HERO_SLIDES[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      ref={heroRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-navy text-white pt-24 pb-16 sm:pb-20 lg:pb-24"
    >
      {/* Full-Bleed Highlighted Auto-Playing Image Carousel */}
      <div data-hero-bg className="absolute inset-0 z-0 overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? "opacity-100 z-[1]" : "opacity-0 z-0"
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                width={1600}
                height={900}
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "auto"}
                className={`w-full h-full object-cover object-center transition-transform duration-[5500ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Subtle Top Scrim for Transparent Navbar Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-navy/70 to-transparent z-[2]"
        />

        {/* Localized Bottom-Left Scrim — Keeps Architectural Images Bright & Highlighted */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-navy/90 via-navy/35 to-transparent z-[2]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy/85 via-navy/30 to-transparent z-[2]"
        />
      </div>

      {/* Subtle Anti-Gravity Translucent Cloud Layers */}
      <div
        aria-hidden="true"
        data-cloud-layer
        data-mouse-depth="10"
        className="pointer-events-none absolute -top-20 -left-16 w-[380px] h-[180px] rounded-full bg-white/10 blur-3xl z-[3]"
      />
      <div
        aria-hidden="true"
        data-cloud-layer
        data-mouse-depth="-12"
        className="pointer-events-none absolute top-1/4 right-[-60px] w-[420px] h-[200px] rounded-full bg-gold/10 blur-3xl z-[3]"
      />

      {/* Foreground Content: Text Anchored in Left Corner + Autoplay Controls on Bottom Right */}
      <div className="container-arch relative z-10 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Bottom-Left Corner Text Block */}
          <div className="max-w-lg space-y-4 sm:space-y-5">
            <div data-hero-fade className="eyebrow text-gold flex items-center gap-2.5">
              <span className="w-7 h-[1.5px] bg-gold inline-block" />
              <span>{COMPANY_INFO.eyebrow}</span>
            </div>

            <h1 className="font-display font-semibold tracking-tight text-white drop-shadow-sm">
              {headlineWords.map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block overflow-hidden mr-[0.25em] align-bottom"
                >
                  <span data-hero-word className="inline-block">
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <p
              data-hero-fade
              className="text-sm sm:text-base text-white/90 leading-relaxed drop-shadow-sm"
            >
              {COMPANY_INFO.heroSupport}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              data-hero-fade
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
            >
              <a
                href="#all-projects"
                data-magnetic
                className="btn-gold-shine inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-pill text-sm font-bold shadow-soft transition-all duration-300"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                data-magnetic
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-pill text-sm font-semibold text-white border border-white/35 bg-navy/60 hover:bg-navy/85 backdrop-blur-md transition-all duration-300"
              >
                <Calendar className="w-4 h-4 text-gold" />
                <span>Book Site Visit</span>
              </button>
            </div>
          </div>

          {/* Bottom-Right Compact Autoplay Image Pill & Controls */}
          <div
            data-hero-fade
            className="self-start lg:self-end bg-navy/75 backdrop-blur-md border border-white/20 rounded-card px-4 py-3 flex items-center gap-4 shadow-soft"
          >
            <Link href={current.href} className="min-w-0 group">
              <div className="text-[10px] uppercase tracking-[0.14em] text-gold font-semibold">
                0{activeSlide + 1} / 0{HERO_SLIDES.length} · Featured View
              </div>
              <div className="text-xs sm:text-sm font-semibold text-white flex items-center gap-1 group-hover:text-gold transition-colors truncate">
                <span>{current.title}</span>
                <span className="text-white/60 font-normal hidden sm:inline">
                  — {current.location}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gold shrink-0" />
              </div>
            </Link>

            <div className="flex items-center gap-1.5 border-l border-white/15 pl-3 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous hero image"
                className="p-1.5 rounded-full hover:bg-white/15 text-white/85 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause image slideshow" : "Play image slideshow"}
                className="p-1.5 rounded-full hover:bg-white/15 text-gold transition-colors"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next hero image"
                className="p-1.5 rounded-full hover:bg-white/15 text-white/85 hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Slide Progress Dots */}
        <div className="flex items-center gap-2 mt-5">
          {HERO_SLIDES.map((s, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={s.src}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Show ${s.title}`}
                className={`h-1 rounded-pill transition-all duration-500 ${
                  isActive ? "w-10 bg-gold" : "w-4 bg-white/35 hover:bg-white/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
