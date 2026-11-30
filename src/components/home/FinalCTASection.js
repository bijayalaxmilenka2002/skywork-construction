import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

export default function FinalCTASection({ onOpenEnquiry }) {
  return (
    <section className="relative py-28 bg-navy-900 text-white overflow-hidden">
      {/* Background Architectural Photo with Luxury Vignette */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/showcase/skywork-showcase-1.jpg"
          alt="Sky Work Construction Bhubaneswar Luxury Residence"
          fill
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/80 to-navy-900/90" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-300 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
          <span>YOUR DREAM HOME IN BHUBANESWAR</span>
        </div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
          Let’s Build Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-400 to-white">
            Future Together.
          </span>
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
          Discover thoughtfully designed residential spaces and take the next step towards your dream home. Our specialized team is ready to guide you.
        </p>

        {/* Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/projects"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-brand-600 hover:bg-brand-500 text-white font-bold px-8 py-4 rounded-xl text-base shadow-xl shadow-brand-500/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>Explore Our Projects</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          <button
            onClick={() => onOpenEnquiry()}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl text-base border border-white/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
          >
            <Calendar className="w-5 h-5 text-brand-300" />
            <span>Book a Site Visit</span>
          </button>
        </div>

        {/* Direct phone badge */}
        <div className="pt-6 text-sm text-slate-400">
          Prefer an immediate conversation? Call us directly at{" "}
          <a
            href={`tel:${COMPANY_INFO.primaryPhone.replace(/\s+/g, "")}`}
            className="text-brand-300 hover:text-white font-bold underline underline-offset-4"
          >
            {COMPANY_INFO.primaryPhone}
          </a>
        </div>
      </div>
    </section>
  );
}
