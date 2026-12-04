import { useState } from "react";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import EnquirySection from "@/components/home/EnquirySection";
import { COMPANY_INFO } from "@/data/companyData";
import { ChevronRight, ChevronDown } from "lucide-react";

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: "Can I book a site visit on weekends?",
      a: "Yes. Our advisory team conducts guided site visits Monday through Sunday between 9:00 AM and 6:30 PM.",
    },
    {
      q: "Are Sky Work projects Vastu-compliant?",
      a: "Yes. Skywork Gravity duplex layouts at Gohira Chak and our Skywork Nilakantha plotting layout in Nilakantheswar follow Vastu principles for sunlight, approach, and cross-ventilation.",
    },
    {
      q: "Do you assist with bank home loans?",
      a: "Yes, we assist homebuyers with documentation and coordination for housing loans across major nationalized and private banks.",
    },
    {
      q: "Where is your registered office located?",
      a: COMPANY_INFO.address,
    },
  ];

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact" },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <Layout
      title="Contact Us – IRC Village, Bhubaneswar Office"
      description={`Contact Sky Work Construction at ${COMPANY_INFO.address}. Call ${COMPANY_INFO.phone} or email ${COMPANY_INFO.email}.`}
      breadcrumbs={breadcrumbs}
      structuredData={faqSchema}
      transparentHeader
    >
      {() => (
        <>
          <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-navy text-white">
            <div className="container-arch space-y-5">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/70">
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-gold font-semibold">Contact</span>
              </nav>

              <div className="max-w-3xl space-y-3">
                <div className="eyebrow text-gold flex items-center gap-3">
                  <span className="w-7 h-[1.5px] bg-gold" />
                  <span>Contact Desk</span>
                </div>
                <h1 className="font-display font-semibold text-white">
                  Visit Our Bhubaneswar Office
                </h1>
                <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
                  Reach out for floor plans, project brochures, site visits, or RERA documentation.
                </p>
              </div>
            </div>
          </section>

          <EnquirySection />

          <section className="section-pad bg-sand border-t border-line">
            <div className="container-arch max-w-3xl">
              <div className="text-center space-y-2 mb-10">
                <div className="eyebrow text-navy-700">Common Questions</div>
                <h2 className="font-display font-semibold text-navy">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="divide-y divide-line border border-line rounded-card bg-white overflow-hidden shadow-soft">
                {faqs.map((faq, idx) => {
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
          </section>
        </>
      )}
    </Layout>
  );
}
