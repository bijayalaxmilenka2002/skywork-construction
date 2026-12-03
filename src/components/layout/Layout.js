import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import EnquiryModal from "../ui/EnquiryModal";
import MobileActionBar from "../ui/MobileActionBar";
import Preloader from "../ui/Preloader";
import SeoHead from "../seo/SeoHead";
import { COMPANY_INFO } from "@/data/companyData";
import { trackEvent } from "@/utils/analytics";

const POPUP_COUNT_KEY = "skywork_enquiry_popup_count";
const POPUP_SUBMITTED_KEY = "skywork_enquiry_submitted";
const POPUP_DELAY_MS = 10000;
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

  // Sync popup count from sessionStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const savedCount = parseInt(
        window.sessionStorage.getItem(POPUP_COUNT_KEY) || "0",
        10
      );
      if (!Number.isNaN(savedCount)) {
        setPopupCount(savedCount);
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  // Trigger EnquiryModal automatically up to 2 times with a 10-second gap
  useEffect(() => {
    if (typeof window === "undefined" || enquiryOpen) return;

    let submitted = false;
    let currentCount = popupCount;
    try {
      submitted = window.sessionStorage.getItem(POPUP_SUBMITTED_KEY) === "1";
      const stored = parseInt(
        window.sessionStorage.getItem(POPUP_COUNT_KEY) || "0",
        10
      );
      if (!Number.isNaN(stored)) currentCount = stored;
    } catch {
      // Fallback to component state
    }

    if (submitted || currentCount >= MAX_AUTO_POPUPS) return;

    const timer = window.setTimeout(() => {
      const nextCount = currentCount + 1;
      try {
        window.sessionStorage.setItem(POPUP_COUNT_KEY, String(nextCount));
      } catch {
        // Ignore storage errors
      }
      setPopupCount(nextCount);
      setEnquiryOpen(true);
      trackEvent("enquiry_auto_popup", { occurrence: nextCount });
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [enquiryOpen, popupCount]);

  const handleOpenEnquiry = (projectName = "") => {
    setSelectedProject(projectName);
    setEnquiryOpen(true);
  };

  const handleSubmittedEnquiry = () => {
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(POPUP_SUBMITTED_KEY, "1");
      } catch {
        // Ignore storage errors
      }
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
