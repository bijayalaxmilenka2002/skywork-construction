import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * Reusable inner-page hero banner featuring full-bleed architectural twilight photography,
 * directional navy scrims for high-contrast text, breadcrumbs, and optional accent chips.
 */
export default function PageHeroBanner({
  currentLabel,
  eyebrow,
  title,
  description,
  highlights = [],
  backgroundImage = "/images/optimized/page-banner-hero.webp",
  compact = true,
  className = "",
}) {
  const paddingClasses = compact
    ? "pt-28 pb-16 sm:pt-36 sm:pb-20"
    : "pt-32 pb-20 sm:pt-40 sm:pb-24";

  return (
    <section
      className={`relative ${paddingClasses} bg-navy text-white overflow-hidden border-b border-white/10 ${className}`.trim()}
    >
      {backgroundImage && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            width={974}
            height={576}
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#091B2C]/90 via-[#091B2C]/70 to-[#091B2C]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#091B2C]/80 via-transparent to-[#091B2C]/55"
          />
        </div>
      )}

      <div className="container-arch relative z-10 space-y-5">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-white/80"
        >
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/60" />
          <span className="text-gold font-semibold">{currentLabel}</span>
        </nav>

        <div className="max-w-2xl space-y-4">
          {eyebrow && (
            <div className="eyebrow text-gold flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>{eyebrow}</span>
            </div>
          )}

          <h1 className="font-display font-semibold text-white drop-shadow-[0_4px_16px_rgba(9,27,44,0.45)]">
            {title}
          </h1>

          {description && (
            <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed">
              {description}
            </p>
          )}

          {highlights.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-navy/90 border border-white/20 text-xs font-medium text-white/95 shadow-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
