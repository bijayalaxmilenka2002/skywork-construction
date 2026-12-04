import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CONSTRUCTION_PROGRESS } from "@/data/companyData";

/**
 * Construction Progress:
 * Asymmetrical 2-column milestone list & site photo preview (replaces 3-column equal card grid).
 */
export default function ConstructionProgressSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStage = CONSTRUCTION_PROGRESS[activeIdx] || CONSTRUCTION_PROGRESS[0];

  return (
    <section className="section-pad bg-sand-alt border-y border-line">
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 5 Columns: Header + Structured Stage Selector List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="eyebrow text-navy-700 flex items-center gap-3">
                <span className="w-7 h-[1.5px] bg-gold" />
                <span>Site Updates</span>
              </div>
              <h2 className="font-display font-semibold text-navy">
                Construction Progress
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Dated site photographs documenting structural framing, exterior elevation work, and community infrastructure across Skywork Gravity.
              </p>
            </div>

            <div className="bg-white rounded-card border border-line shadow-soft divide-y divide-line overflow-hidden">
              {CONSTRUCTION_PROGRESS.map((item, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full p-5 text-left transition-colors duration-200 flex items-start justify-between gap-4 ${
                      isActive
                        ? "bg-navy text-white"
                        : "bg-white text-ink hover:bg-sand/60"
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
                        <span className={isActive ? "text-gold" : "text-gold"}>
                          {item.date}
                        </span>
                        <span aria-hidden="true" className={isActive ? "text-white/30" : "text-line"}>
                          •
                        </span>
                        <span className={isActive ? "text-white/80" : "text-muted"}>
                          {item.stage}
                        </span>
                      </div>
                      <h3
                        className={`font-display text-lg font-semibold leading-snug ${
                          isActive ? "text-white" : "text-navy"
                        }`}
                      >
                        {item.project}
                      </h3>
                      <p
                        className={`text-xs leading-relaxed ${
                          isActive ? "text-white/80" : "text-muted"
                        }`}
                      >
                        {item.caption}
                      </p>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-200 ${
                        isActive ? "text-gold translate-x-0.5" : "text-muted"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 7 Columns: Featured Site Photograph */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-white rounded-card border border-line shadow-soft overflow-hidden flex-1 flex flex-col">
              <div className="relative aspect-[16/10] lg:flex-1 lg:min-h-[340px] w-full overflow-hidden bg-navy">
                <img
                  src={activeStage.image}
                  alt={`${activeStage.project} – ${activeStage.stage} (${activeStage.date})`}
                  width={activeStage.width}
                  height={activeStage.height}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-opacity duration-200"
                />
              </div>

              <div className="p-5 sm:p-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold block">
                    {activeStage.stage} • {activeStage.date}
                  </span>
                  <p className="text-sm font-medium text-navy mt-0.5">
                    {activeStage.caption}
                  </p>
                </div>
                <span className="text-xs font-semibold text-muted shrink-0">
                  0{activeIdx + 1} / 0{CONSTRUCTION_PROGRESS.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
