import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import AboutSection from "@/components/home/AboutSection";
import FeaturedProjectsSection from "@/components/home/FeaturedProjectsSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import ProcessSection from "@/components/home/ProcessSection";
import QualitySection from "@/components/home/QualitySection";
import GallerySection from "@/components/home/GallerySection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FinalCTASection from "@/components/home/FinalCTASection";
import EnquirySection from "@/components/home/EnquirySection";

export default function Home() {
  return (
    <Layout>
      {({ onOpenEnquiry }) => (
        <>
          {/* SECTION 02: HERO SECTION */}
          <HeroSection onOpenEnquiry={onOpenEnquiry} />

          {/* SECTION 03: COMPANY STATISTICS */}
          <StatsSection />

          {/* SECTION 04: ABOUT SKY WORK CONSTRUCTION */}
          <AboutSection />

          {/* SECTION 05: FEATURED PROJECTS */}
          <FeaturedProjectsSection onOpenEnquiry={onOpenEnquiry} />

          {/* SECTION 06: WHY CHOOSE SKY WORK */}
          <WhyChooseSection />

          {/* SECTION 07: OUR 6-D CONSTRUCTION PROCESS */}
          <ProcessSection />

          {/* SECTION 08: CONSTRUCTION QUALITY */}
          <QualitySection />

          {/* SECTION 09: IMAGE GALLERY */}
          <GallerySection />

          {/* SECTION 10: CUSTOMER TESTIMONIALS */}
          <TestimonialsSection />

          {/* SECTION 11: FINAL CALL TO ACTION */}
          <FinalCTASection onOpenEnquiry={onOpenEnquiry} />

          {/* SECTION 12: CONTACT / ENQUIRY FORM */}
          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
