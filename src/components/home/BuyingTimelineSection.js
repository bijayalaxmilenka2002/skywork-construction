import { useEffect, useRef } from "react";
import { Compass, Layers, FileCheck, HardHat, KeyRound } from "lucide-react";
import { BUYING_TIMELINE } from "@/data/companyData";
import { initTimelineDraw } from "@/utils/animations";

export default function BuyingTimelineSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cleanup = initTimelineDraw(sectionRef.current);
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  const iconMap = {
    Compass,
    Layers,
    FileCheck,
    HardHat,
    KeyRound,
  };

  return (
    <section ref={sectionRef} className="section-pad bg-sand overflow-hidden">
      <div className="container-arch">
        <div data-lift-up className="max-w-2xl space-y-3 mb-14">
          <div className="eyebrow text-navy-700 flex items-center gap-3">
            <span className="w-7 h-[1.5px] bg-gold" />
            <span>How Buying Works</span>
          </div>
          <h2 className="font-display font-semibold text-navy">
            Five Clear Steps From Visit to Handover
          </h2>
        </div>

        {/* Desktop Horizontal Timeline with Animated SVG Connecting Line */}
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 4"
            preserveAspectRatio="none"
            className="hidden lg:block absolute top-7 left-[8%] right-[8%] w-[84%] h-1 pointer-events-none"
          >
            <line
              x1="0"
              y1="2"
              x2="1000"
              y2="2"
              stroke="#E3DDD0"
              strokeWidth="2"
            />
            <line
              data-timeline-line
              x1="0"
              y1="2"
              x2="1000"
              y2="2"
              stroke="#C8963E"
              strokeWidth="2.5"
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {BUYING_TIMELINE.map((step, idx) => {
              const Icon = iconMap[step.icon] || Compass;
              return (
                <div
                  key={step.step}
                  data-timeline-step
                  className="bg-white lg:bg-transparent rounded-card lg:rounded-none p-5 lg:p-0 border border-line lg:border-0 shadow-soft lg:shadow-none flex lg:flex-col items-start gap-4"
                >
                  {/* Levitating Step Icon */}
                  <div
                    data-float={idx % 2 === 0 ? "true" : undefined}
                    className="w-14 h-14 rounded-full bg-navy text-gold border-4 border-sand shadow-soft flex items-center justify-center shrink-0"
                  >
                    <Icon className="w-5 h-5" />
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
