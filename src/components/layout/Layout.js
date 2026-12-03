import { useEffect, useState } from "react";
import { Calendar, MessageSquare } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import EnquiryModal from "../ui/EnquiryModal";
import MobileActionBar from "../ui/MobileActionBar";
import Preloader from "../ui/Preloader";
import SeoHead from "../seo/SeoHead";
import { COMPANY_INFO } from "@/data/companyData";
import { trackEvent } from "@/utils/analytics";

const INITIAL_POPUP_DELAY_MS = 2000;
const SECOND_POPUP_GAP_MS = 10000;
const MAX_AUTO_POPUPS = 2;

export default function Layout({
  children,
  title,
  description = COMPANY_INFO.heroSupport,
  keywords,
  ogImage = "/images/og-cover.jpg",
  ogType = "website",
  breadcrumbs = null,
  structuredData = null,
  noindex = false,
  transparentHeader = false,
  withPreloader = false,
}) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState("");
  const [popupCount, setPopupCount] = useState(0);

  // Pop up EnquiryModal 2 times per visit: first quickly at 2s, second after a 10s gap once closed
  useEffect(() => {
    if (typeof window === "undefined" || enquiryOpen) return;
    if (window.__skyworkEnquirySubmitted || popupCount >= MAX_AUTO_POPUPS) return;

    const delay = popupCount === 0 ? INITIAL_POPUP_DELAY_MS : SECOND_POPUP_GAP_MS;

    const timer = window.setTimeout(() => {
      const nextCount = popupCount + 1;
      setPopupCount(nextCount);
      setEnquiryOpen(true);
      trackEvent("enquiry_auto_popup", { occurrence: nextCount });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [enquiryOpen, popupCount]);

  const handleOpenEnquiry = (projectName = "") => {
    setSelectedProject(projectName);
    setEnquiryOpen(true);
  };

  const handleSubmittedEnquiry = () => {
    if (typeof window !== "undefined") {
      window.__skyworkEnquirySubmitted = true;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-sand text-ink">
      <SeoHead
        title={title}
        description={description}
        keywords={keywords}
        ogImage={ogImage}
        ogType={ogType}
        breadcrumbs={breadcrumbs}
        structuredData={structuredData}
        noindex={noindex}
      />

      {withPreloader && <Preloader />}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-gold focus:text-navy focus:px-4 focus:py-2 focus:rounded-pill focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <Header
        onOpenEnquiry={() => handleOpenEnquiry()}
        transparentOverHero={transparentHeader}
      />

      <main id="main-content" className="flex-grow">
        {typeof children === "function"
          ? children({ onOpenEnquiry: handleOpenEnquiry })
          : children}
      </main>

      <Footer />

      <MobileActionBar onOpenEnquiry={handleOpenEnquiry} />

      {/* Desktop Right-Edge Quick-Enquiry & WhatsApp Launcher */}
      <div className="hidden lg:flex fixed right-0 top-[45%] -translate-y-1/2 z-40 flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={() => handleOpenEnquiry()}
          aria-label="Open enquiry popup form"
          className="btn-gold-shine inline-flex items-center gap-2 pl-4 pr-3.5 py-3 rounded-l-[10px] text-xs font-bold shadow-lift border-y border-l border-white/30 transition-all duration-300 hover:pr-5"
        >
          <Calendar className="w-4 h-4 shrink-0" />
          <span>Enquire Now</span>
        </button>

        <a
          href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
            "Hello Sky Work Construction, I would like details about your projects in Bhubaneswar."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { location: "desktop_floating" })}
          aria-label="Chat on WhatsApp"
          className="inline-flex items-center justify-center w-11 h-11 rounded-l-[10px] bg-success text-white shadow-lift border-y border-l border-white/25 hover:w-12 transition-all duration-300"
        >
          <MessageSquare className="w-4 h-4" />
        </a>
      </div>

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        onSubmitted={handleSubmittedEnquiry}
        defaultProject={selectedProject}
      />
    </div>
  );
}
