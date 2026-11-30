import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ShieldCheck, MapPin, Award, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

export default function HeroSection({ onOpenEnquiry }) {
  const previewCards = [
    {
      title: "Cloud Elite",
      subtitle: "4 BHK Duplex with Rooftop Garden",
      location: "50m from NH-16, Janla",
      image: "/images/projects/cloud-elite-render.png",
      href: "/projects/cloud-elite"
    },
    {
      title: "Skywork Gravity",
      subtitle: "16 Exclusive Duplex Villas",
      location: "Gohira Chak, Janla",
      image: "/images/projects/skywork-gravity-villa.png",
      href: "/projects/skywork-gravity"
    },
    {
      title: "Gated Community",
      subtitle: "30-Ft Internal Avenue & Clubhouse",
      location: "Janla Corridor",
      image: "/images/projects/skywork-gravity-community.png",
      href: "/projects/skywork-gravity"
    }
  ];

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-navy-900 text-white">
      {/* Background Architectural Image with Luxury Vignette */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/projects/cloud-elite-render.png"
          alt="Sky Work Construction Modern Architectural Villa"
          fill
          priority
          className="object-cover object-center scale-105"
        />
        {/* Layered dark gradients for contrast and luxury mood */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/85 to-navy-900/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-black/40" />
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-grid-pattern-dark pointer-events-none opacity-20" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 7 Columns: Hero Text & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            {/* Label Badge */}
            <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-brand-300 text-xs font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              <span>SKY WORK CONSTRUCTION</span>
              <span className="text-white/40">•</span>
              <span className="text-slate-200">BHUBANESWAR</span>
            </div>

            {/* Main Master Heading */}
            <div className="space-y-2">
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
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl">
              We create thoughtfully designed residential spaces that bring together quality construction, modern architecture and comfortable living.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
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
            <div className="pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-slate-300">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-brand-400 shrink-0" />
                <span>100% Clear Titles</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0" />
                <span>NH-16 Prime Hubs</span>
              </div>
              <div className="hidden sm:flex items-center space-x-2">
                <Award className="w-4 h-4 text-brand-400 shrink-0" />
                <span>Vastu Compliant</span>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Interactive Featured Preview Cards */}
          <div className="lg:col-span-5 hidden md:flex flex-col space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1 flex items-center justify-between">
              <span>FEATURED DEVELOPMENTS</span>
              <span className="text-brand-400">BHUBANESWAR</span>
            </div>

            {previewCards.map((card, idx) => (
              <Link
                key={idx}
                href={card.href}
                className="group flex items-center p-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md transition-all duration-300 hover:-translate-x-1 hover:border-brand-400"
              >
                <div className="relative h-20 w-24 rounded-xl overflow-hidden shrink-0 border border-white/20">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="ml-4 flex-1">
                  <h4 className="text-sm font-bold text-white group-hover:text-brand-300 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-xs text-slate-300 line-clamp-1">
                    {card.subtitle}
                  </p>
                  <p className="text-[11px] text-brand-400 mt-1 flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{card.location}</span>
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all mr-2" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
