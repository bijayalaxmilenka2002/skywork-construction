import {
  ShieldCheck,
  MapPin,
  Compass,
  Clock,
  Home,
  Headphones
} from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/companyData";

export default function WhyChooseSection() {
  const iconMap = {
    ShieldCheck: ShieldCheck,
    MapPin: MapPin,
    Compass: Compass,
    Clock: Clock,
    Home: Home,
    Headphones: Headphones
  };

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-400 uppercase tracking-widest px-3 py-1 rounded-md bg-white/5 border border-white/10">
            <span>THE SKY WORK PROMISE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Why Choose Sky Work Construction?
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            At Sky Work Construction, we don’t just build houses — we build homes filled with emotions, security, and peace of mind. With a focus on quality, transparency, and timely delivery, we are redefining residential living in Bhubaneswar.
          </p>
        </div>

        {/* 3-Column Luxury Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = iconMap[item.icon] || ShieldCheck;
            return (
              <div
                key={item.id}
                className="bg-slate-800/60 hover:bg-slate-800/90 border border-slate-700/60 hover:border-brand-500/50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-500/10 text-brand-400 border border-brand-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                  <Icon className="w-7 h-7" />
                </div>
                <div className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-1.5">
                  0{index + 1} · Feature
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
