import Link from "next/link";
import Layout from "@/components/layout/Layout";
import TrustStripSection from "@/components/home/TrustStripSection";
import WhySkyWorkSection from "@/components/home/WhySkyWorkSection";
import BuyingTimelineSection from "@/components/home/BuyingTimelineSection";
import EnquirySection from "@/components/home/EnquirySection";
import { COMPANY_INFO } from "@/data/companyData";
import { Target, Eye, Check, ArrowRight, ChevronRight } from "lucide-react";

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
  ];

  return (
    <Layout
      title="About Sky Work Construction – Bhubaneswar Real Estate"
      description="Learn about Sky Work Construction, a residential property developer in Bhubaneswar committed to ethical engineering, Vastu design, and transparent dealings."
      breadcrumbs={breadcrumbs}
      transparentHeader
    >
      {({ onOpenEnquiry }) => (
        <>
          <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-24 bg-navy text-white overflow-hidden">
            <div className="container-arch relative z-10 space-y-5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/70">
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-gold font-semibold">About</span>
              </nav>

              <div className="max-w-3xl space-y-4">
                <div className="eyebrow text-gold flex items-center gap-3">
                  <span className="w-7 h-[1.5px] bg-gold" />
                  <span>About Us</span>
                </div>
                <h1 className="font-display font-semibold text-white">
                  Residential Duplexes &amp; Plotted Layouts in Bhubaneswar
                </h1>
                <p className="text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
                  {COMPANY_INFO.whoAreWe}
                </p>
              </div>
            </div>
          </section>

          <TrustStripSection />

          <section className="section-pad bg-sand">
            <div className="container-arch">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div data-clip-lift className="lg:col-span-6 relative aspect-[16/10] rounded-card overflow-hidden bg-navy shadow-soft border border-line">
                  <img
                    src="/images/optimized/skywork-gravity-villa.webp"
                    alt="Skywork Gravity residential architecture in Bhubaneswar"
                    width={1600}
                    height={758}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div data-lift-up className="lg:col-span-6 space-y-6">
                  <div className="eyebrow text-navy-700 flex items-center gap-3">
                    <span className="w-7 h-[1.5px] bg-gold" />
                    <span>Our Philosophy</span>
                  </div>
                  <h2 className="font-display font-semibold text-navy">
                    Clear Paperwork and Itemized Cost Schedules
                  </h2>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    Based at N1/102, IRC Village in Bhubaneswar, we pair modern residential architecture with Vastu alignment, transparent pricing schedules, and dedicated handover support.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      data-magnetic
                      onClick={() => onOpenEnquiry()}
                      className="btn-gold-shine px-7 py-3.5 rounded-pill text-sm font-bold shadow-soft"
                    >
                      Book Site Visit
                    </button>
                    <Link
                      href="/projects"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-pill border border-navy text-navy hover:bg-navy hover:text-white text-sm font-semibold transition-colors"
                    >
                      <span>View Projects</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
                <div data-lift-up className="bg-white p-8 rounded-card border border-line shadow-soft space-y-4">
                  <div className="w-11 h-11 rounded-full bg-navy text-gold flex items-center justify-center">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-navy">Our Vision</h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {COMPANY_INFO.vision}
                  </p>
                </div>

                <div data-lift-up className="bg-white p-8 rounded-card border border-line shadow-soft space-y-4">
                  <div className="w-11 h-11 rounded-full bg-navy text-gold flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-navy">Our Mission</h3>
                  <ul className="divide-y divide-line border-t border-line">
                    {COMPANY_INFO.mission.map((item, idx) => (
                      <li key={idx} className="py-3 flex items-start gap-3">
                        <Check className="w-4 h-4 text-success shrink-0 mt-1" />
                        <span className="text-sm text-ink font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <WhySkyWorkSection />
          <BuyingTimelineSection />
          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
