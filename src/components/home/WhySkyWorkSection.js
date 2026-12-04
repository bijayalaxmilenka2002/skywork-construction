import { WHY_SKY_WORK } from "@/data/services";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";

export default function WhySkyWorkSection() {
  return (
    <SectionContainer bg="white" className="border-y border-line">
      <SectionHeader
        eyebrow="Why Sky Work"
        title="Clear Pricing, Prime Access & Direct Support"
        className="max-w-2xl mb-12"
      />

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
    </SectionContainer>
  );
}
