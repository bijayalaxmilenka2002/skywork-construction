import { useEffect, useState } from "react";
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

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        onSubmitted={handleSubmittedEnquiry}
        defaultProject={selectedProject}
      />
    </div>
  );
}
