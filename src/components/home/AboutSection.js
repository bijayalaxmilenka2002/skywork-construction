import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Home } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

export default function AboutSection() {
  return (
    <section className="py-24 bg-slate-50/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Multi-Image Architectural Showcase */}
          <div className="lg:col-span-6 relative">
            {/* Primary Main Image: Skywork Gravity Villa */}
            <div className="relative h-[420px] sm:h-[480px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 group">
              <Image
                src="/images/projects/skywork-gravity-villa.png"
                alt="Skywork Gravity Villa - Sky Work Construction"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-xs font-semibold bg-black/40 backdrop-blur-md px-3 py-1 rounded-lg border border-white/15">
                Duplex Villa Front Elevation • Bhubaneswar
              </div>
            </div>

            {/* Secondary Inset Image: Living Interior Aesthetic */}
            <div className="absolute -bottom-8 -right-4 sm:-bottom-10 sm:-right-8 w-48 sm:w-60 h-44 sm:h-52 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 hidden sm:block">
              <Image
                src="/images/gallery/gallery-thumb-1.png"
                alt="Sky Work Modern Interior Living Room"
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-3 right-3 text-white text-[11px] font-bold">
                Spacious Living Interiors
              </div>
            </div>

            {/* Experience Floating Badge */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-lg border border-slate-100 flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center font-bold text-xs">
                SW
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  Bhubaneswar, Odisha
                </div>
                <div className="text-xs font-extrabold text-slate-900">
                  Trusted Real Estate Partner
                </div>
              </div>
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

            {/* Action Buttons */}
            <div className="pt-4 flex items-center space-x-4">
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
