import Layout from "@/components/layout/Layout";
import PageHeroBanner from "@/components/ui/PageHeroBanner";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";
import ActionButton from "@/components/ui/ActionButton";
import TrustStripSection from "@/components/home/TrustStripSection";
import WhySkyWorkSection from "@/components/home/WhySkyWorkSection";
import BuyingTimelineSection from "@/components/home/BuyingTimelineSection";
import EnquirySection from "@/components/home/EnquirySection";
import { COMPANY_INFO } from "@/data/company";
import { PAGE_BREADCRUMBS } from "@/data/navigation";
import { Target, Eye, Check, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <Layout
      title="About Sky Work Construction – Bhubaneswar Real Estate"
      description="Learn about Sky Work Construction, a residential property developer in Bhubaneswar committed to ethical engineering, Vastu design, and transparent dealings."
      breadcrumbs={PAGE_BREADCRUMBS.about}
      transparentHeader
    >
      {({ onOpenEnquiry }) => (
        <>
          <PageHeroBanner
            currentLabel="About"
            eyebrow="About Us"
            title="Residential Duplexes & Plotted Layouts in Bhubaneswar"
            description="Built in Bhubaneswar from our IRC Village office with clear land titles and itemized pricing."
            highlights={[
              "N1/102, IRC Village",
              "Skywork Gravity · Gohira Chak",
              "Skywork Nilakantha · Nilakantheswar",
            ]}
            compact={false}
          />

          <TrustStripSection />

          <SectionContainer bg="sand">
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
                <SectionHeader
                  eyebrow="Our Philosophy"
                  title="Clear Paperwork and Itemized Cost Schedules"
                  description="Based at N1/102, IRC Village in Bhubaneswar, we pair modern residential architecture with Vastu alignment, transparent pricing schedules, and dedicated handover support."
                />

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <ActionButton data-magnetic onClick={() => onOpenEnquiry()} size="lg">
                    Book Site Visit
                  </ActionButton>
                  <ActionButton variant="outline" href="/projects" size="lg">
                    <span>View Projects</span>
                    <ArrowRight className="w-4 h-4" />
                  </ActionButton>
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
          </SectionContainer>

          <WhySkyWorkSection />
          <BuyingTimelineSection />
          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
