import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import TrustStripSection from "@/components/home/TrustStripSection";
import CloudElitePinnedSection from "@/components/home/CloudElitePinnedSection";
import AllProjectsSection from "@/components/home/AllProjectsSection";
import WhySkyWorkSection from "@/components/home/WhySkyWorkSection";
import BuyingTimelineSection from "@/components/home/BuyingTimelineSection";
import ConstructionProgressSection from "@/components/home/ConstructionProgressSection";
import GallerySection from "@/components/home/GallerySection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import EnquirySection from "@/components/home/EnquirySection";

export default function Home() {
  return (
    <Layout
      transparentHeader
      withPreloader
      description="Sky Work Construction — Bhubaneswar's Trusted Housing Partner. Explore Cloud Elite 4 BHK duplexes in Janla, Skywork Gravity duplex villas in Gohira Chak, Sky Greens, Sky Villas, and Sky Habitat."
    >
      {({ onOpenEnquiry }) => (
        <>
          {/* 2. Hero */}
          <HeroSection onOpenEnquiry={onOpenEnquiry} />

          {/* 3. Trust Strip */}
          <TrustStripSection />

          {/* 4. Featured Project: Cloud Elite (Pinned Scroll Sequence, Shown Once) */}
          <CloudElitePinnedSection onOpenEnquiry={onOpenEnquiry} />

          {/* 5. All Projects */}
          <AllProjectsSection />

          {/* 6. Why Sky Work */}
          <WhySkyWorkSection />

          {/* 7. How Buying Works (5-Step Horizontal Timeline) */}
          <BuyingTimelineSection />

          {/* 8. Construction Progress */}
          <ConstructionProgressSection />

          {/* Floating Masonry Gallery */}
          <GallerySection />

          {/* 9. Testimonials */}
          <TestimonialsSection />

          {/* 10. Enquiry Section */}
          <EnquirySection />
        </>
      )}
    </Layout>
  );
}
