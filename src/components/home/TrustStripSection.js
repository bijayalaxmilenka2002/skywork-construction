import { useEffect, useRef } from "react";
import { TRUST_STRIP_STATS } from "@/data/companyData";
import { initCounters } from "@/utils/animations";

export default function TrustStripSection() {
  const stripRef = useRef(null);

  useEffect(() => {
    const cleanup = initCounters(stripRef.current);
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <section
      id="trust-strip"
      ref={stripRef}
      aria-label="Company trust metrics and registration"
      className="relative z-20 -mt-8 sm:-mt-12"
    >
      <div className="container-arch">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {TRUST_STRIP_STATS.map((item) => (
            <div
              key={item.id}
              data-float
              className="bg-white rounded-card p-6 border border-line shadow-soft flex flex-col justify-between transition-shadow duration-300 hover:shadow-lift"
            >
              <div className="text-[11px] uppercase tracking-[0.12em] font-semibold text-muted">
                {item.label}
              </div>

              <div className="mt-2 font-display font-semibold text-navy tracking-tight">
                {item.isText ? (
                  <span className="text-base sm:text-lg break-all">{item.value}</span>
                ) : (
                  <span
                    data-counter={item.numericTarget}
                    data-suffix={item.suffix}
                    className="text-3xl sm:text-4xl tabular-nums"
                  >
                    {item.value}
                  </span>
                )}
              </div>

              <div className="text-xs text-muted mt-1">{item.subtext}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
