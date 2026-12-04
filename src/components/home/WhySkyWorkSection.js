import { WHY_SKY_WORK } from "@/data/companyData";

export default function WhySkyWorkSection() {
  return (
    <section className="section-pad bg-white border-y border-line">
      <div className="container-arch">
        <div className="max-w-2xl space-y-3 mb-12">
          <div className="eyebrow text-navy-700 flex items-center gap-3">
            <span className="w-7 h-[1.5px] bg-gold" />
            <span>Why Sky Work</span>
          </div>
          <h2 className="font-display font-semibold text-navy">
            Clear Pricing, Prime Access &amp; Direct Support
          </h2>
        </div>

        {/* 4 Clean Specification Tiles Without Decorative Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_SKY_WORK.map((item, idx) => (
            <div
              key={item.id}
              className="bg-sand rounded-card p-6 border border-line shadow-soft space-y-3 transition-colors duration-200 hover:border-gold"
            >
              <div className="text-xs font-bold tracking-[0.16em] text-gold">
                0{idx + 1}
              </div>
              <h3 className="font-display text-xl font-semibold text-navy">
                {item.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{item.proof}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
