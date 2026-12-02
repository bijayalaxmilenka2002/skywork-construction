import { Calendar } from "lucide-react";
import { CONSTRUCTION_PROGRESS } from "@/data/companyData";

export default function ConstructionProgressSection() {
  return (
    <section className="section-pad bg-sand-alt border-y border-line">
      <div className="container-arch">
        <div
          data-lift-up
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-xl">
            <div className="eyebrow text-navy-700 flex items-center gap-3">
              <span className="w-7 h-[1.5px] bg-gold" />
              <span>Site Updates</span>
            </div>
            <h2 className="font-display font-semibold text-navy">
              Construction Progress
            </h2>
            <p className="text-sm sm:text-base text-muted">
              Dated site photographs documenting structural framing, exterior elevation work, and community infrastructure across active developments.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {CONSTRUCTION_PROGRESS.map((item) => (
            <article
              key={item.id}
              data-lift-up
              className="bg-white rounded-card overflow-hidden border border-line shadow-soft flex flex-col"
            >
              <div
                data-clip-lift
                className="relative aspect-[16/10] w-full overflow-hidden bg-navy"
              >
                <img
                  src={item.image}
                  alt={`${item.project} – ${item.stage} (${item.date})`}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-6 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy-700 bg-sand px-2.5 py-1 rounded-pill border border-line">
                    <Calendar className="w-3 h-3 text-gold" />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-navy">
                    {item.project}
                  </h3>
                  <div className="text-xs font-semibold text-gold uppercase tracking-wider">
                    {item.stage}
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{item.caption}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
