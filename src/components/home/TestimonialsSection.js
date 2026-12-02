import { ExternalLink } from "lucide-react";
import { COMPANY_INFO, TESTIMONIALS } from "@/data/companyData";

function StarIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className="w-4 h-4 text-gold"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="section-pad bg-sand border-t border-line">
      <div className="container-arch">
        <div
          data-lift-up
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-xl">
            <div className="eyebrow text-navy-700 flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>Homeowner Stories</span>
            </div>
            <h2 className="font-display font-semibold text-navy">
              Words From Our Residents
            </h2>
          </div>

          <a
            href={COMPANY_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-navy-700 border border-line bg-white px-4 py-2.5 rounded-pill shadow-soft transition-colors self-start sm:self-auto"
          >
            <span>Read Google Reviews</span>
            <ExternalLink className="w-3.5 h-3.5 text-gold" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.author}
              data-lift-up
              className="bg-white rounded-card p-6 sm:p-7 border border-line shadow-soft flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1" aria-label={`${t.rating} out of 5 stars`}>
                  {[...Array(t.rating)].map((_, idx) => (
                    <StarIcon key={idx} />
                  ))}
                </div>
                <blockquote className="text-sm sm:text-base text-ink leading-relaxed">
                  “{t.quote}”
                </blockquote>
              </div>

              <div className="pt-4 border-t border-line flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-navy text-gold font-display font-semibold text-sm flex items-center justify-center shrink-0">
                  {t.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-navy truncate">
                    {t.author}
                  </div>
                  <div className="text-xs text-muted">
                    {t.project} • {t.date}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
