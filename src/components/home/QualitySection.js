import Image from "next/image";
import Link from "next/link";
import { Check, ShieldCheck, Award, Layers, Sparkles } from "lucide-react";

export default function QualitySection() {
  const qualityPillars = [
    {
      title: "Earthquake-Resistant RCC Framing",
      description: "Structures calculated and certified according to seismic zone safety codes, using certified high-yield deformed TMT bars."
    },
    {
      title: "Certified Masonry & Concrete",
      description: "High-grade CC blocks, fly ash and first-grade red bricks bonded with precision mortar ratios for thermal and structural durability."
    },
    {
      title: "German-Grade UPVC & Glazing",
      description: "Weather-resistant multi-chamber UPVC windows with mosquito mesh and toughened safety glass for acoustics and energy efficiency."
    },
    {
      title: "ISI-Certified Electrical & Plumbing",
      description: "Fire-retardant concealed copper wiring with modular safety breakers and ISI European sanitary installations."
    }
  ];

  return (
    <section className="py-24 bg-slate-50/70 border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Quality Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-600 uppercase tracking-widest px-3 py-1 rounded-md bg-brand-50 border border-brand-100">
              <span>UNCOMPROMISING STANDARDS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Quality Built Into <br />
              <span className="text-brand-600">Every Detail.</span>
            </h2>

            <p className="text-base text-slate-700 leading-relaxed font-medium">
              We never take shortcuts. From deep foundation engineering to the final layer of weather-resistant exterior paint, every Sky Work residence adheres to rigorous construction standards.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
              {qualityPillars.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2 hover:border-brand-300 transition-colors"
                >
                  <div className="flex items-center space-x-2 text-brand-600">
                    <ShieldCheck className="w-5 h-5 shrink-0" />
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 text-sm font-bold text-brand-600 hover:text-brand-700 underline underline-offset-4"
              >
                <span>Read more about our engineering and materials</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Actual Construction & Architectural Photograph */}
          <div className="lg:col-span-6">
            <div className="relative h-[480px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
              <Image
                src="/images/projects/construction-quality-hero.png"
                alt="Sky Work Construction site quality inspection"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              {/* Overlay Quality Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-white/10 text-white">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-600 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold">100% Quality Inspected</h5>
                    <p className="text-xs text-slate-300">
                      Multi-tier inspection protocols before final handover.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
