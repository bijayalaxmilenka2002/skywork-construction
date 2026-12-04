import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin, Pause, Play } from "lucide-react";

export default function HeroFeaturedCard({
  current,
  activeSlide,
  totalSlides,
  isPlaying,
  controlsHovered,
  autoplayMs,
  onPrev,
  onNext,
  onTogglePlay,
  onMouseEnter,
  onMouseLeave,
  extraClass = "",
}) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`relative overflow-hidden bg-navy border border-white/20 rounded-card p-2.5 sm:p-3 flex items-center justify-between gap-2.5 sm:gap-3.5 shadow-soft ${extraClass}`.trim()}
    >
      <Link
        href={current.href}
        className="relative w-14 h-12 sm:w-20 sm:h-14 rounded-[6px] overflow-hidden shrink-0 border border-white/15 group"
      >
        <img
          src={current.thumb}
          alt={current.project}
          width={160}
          height={90}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
      </Link>

      <Link href={current.href} className="min-w-0 flex-1 group">
        <div className="text-[10px] uppercase tracking-[0.12em] text-gold font-semibold truncate">
          0{activeSlide + 1} / 0{totalSlides} · Featured Project
        </div>
        <div className="font-display text-sm sm:text-lg font-semibold text-white group-hover:text-gold transition-colors truncate">
          {current.project}
        </div>
        <div className="flex items-center gap-1 text-[11px] text-white/80 truncate">
          <MapPin className="w-3 h-3 text-gold shrink-0" />
          <span className="truncate">{current.location}</span>
        </div>
      </Link>

      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous featured project"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/25 hover:border-gold text-white hover:text-gold flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gold text-white hover:bg-gold-hover flex items-center justify-center transition-colors duration-200 shadow-sm"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next featured project"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/25 hover:border-gold text-white hover:text-gold flex items-center justify-center transition-colors"
        >
          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>

      {isPlaying && !controlsHovered && (
        <span
          key={activeSlide}
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] bg-gold"
          style={{
            animation: `heroProgress ${autoplayMs}ms linear forwards`,
          }}
        />
      )}
    </div>
  );
}
