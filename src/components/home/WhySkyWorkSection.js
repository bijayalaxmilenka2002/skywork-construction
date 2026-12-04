import { ShieldCheck, MapPin, Clock, UserCheck } from "lucide-react";
import { WHY_SKY_WORK } from "@/data/companyData";

export default function WhySkyWorkSection() {
  const iconMap = {
    ShieldCheck,
    MapPin,
    Clock,
    UserCheck,
  };

  return (
    <section className="section-pad bg-white border-y border-line">
      <div className="container-arch">
        <div data-lift-up className="max-w-2xl space-y-3 mb-12">
          <div className="eyebrow text-navy-700 flex items-center gap-3">
            <span className="w-7 h-[1.5px] bg-gold" />
            <span>Why Sky Work</span>
          </div>
          <h2 className="font-display font-semibold text-navy">
            Clear Pricing, Prime Access &amp; Direct Support
          </h2>
        </div>

        {/* 4 Feature Tiles with SVG Line Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_SKY_WORK.map((item) => {
            const Icon = iconMap[item.icon] || ShieldCheck;
            return (
              <div
                key={item.id}
                data-lift-up
                className="bg-sand rounded-card p-6 border border-line shadow-soft space-y-4 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="w-11 h-11 rounded-full bg-navy text-gold flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{item.proof}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
