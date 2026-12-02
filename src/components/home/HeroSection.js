import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, ArrowDown, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";
import { initHeroAntiGravity } from "@/utils/animations";

export default function HeroSection({ onOpenEnquiry }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const cleanup = initHeroAntiGravity(heroRef.current);
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  const headlineWords = COMPANY_INFO.heroHeadline.split(" ");

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-navy text-white pt-24 pb-20 lg:pt-28 lg:pb-24"
    >
      {/* Background Architectural Image with Slow Scroll Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          data-hero-bg
          src="/images/optimized/cloud-elite-hero.webp"
          alt="Cloud Elite 4 BHK Duplex Architecture by Sky Work Construction in Bhubaneswar"
          width={1600}
          height={893}
          fetchPriority="high"
          className="w-full h-[115%] -top-[5%] relative object-cover object-center"
        />
        {/* Soft Navy Gradient Overlay for WCAG AA Text Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/60"
        />
      </div>

      {/* 4 Translucent Anti-Gravity Cloud / Shape Layers */}
      <div
        aria-hidden="true"
        data-cloud-layer
        data-mouse-depth="10"
        className="pointer-events-none absolute -top-24 -left-16 w-[440px] h-[220px] rounded-full bg-white/10 blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        data-cloud-layer
        data-mouse-depth="-14"
        className="pointer-events-none absolute top-1/4 right-[-80px] w-[520px] h-[260px] rounded-full bg-gold/15 blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        data-cloud-layer
        data-mouse-depth="12"
        className="pointer-events-none absolute bottom-12 left-1/4 w-[380px] h-[180px] rounded-full bg-navy-700/40 blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        data-cloud-layer
        data-mouse-depth="-8"
        className="pointer-events-none hidden lg:block absolute top-1/3 left-1/2 w-[300px] h-[140px] rounded-full bg-white/5 blur-2xl z-0"
      />

      {/* Hero Foreground Content */}
      <div className="container-arch relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 8 Columns: Single H1 & CTAs */}
          <div className="lg:col-span-8 space-y-6">
            <div data-hero-fade className="eyebrow text-gold flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-gold inline-block" />
              <span>{COMPANY_INFO.eyebrow}</span>
            </div>

            {/* Mask-Reveal Headline Words Rising from y:+60 */}
            <h1 className="font-display font-semibold tracking-tight text-white">
              {headlineWords.map((word, idx) => (
                <span key={idx} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
                  <span data-hero-word className="inline-block">
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <p
              data-hero-fade
              className="text-base sm:text-lg text-white/85 max-w-xl leading-relaxed"
            >
              {COMPANY_INFO.heroSupport}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              data-hero-fade
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <a
                href="#all-projects"
                data-magnetic
                className="btn-gold-shine inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-pill text-sm font-bold shadow-soft transition-all duration-300"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                data-magnetic
                onClick={() => onOpenEnquiry()}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-pill text-sm font-semibold text-white border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all duration-300"
              >
                <Calendar className="w-4 h-4 text-gold" />
                <span>Book Site Visit</span>
              </button>
            </div>
          </div>

          {/* Right 4 Columns: Floating Anti-Gravity CTA / Info Card */}
          <div className="lg:col-span-4" data-hero-fade>
            <div
              data-float
              data-mouse-depth="12"
              className="bg-sand text-ink rounded-card p-6 shadow-lift border border-line space-y-4 max-w-sm lg:ml-auto"
            >
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="eyebrow text-navy-700 text-[11px]">Featured Release</span>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-pill bg-navy text-white">
                  Ongoing
                </span>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-navy">
                  Cloud Elite
                </h2>
                <p className="text-xs text-muted mt-1 leading-relaxed">
                  4 BHK Duplexes • 50m from NH-16 • Rooftop Garden Living, Janla
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-success font-semibold pt-1">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Vastu Compliant • Clear Titles</span>
              </div>

              <a
                href="#cloud-elite"
                className="inline-flex items-center justify-between w-full pt-3 border-t border-line text-xs font-bold text-navy hover:text-navy-700 transition-colors group"
              >
                <span>Explore Cloud Elite</span>
                <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Slow Scroll-Down Indicator */}
      <a
        href="#trust-strip"
        aria-label="Scroll down to company credentials"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 text-white/70 hover:text-gold transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold">
          Scroll
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
