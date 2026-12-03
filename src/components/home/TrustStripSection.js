import { useEffect, useRef } from "react";
import { Building2, Award, Layers, Users } from "lucide-react";
import { TRUST_STRIP_STATS } from "@/data/companyData";
import { initCounters } from "@/utils/animations";

/**
 * Four-Column Horizontal Statistics Panel:
 * Positioned immediately below the hero section without overlapping hero content.
 */
export default function TrustStripSection() {
  const stripRef = useRef(null);

  useEffect(() => {
    const cleanup = initCounters(stripRef.current);
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  const iconMap = {
    Building2,
    Award,
    Layers,
    Users,
  };

  return (
    <section
      id="trust-strip"
      ref={stripRef}
      aria-label="Verified company statistics and registration"
      className="relative z-20 -mt-8 sm:-mt-10 pb-8 bg-sand"
    >
      <div className="max-w-[1420px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-white rounded-[12px] border border-line shadow-soft overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-line">
            {TRUST_STRIP_STATS.map((item, idx) => {
              const Icon = iconMap[item.icon] || Building2;
              return (
                <div
                  key={item.id}
                  className={`p-5 sm:p-7 flex items-center gap-4 ${
                    idx % 2 === 1 ? "border-l border-line lg:border-l-0" : ""
                  } ${idx >= 2 ? "border-t border-line lg:border-t-0" : ""}`}
                >
                  <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center shrink-0 border border-line">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>

                  <div className="min-w-0">
                    <div className="font-display text-2xl sm:text-3xl font-bold text-navy leading-none">
                      {item.isText ? (
                        <span>{item.value}</span>
                      ) : (
                        <span
                          data-counter={item.numericTarget}
                          data-suffix={item.suffix}
                          className="tabular-nums"
                        >
                          {item.value}
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-muted mt-1.5">
                      {item.label}
                    </div>
                    {item.subValue && (
                      <div className="text-[10px] text-navy-700 font-medium mt-0.5 truncate">
                        {item.subValue}
                      </div>
                    )}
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
