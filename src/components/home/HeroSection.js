import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ShieldCheck, MapPin, Award } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

export default function HeroSection({ onOpenEnquiry }) {
  return (
    <section className="relative min-h-[90vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden bg-navy-900 text-white">
      {/* Background Architectural Image with Luxury Vignette */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/projects/cloud-elite-render.png"
          alt="Sky Work Construction Modern Architectural Villa"
          fill
          priority
          className="object-cover object-center scale-105 animate-in fade-in zoom-in-105 duration-1000"
        />
        {/* Layered dark gradients for contrast and luxury mood */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-navy-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-black/40" />
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-grid-pattern-dark pointer-events-none opacity-20" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
        <div className="max-w-3xl space-y-8">
          {/* Label Badge */}
          <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-brand-300 text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            <span>SKY WORK CONSTRUCTION</span>
            <span className="text-white/40">•</span>
            <span className="text-slate-200">BHUBANESWAR</span>
          </div>

          {/* Main Master Heading */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
              Building Homes. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-400 to-white">
                Creating Legacies.
              </span>
            </h1>
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-brand-200 uppercase pt-1">
              Bhubaneswar’s Trusted Housing Partner
            </p>
          </div>

          {/* Supporting Description */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl">
            We create thoughtfully designed residential spaces that bring together quality construction, modern architecture and comfortable living.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center space-x-3 bg-brand-600 hover:bg-brand-500 text-white font-bold px-8 py-4 rounded-xl text-base shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <span>Explore Our Projects</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <button
              onClick={() => onOpenEnquiry()}
              className="inline-flex items-center justify-center space-x-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md font-semibold px-7 py-4 rounded-xl text-base transition-all duration-300 hover:-translate-y-0.5"
            >
              <Calendar className="w-5 h-5 text-brand-300" />
              <span>Book a Site Visit</span>
            </button>
          </div>

          {/* Micro trust cues */}
          <div className="pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-slate-300">
            <div className="flex items-center space-x-2.5">
              <ShieldCheck className="w-4 h-4 text-brand-400 shrink-0" />
              <span>100% Clear Titles & Transparency</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <MapPin className="w-4 h-4 text-brand-400 shrink-0" />
              <span>NH-16 & Rasulgarh Prime Hubs</span>
            </div>
            <div className="hidden sm:flex items-center space-x-2.5">
              <Award className="w-4 h-4 text-brand-400 shrink-0" />
              <span>Vastu Compliant Modern Living</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
