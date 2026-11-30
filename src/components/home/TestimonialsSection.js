import { Star, Quote, CheckCircle2 } from "lucide-react";
import { TESTIMONIALS } from "@/data/companyData";

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-slate-50/80 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-600 uppercase tracking-widest px-3 py-1 rounded-md bg-brand-50 border border-brand-100">
            <span>CLIENT EXPERIENCES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            What Our Customers Say.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Our happy homeowners speak for us. Real feedback from families who placed their trust in Sky Work Construction.
          </p>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-md flex flex-col justify-between hover:border-brand-300 hover:shadow-xl transition-all duration-300"
            >
              <div className="space-y-4">
                {/* 5-Star Rating */}
                <div className="flex items-center space-x-1 text-amber-400">
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-slate-700 text-sm leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{t.author}</h4>
                  <div className="text-xs text-brand-600 font-semibold">{t.project}</div>
                </div>
                <div className="flex items-center space-x-1 text-emerald-600 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Buyer</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
