import { TRUST_STRIP_STATS } from "@/data/companyData";

/**
 * Four-Column Horizontal Specification Strip:
 * Clean typographic metrics without decorative icon clutter.
 */
export default function TrustStripSection() {
  return (
    <section
      id="trust-strip"
      aria-label="Verified project specifications and legal compliance"
      className="relative z-20 pt-6 pb-8 bg-sand"
    >
      <div className="max-w-[1420px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-white rounded-[12px] border border-line shadow-soft overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-line">
            {TRUST_STRIP_STATS.map((item, idx) => (
              <div
                key={item.id}
                className={`p-5 sm:p-6 ${
                  idx % 2 === 1 ? "sm:border-l sm:border-line lg:border-l-0" : ""
                } ${idx >= 2 ? "sm:border-t sm:border-line lg:border-t-0" : ""}`}
              >
                <div className="font-display text-2xl sm:text-3xl font-bold text-navy leading-none tabular-nums">
                  {item.value}
                </div>
                <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-muted mt-2">
                  {item.label}
                </div>
                {item.subValue && (
                  <div className="text-xs text-navy-700 font-medium mt-1 truncate">
                    {item.subValue}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
