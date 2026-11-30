import { useState } from "react";
import Head from "next/head";
import Header from "./Header";
import Footer from "./Footer";
import EnquiryModal from "../ui/EnquiryModal";
import WhatsAppButton from "../ui/WhatsAppButton";
import { COMPANY_INFO } from "@/data/companyData";

export default function Layout({
  children,
  title,
  description = COMPANY_INFO.shortDesc,
  ogImage = "/images/projects/cloud-elite-render.png"
}) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState("");

  const pageTitle = title
    ? `${title} | ${COMPANY_INFO.name}`
    : `${COMPANY_INFO.name} | ${COMPANY_INFO.tagline} - Bhubaneswar, Odisha`;

  const handleOpenEnquiry = (projectName = "") => {
    setSelectedProject(projectName);
    setEnquiryOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <Header onOpenEnquiry={() => handleOpenEnquiry()} />

      <main className="flex-grow">
        {typeof children === "function" ? children({ onOpenEnquiry: handleOpenEnquiry }) : children}
      </main>

      <Footer onOpenEnquiry={() => handleOpenEnquiry()} />

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultProject={selectedProject}
      />

      <WhatsAppButton />
    </div>
  );
}
