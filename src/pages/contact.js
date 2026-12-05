import { useState } from "react";
import Layout from "@/components/layout/Layout";
import PageHeroBanner from "@/components/ui/PageHeroBanner";
import SectionContainer from "@/components/ui/SectionContainer";
import EnquirySection from "@/components/home/EnquirySection";
import { COMPANY_INFO } from "@/data/company";
import { CONTACT_FAQS } from "@/data/faqs";
import { PAGE_BREADCRUMBS } from "@/data/navigation";
import { ChevronDown } from "lucide-react";

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CONTACT_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <Layout
      title="Contact Us – IRC Village, Bhubaneswar Office"
      description={`Contact Sky Work Construction at ${COMPANY_INFO.address}. Call ${COMPANY_INFO.phone} or email ${COMPANY_INFO.email}.`}
      breadcrumbs={PAGE_BREADCRUMBS.contact}
      structuredData={faqSchema}
      transparentHeader
    >
      {() => (
        <>
          <PageHeroBanner
            currentLabel="Contact"
            eyebrow="Contact Desk"
            title="Visit Our Bhubaneswar Office"
            description="Reach out for floor plans, project brochures, site visits, or RERA documentation."
          />

          <EnquirySection />

          <SectionContainer bg="sand" className="border-t border-line">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="eyebrow text-navy-700 flex items-center gap-3">
                  <span className="w-7 h-[1.5px] bg-gold" />
                  <span>Common Questions</span>
                </div>
                <h2 className="font-display font-semibold text-navy">
                  Frequently Asked Questions
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  Answers to common questions about site visits, Vastu orientation, financing coordination, and our IRC Village office in Bhubaneswar.
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-line border border-line rounded-card bg-white overflow-hidden shadow-soft">
                {CONTACT_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-sand/50 transition-colors"
                      >
                        <span className="font-display text-base font-semibold text-navy">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-gold shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="px-6 pb-5 text-sm text-muted leading-relaxed">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </SectionContainer>
        </>
      )}
    </Layout>
  );
}
