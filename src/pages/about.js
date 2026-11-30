import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import StatsSection from "@/components/home/StatsSection";
import ProcessSection from "@/components/home/ProcessSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import FinalCTASection from "@/components/home/FinalCTASection";
import { COMPANY_INFO } from "@/data/companyData";
import { ShieldCheck, Target, Eye, Award, CheckCircle2, MapPin, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <Layout
      title="About Us"
      description="Sky Work Construction is a trusted Bhubaneswar-based residential housing developer committed to ethical construction, modern architecture, and customer transparency."
    >
      {({ onOpenEnquiry }) => (
        <>
          {/* Hero Header */}
          <section className="relative py-24 bg-navy-900 text-white overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-300 uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <span>ABOUT SKY WORK CONSTRUCTION</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
                Building Homes. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-400 to-white">
                  Creating Legacies.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
                Bhubaneswar’s trusted housing partner delivering thoughtfully designed residential spaces that blend comfort, quality, and generational value.
              </p>
            </div>
          </section>

          {/* Stats Bar */}
          <StatsSection />

          {/* Who We Are & Heritage */}
          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <div className="lg:col-span-6 relative">
                  <div className="relative h-[480px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100 bg-slate-900">
                    <Image
                      src="/images/projects/cloud-elite-render.png"
                      alt="Sky Work Construction development"
                      fill
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-white p-4 rounded-xl bg-black/40 backdrop-blur-md border border-white/20">
                      <div className="text-xs uppercase tracking-widest text-brand-400 font-bold">
                        Bhubaneswar, Odisha
                      </div>
                      <div className="text-sm font-bold">
                        Transforming the residential landscape of Odisha
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center space-x-2 text-xs font-bold text-brand-600 uppercase tracking-widest px-3 py-1 rounded-md bg-brand-50 border border-brand-100">
                    <span>WHO WE ARE</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                    Dedicated to Delivering <br />
                    <span className="text-brand-600">Thoughtful Living Spaces.</span>
                  </h2>

                  <p className="text-base text-slate-700 leading-relaxed font-medium">
                    {COMPANY_INFO.whoAreWe}
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {COMPANY_INFO.detailedApproach}
                  </p>

                  <div className="pt-2 flex items-center space-x-4">
                    <button
                      onClick={() => onOpenEnquiry()}
                      className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-md transition-colors"
                    >
                      Book a Personal Consultation
                    </button>
                    <Link
                      href="/projects"
                      className="text-slate-800 hover:text-brand-600 text-sm font-bold flex items-center space-x-1 transition-colors"
                    >
                      <span>View Projects</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Vision & Mission Cards */}
          <section className="py-20 bg-slate-50 border-y border-slate-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Vision */}
                <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-md space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
                    <Eye className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">
                    {COMPANY_INFO.vision}
                  </p>
                </div>

                {/* Mission */}
                <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-md space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
                    <Target className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
                  <div className="space-y-3 pt-1">
                    {COMPANY_INFO.mission.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                        <span className="text-sm font-semibold text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6-D Process */}
          <ProcessSection />

          {/* Why Choose Us */}
          <WhyChooseSection />

          {/* Final CTA */}
          <FinalCTASection onOpenEnquiry={onOpenEnquiry} />
        </>
      )}
    </Layout>
  );
}
