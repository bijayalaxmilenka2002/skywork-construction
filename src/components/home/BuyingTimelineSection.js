import { BUYING_TIMELINE } from "@/data/companyData";

export default function BuyingTimelineSection() {
  return (
    <section className="section-pad bg-sand overflow-hidden">
      <div className="container-arch">
        <div className="max-w-2xl space-y-3 mb-12">
          <div className="eyebrow text-navy-700 flex items-center gap-3">
            <span className="w-7 h-[1.5px] bg-gold" />
            <span>How Buying Works</span>
          </div>
          <h2 className="font-display font-semibold text-navy">
            Five Clear Steps From Visit to Handover
          </h2>
        </div>

        {/* Horizontal 5-Step Process Rail */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-[8%] right-[8%] h-[2px] bg-line pointer-events-none"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {BUYING_TIMELINE.map((step) => (
              <div
                key={step.step}
                className="bg-white lg:bg-transparent rounded-card lg:rounded-none p-5 lg:p-0 border border-line lg:border-0 shadow-soft lg:shadow-none flex lg:flex-col items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-navy text-white border-4 border-sand shadow-soft flex items-center justify-center shrink-0 font-display text-sm font-bold">
                  {step.step}
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold block">
                    Step {step.step}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
