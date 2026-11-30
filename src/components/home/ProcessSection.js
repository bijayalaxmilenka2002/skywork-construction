import { SIX_D_PROCESS } from "@/data/companyData";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function ProcessSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-600 uppercase tracking-widest px-3 py-1 rounded-md bg-brand-50 border border-brand-100">
            <span>OUR SYSTEMATIC APPROACH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Our 6-D Construction Process
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            From initial site visit to key handover, our structured methodology ensures seamless transparency, rigorous quality control, and zero surprises.
          </p>
        </div>

        {/* 6-D Process Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {SIX_D_PROCESS.map((p, idx) => (
            <div
              key={p.step}
              className="relative bg-slate-50 rounded-2xl p-8 border border-slate-200/80 hover:border-brand-400 hover:shadow-xl hover:shadow-brand-500/5 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Step Number */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-4xl font-extrabold text-brand-600 font-display">
                  {p.step}.
                </span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-white px-3 py-1 rounded-full border border-slate-200">
                  Phase {p.step}
                </span>
              </div>

              {/* Title & Desc */}
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {p.desc}
                </p>
              </div>

              {/* Bottom accent indicator */}
              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center text-xs font-semibold text-brand-600">
                <CheckCircle2 className="w-4 h-4 mr-1.5" />
                <span>Verified Milestones Handled</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
