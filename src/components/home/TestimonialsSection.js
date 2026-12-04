import { ExternalLink } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { TESTIMONIALS } from "@/data/testimonials";

/**
 * Homeowner Stories:
 * Asymmetrical 2-column layout (Featured Navy Highlight Quote + Structured Review List).
 */
export default function TestimonialsSection() {
  const leadTestimonial = TESTIMONIALS[0];
  const secondaryTestimonials = TESTIMONIALS.slice(1);

  return (
    <section className="section-pad bg-sand border-t border-line">
      <div className="container-arch">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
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
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-navy-700 border border-line bg-white px-4 py-2.5 rounded-pill shadow-soft transition-colors duration-200 self-start sm:self-auto"
          >
            <span>Read Google Reviews</span>
            <ExternalLink className="w-3.5 h-3.5 text-gold" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 5 Columns: Lead Featured Homeowner Quote */}
          {leadTestimonial && (
            <article className="lg:col-span-5 bg-navy text-white rounded-card p-7 sm:p-8 shadow-soft flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold block">
                  {leadTestimonial.rating}.0 / 5.0 Rated • {leadTestimonial.project}
                </span>
                <blockquote className="font-display text-lg sm:text-xl text-white leading-relaxed">
                  “{leadTestimonial.quote}”
                </blockquote>
              </div>

              <div className="pt-4 border-t border-white/15">
                <div className="text-sm font-semibold text-white">
                  {leadTestimonial.author}
                </div>
                <div className="text-xs text-white/70 mt-0.5">
                  {leadTestimonial.project} • {leadTestimonial.date}
                </div>
              </div>
            </article>
          )}

          {/* Right 7 Columns: Structured Review Rows */}
          <div className="lg:col-span-7 bg-white rounded-card border border-line shadow-soft divide-y divide-line flex flex-col justify-between">
            {secondaryTestimonials.map((t) => (
              <article key={t.author} className="p-6 sm:p-7 flex flex-col justify-between gap-4 flex-1">
                <div className="space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold block">
                    {t.rating}.0 / 5.0 • {t.project}
                  </span>
                  <blockquote className="text-sm sm:text-base text-ink leading-relaxed">
                    “{t.quote}”
                  </blockquote>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-2">
                  <span className="font-semibold text-navy">{t.author}</span>
                  <span className="text-muted">{t.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
