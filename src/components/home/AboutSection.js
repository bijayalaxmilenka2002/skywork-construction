import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

export default function AboutSection() {
  return (
    <section className="py-24 bg-slate-50/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Architectural Photo with Floating Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[440px] sm:h-[520px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
              <Image
                src="/images/projects/skywork-gravity-villa.png"
                alt="Skywork Gravity Villa - Sky Work Construction"
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-4 sm:bottom-8 sm:-right-8 bg-white p-5 sm:p-6 rounded-2xl shadow-2xl border border-slate-100 max-w-xs animate-in fade-in duration-500">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xl">
                  SW
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                    Odisha Real Estate
                  </div>
                  <div className="text-sm font-extrabold text-slate-900">
                    Bhubaneswar, India
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-2.5 pt-2 border-t border-slate-100">
                Ethical construction & transparent property development.
              </p>
            </div>
          </div>

          {/* Right Column: About Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 text-xs font-extrabold text-brand-600 uppercase tracking-widest px-3 py-1 rounded-md bg-brand-50 border border-brand-100">
              <span>ABOUT SKY WORK</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Building More Than <br />
              <span className="text-brand-600">Just Homes.</span>
            </h2>

            <p className="text-base text-slate-700 leading-relaxed font-medium">
              {COMPANY_INFO.whoAreWe}
            </p>

            <p className="text-sm text-slate-600 leading-relaxed">
              {COMPANY_INFO.detailedApproach.slice(0, 320)}...
            </p>

            {/* Key Mission Highlights */}
            <div className="space-y-3 pt-2">
              {COMPANY_INFO.mission.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-slate-800">{item}</span>
                </div>
              ))}
            </div>

            {/* Learn More Action Button */}
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2.5 bg-slate-900 hover:bg-brand-600 text-white font-bold px-7 py-3.5 rounded-xl text-sm transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
