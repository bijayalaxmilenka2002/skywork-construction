import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * Reusable inner-page navy hero header with breadcrumbs, eyebrow, display H1, and summary.
 */
export default function PageHeroBanner({
  currentLabel,
  eyebrow,
  title,
  description,
  compact = true,
  className = "",
}) {
  const paddingClasses = compact
    ? "pt-28 pb-16 sm:pt-36 sm:pb-20"
    : "pt-28 pb-20 sm:pt-36 sm:pb-24";

  return (
    <section
      className={`relative ${paddingClasses} bg-navy text-white overflow-hidden ${className}`.trim()}
    >
      <div className="container-arch relative z-10 space-y-5">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-white/70"
        >
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gold font-semibold">{currentLabel}</span>
        </nav>

        <div className="max-w-3xl space-y-4">
          {eyebrow && (
            <div className="eyebrow text-gold flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>{eyebrow}</span>
            </div>
          )}

          <h1 className="font-display font-semibold text-white">{title}</h1>

          {description && (
            <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
